import { site } from '../../src/data/site.ts';
import { contactEmailPattern, contactLimits } from '../../src/lib/contact.ts';

interface ContactContext {
	request: Request;
	env: {
		CLOUDFLARE_ACCOUNT_ID?: string;
		CLOUDFLARE_EMAIL_API_TOKEN?: string;
	};
}

interface EmailResult {
	success?: boolean;
	result?: { delivered?: string[]; queued?: string[] };
}

const maxRequestBytes = 32 * 1024;
const sender = 'forms@danielradoslavov.dev';

export async function onRequestPost({ request, env }: ContactContext) {
	if (request.headers.get('Origin') !== new URL(request.url).origin) {
		return new Response(null, { status: 403 });
	}
	if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json' || !request.body) {
		return new Response(null, { status: 415 });
	}

	const reader = request.body.getReader();
	const decoder = new TextDecoder();
	let bytes = 0;
	let body = '';
	let fields: unknown;
	try {
		for (;;) {
			const { done, value } = await reader.read();
			if (done) break;
			bytes += value.byteLength;
			if (bytes > maxRequestBytes) {
				await reader.cancel();
				return new Response(null, { status: 413 });
			}
			body += decoder.decode(value, { stream: true });
		}
		fields = JSON.parse(body + decoder.decode());
	} catch {
		return new Response(null, { status: 400 });
	}

	if (!fields || typeof fields !== 'object') return new Response(null, { status: 400 });
	const { name, email, message, website } = fields as Record<string, unknown>;
	if (
		typeof name !== 'string' || !name.trim() || name.length > contactLimits.name ||
		typeof email !== 'string' || email.length > contactLimits.email || !contactEmailPattern.test(email.trim()) ||
		typeof message !== 'string' || !message.trim() || message.length > contactLimits.message ||
		website !== ''
	) {
		return new Response(null, { status: 400 });
	}

	const { CLOUDFLARE_ACCOUNT_ID: accountId, CLOUDFLARE_EMAIL_API_TOKEN: token } = env;
	if (!accountId || !token) {
		console.error('Contact form is missing Cloudflare Email Sending configuration.');
		return new Response(null, { status: 503 });
	}

	try {
		const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/email/sending/send`, {
			method: 'POST',
			headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
			body: JSON.stringify({
				from: sender,
				to: site.email,
				reply_to: email.trim(),
				subject: 'New portfolio contact message',
				text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
			}),
			signal: AbortSignal.timeout(10_000),
		});
		const result = await response.json() as EmailResult;
		if (response.ok && result.success && (result.result?.delivered?.length || result.result?.queued?.length)) {
			return new Response(null, { status: 204 });
		}
		console.error('Cloudflare Email Sending did not accept the contact message.', response.status);
	} catch {
		console.error('Cloudflare Email Sending request failed.');
	}
	return new Response(null, { status: 502 });
}
