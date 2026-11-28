import type { APIRoute } from 'astro';
import { contactLink, navLinks } from '../data/site';
import { escapeHtml } from '../lib/code';

export const GET: APIRoute = ({ site }) => {
	if (!site) return new Response(null, { status: 404 });

	const urls = [...navLinks, contactLink]
		.filter(({ href }) => href !== '/projects/')
		.map(({ href }) => `  <url><loc>${escapeHtml(new URL(href, site).href)}</loc></url>`);

	const sitemap = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls,
		'</urlset>',
	].join('\n');

	return new Response(`${sitemap}\n`, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
};
