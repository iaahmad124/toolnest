IMTLOVEPDF — WEBSITE FILES AND FREE PUBLISHING

PROJECT FILES
- index.html: homepage and all interactive browser-based tools, including the six Office/PDF converters.
- about.html, contact.html, privacy.html, terms.html: supporting website pages.
- The dedicated PDF pages (merge-pdf.html, split-pdf.html, compress-pdf.html, rotate-pdf.html, delete-pdf-pages.html, extract-pdf-pages.html, images-to-pdf.html, pdf-to-images.html, add-page-numbers.html, pdf-to-text.html) provide information and entry points for PDF tools.
- pdf-tools.js: shared code for the dedicated PDF pages.
- site.css and favicon.svg: shared styling and website icon.
- robots.txt and sitemap.xml: search-engine files configured for https://ilovepdf.com.co/.

HOW TO PREVIEW
1. Extract the ZIP.
2. Open index.html in a modern browser.
3. Test each tool with sample files before publishing.

HOW TO UPDATE THE GITHUB WEBSITE
1. Open your GitHub repository.
2. Upload the files and folders from inside this ZIP, keeping the same file names and folder structure.
3. Replace the existing files when GitHub asks.
4. Commit the changes.
5. Wait for Cloudflare Pages/Workers to finish deploying, then open your website and test it.

IMPORTANT CONVERSION NOTES
- Word to PDF supports .docx and recreates document content as a PDF. Complex layouts and some embedded objects may change.
- PDF to Word creates an editable DOCX from selectable text; it does not preserve the original page design or images. Scanned PDFs need OCR, which is not included.
- Excel to PDF exports worksheet cell values with basic formatting; advanced Excel formatting and charts may change.
- PDF to Excel uses text positions to estimate rows and columns. It works best on simple, selectable-text tables; scanned PDFs need OCR.
- PowerPoint to PDF extracts slide text into a simplified PDF presentation. It does not preserve the original theme, images, animations, charts or exact layout.
- PDF to PowerPoint creates one slide image per PDF page. The appearance is retained, but individual slide elements are not editable.
- Conversion happens locally in the browser. Large files may require substantial device memory. The page loads conversion libraries from third-party CDNs.

BEFORE PUBLIC LAUNCH
- Confirm the domain is connected to your hosting project and that HTTPS works.
- Confirm the contact email shown on the Contact page is the address you want visitors to use.
- Review the Privacy Policy and Terms against the features actually enabled.
- Test the website on desktop and mobile.
- AdSense approval and earnings are not guaranteed. Build original, useful content and test every tool first.
