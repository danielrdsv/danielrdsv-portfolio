// @ts-check
import { defineConfig } from 'astro/config';

const siteUrl = process.env.SITE_URL;
const site = siteUrl ? new URL(siteUrl) : undefined;

if (site && (site.protocol !== 'https:' || site.href !== `${site.origin}/`)) {
    throw new Error('SITE_URL must be an HTTPS origin, for example https://example.com.');
}

export default defineConfig({
    site: site?.origin,
    trailingSlash: 'ignore',
    devToolbar: { enabled: false },
});
