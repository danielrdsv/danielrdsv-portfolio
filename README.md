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

### Cloudflare Pages contact form

Enable Cloudflare Email Sending for `danielradoslavov.dev` and verify the portfolio contact email under Destination Addresses. In the Pages project's **Settings → Variables and Secrets**, add `CLOUDFLARE_ACCOUNT_ID` as a variable and `CLOUDFLARE_EMAIL_API_TOKEN` as a secret with Email Sending write permission. Set them for Production and redeploy through the Pages Git integration or Wrangler so `/api/contact` is available.

For local email delivery, set those two values in a `.dev.vars` file at the repository root. `npm run dev` starts Astro only. To run the Pages Function alongside the built site in PowerShell, use both commands below and open `http://localhost:8788/contact-me/`.

```powershell
npm.cmd run build
npx.cmd wrangler pages dev dist
```

## Launch checks

1. Confirm the host builds the intended release from the production branch with `SITE_URL` set.
2. Add the primary domain and its alternate hostname in the hosting dashboard. Use the exact DNS records the host provides, at the domain’s active DNS provider. Preserve existing mail records.
3. Check that HTTP and the alternate hostname redirect to the primary HTTPS hostname. Verify the home page, direct links to About and Contact, and a missing URL that returns HTTP 404.
4. Check that `/robots.txt` points to the live `/sitemap.xml` and the sitemap lists the live canonical URLs. Once the domain is verified, submit the sitemap in Google Search Console.
5. Send a test message from the deployed contact form. Confirm it arrives in the verified inbox and that replying addresses the email entered in the form.
