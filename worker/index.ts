import { site } from '../src/data/site.ts';
import { contactEmailPattern, contactLimits } from '../src/lib/contact.ts';

interface ContactEmail {
	from: string;
	to: string;
	replyTo: string;
	subject: string;
	text: string;
}

interface Env {
	ASSETS: { fetch(request: Request): Promise<Response> };
	EMAIL: { send(message: ContactEmail): Promise<{ messageId: string }> };
}

const maxRequestBytes = 32 * 1024;
const sender = 'forms@danielradoslavov.dev';

export default {
	fetch(request: Request, env: Env) {
		if (new URL(request.url).pathname !== '/api/contact') return env.ASSETS.fetch(request);
		if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
		return sendContactMessage(request, env);
	},
};

async function sendContactMessage(request: Request, env: Env) {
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

	try {
		await env.EMAIL.send({
			from: sender,
			to: site.email,
			replyTo: email.trim(),
			subject: 'New portfolio contact message',
			text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
		});
		return new Response(null, { status: 204 });
	} catch (error) {
		const code = error && typeof error === 'object' && 'code' in error ? error.code : undefined;
		console.error('Cloudflare Email Sending failed for the contact form.', code);
		return new Response(null, { status: 502 });
	}
}
