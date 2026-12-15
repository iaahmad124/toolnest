IMTLOVEPDF WEBSITE — WINDOWS SETUP AND FREE PUBLISHING

FILES
- index.html: homepage and browser-based tools.
- about.html, contact.html, privacy.html, terms.html: page drafts. Review and replace all placeholders.
- site.css: styling for the supporting pages.
- robots.txt and sitemap.xml: starter search-engine files; update their URL after Cloudflare gives you your actual project address.

PREVIEW ON WINDOWS
1. Extract this ZIP file.
2. Open the imtlovepdf-v2 folder.
3. Double-click index.html.
4. Test the available tools. PDF tools are included. Test each converter with sample files in a modern browser; Word/Excel-to-PDF uses browser-side document rendering and may not reproduce every advanced Office feature.

CREATE A GITHUB ACCOUNT
1. Go to https://github.com/signup
2. Sign up with an email address you can access.
3. Verify your email address and choose GitHub Free.
4. Use a strong, unique password and enable two-factor authentication.

CREATE THE REPOSITORY
1. Sign in to GitHub.
2. Click the + menu (top right), then New repository.
3. Name it imtlovepdf.
4. Choose Public and initialize with a README if offered.
5. Click Create repository.
6. In the repository, choose Add file > Upload files.
7. Extract this ZIP on Windows and upload the FILES INSIDE the folder, not the ZIP itself.
8. Commit changes.

DEPLOY WITH CLOUDFLARE PAGES
1. Create/sign in at https://dash.cloudflare.com/
2. Open Workers & Pages and create an application.
3. Choose Pages / connect to Git, then connect GitHub.
4. Authorize Cloudflare to access only the imtlovepdf repository if that option is offered.
5. Select the imtlovepdf repository.
6. For a plain HTML site, choose no framework. Leave the build command empty. Set the output directory to / or . as the current interface accepts.
7. Deploy. Cloudflare will provide a project URL ending in pages.dev; imtlovepdf.pages.dev is only available if the project name is available.

BEFORE PUBLIC LAUNCH
- Replace the contact email placeholder with an address you control.
- Review privacy and terms pages against actual data practices and local law.
- Update sitemap.xml and robots.txt with the actual pages.dev URL.
- Test the site on desktop and mobile.
- Do not add an ads.txt publisher record until Google supplies your exact record.
- AdSense approval and earnings are not guaranteed. Build original, useful content and working tools first.

CURRENT TOOL STATUS
The site includes text utilities, calculators, converters, developer tools, image tools and browser-based PDF tools. PDF conversion depends on the required CDN libraries loading in the browser. Test Word to PDF and Excel to PDF with sample DOCX/XLSX files after deployment. QR generation uses a third-party service.
