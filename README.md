# Daniel Radoslavov Portfolio

A static Astro portfolio for Daniel Radoslavov, a frontend developer based in Plovdiv.

Use Node.js 22.23.4 or newer on a supported LTS release. On Windows, Astro's native tooling may require the [Microsoft Visual C++ v14 Redistributable](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist/).

## Local development

```sh
npm ci
npm run dev
```

## Production build

In the hosting provider’s production environment, set `SITE_URL` to the primary HTTPS origin, such as `https://example.com`. Set the build command to `npm run build` and publish the `dist` directory.

For a production-like preview in PowerShell, set the same variable before building.

```powershell
$env:SITE_URL = 'https://example.com'
npm.cmd run build
npm.cmd run preview
```

Builds without `SITE_URL` are suitable for previews and include `noindex`. A production build includes canonical URLs, sharing metadata, `robots.txt`, and `sitemap.xml`. The Projects page stays out of the sitemap and search indexing while it has no published projects.

### Cloudflare Workers contact form

Enable Cloudflare Email Sending for `danielradoslavov.dev` and verify the portfolio contact email under Destination Addresses. Workers Builds runs `npm run build` and `npx wrangler deploy` from the repository root. `wrangler.jsonc` configures the Worker, static assets, and the `EMAIL` binding, which is restricted to the verified inbox. The binding authenticates email sending through the Worker.

To test the built site and its contact route in PowerShell, run both commands below and open `http://localhost:8787/contact-me/`. Wrangler simulates email sending locally.

```powershell
npm.cmd run build
npx.cmd wrangler dev
```

## Launch checks

1. Confirm the host builds the intended release from the production branch with `SITE_URL` set.
2. Add the primary domain and its alternate hostname in the hosting dashboard. Use the exact DNS records the host provides, at the domain’s active DNS provider. Preserve existing mail records.
3. Check that HTTP and the alternate hostname redirect to the primary HTTPS hostname. Verify the home page, direct links to About and Contact, and a missing URL that returns HTTP 404.
4. Check that `/robots.txt` points to the live `/sitemap.xml` and the sitemap lists the live canonical URLs. Once the domain is verified, submit the sitemap in Google Search Console.
5. Send a test message from the deployed contact form. Confirm it arrives in the verified inbox and that replying addresses the email entered in the form.
