# LaunchGrid Technologies — SEO and search-console setup

This repository contains the on-site SEO implementation. The remaining steps below require owner access to external accounts and DNS.

## Canonical host and GitHub Pages

Preferred host: `https://launchgridtechnologies.com/` (apex, HTTPS).

The site deploys through `.github/workflows/static.yml` using GitHub Actions. GitHub documents that a root `CNAME` file is not required when publishing a custom domain through a custom GitHub Actions workflow.

GitHub Pages can redirect between the apex and `www` hostnames when both DNS variants are correctly configured and the intended primary domain is selected in Pages settings. Verify both hostnames and the HTTPS redirects with a browser or `curl -IL`. Do not use JavaScript or HTML redirects as a substitute for an HTTP redirect.

No GoDaddy DNS record or GitHub Pages domain setting was changed as part of this work.

## Google Search Console

1. Open Search Console and add a **Domain** property for `launchgridtechnologies.com` (do not enter a protocol or `www`).
2. Choose DNS TXT verification and copy the exact record supplied by Google.
3. Add that TXT record at the domain's DNS provider. This step requires the domain owner; do not remove existing records.
4. Complete verification in Search Console.
5. Submit `https://launchgridtechnologies.com/sitemap.xml` in the Sitemaps report.
6. Inspect the homepage and the main service pages. Request indexing for updated URLs if the live test is successful.

Official guidance: https://support.google.com/webmasters/answer/9008080

## Google Analytics 4

1. Create or select a GA4 property and a Web data stream.
2. Copy its Measurement ID (format: `G-XXXXXXXXXX`).
3. Provide that ID to the website maintainer so the Google tag can be added to every page.
4. Check the Realtime report after installation.

No Measurement ID was available in the repository, so no placeholder or fabricated analytics tag was added.

Official installation instructions: https://support.google.com/analytics/answer/9744165

## Bing Webmaster Tools

1. Sign in at https://www.bing.com/webmasters.
2. Add `https://launchgridtechnologies.com/` or import the verified property from Google Search Console.
3. Confirm ownership and submit `https://launchgridtechnologies.com/sitemap.xml`.
4. Review crawl, indexing and search-performance reports after Bing has processed the property.

Official instructions: https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b

## Keyword map

| Page | Primary theme | Supporting themes |
|---|---|---|
| Home | IoT development company in India | connected hardware development, electronics product engineering |
| Hardware & Edge | embedded product development | embedded systems engineering, ESP32 product development |
| Industrial Gateways | industrial protocol gateways | industrial connectivity, industrial IoT |
| IoT Solutions | industrial IoT solutions | IoT monitoring systems, connected applications |
| About | electronics product engineering | embedded systems, connected products |
| Insights | technical engineering articles | IoT, embedded products, protocol gateways |

## Content and measurement

The Insights section starts with three technical articles. Add future articles only when they answer a real customer or engineering question with original, technically reviewed information.

Track impressions, clicks, click-through rate and query themes in Search Console. Use GA4 to understand on-site engagement rather than treating page views alone as business outcomes.
