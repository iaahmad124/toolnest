/* IMTLOVEPDF PDF Studio
   All processing happens in the visitor's browser.
   Requires PDF-Lib (already used by your existing Merge PDF tool).
*/

(function () {
  "use strict";

  const PDFJS_URL =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
  const PDFJS_WORKER =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  const PDFKIT_URL =
    "https://cdnjs.cloudflare.com/ajax/libs/pdfkit/0.13.0/pdfkit.standalone.js";
  const BLOB_STREAM_URL =
    "https://cdnjs.cloudflare.com/ajax/libs/blob-stream/0.1.3/blob-stream.min.js";

  const tools = [
    {
      id: "split",
      icon: "✂️",
      name: "Split PDF",
      description: "Save every page as a separate PDF file.",
      button: "Split PDF",
      fields: ""
    },
    {
      id: "compress",
      icon: "🗜️",
      name: "Compress PDF",
      description: "Reduce PDF size by converting pages to compressed images.",
      button: "Compress PDF",
      fields: `
        <label>Image quality</label>
        <select data-quality>
          <option value="0.45">Smaller file</option>
          <option value="0.65" selected>Balanced</option>
          <option value="0.85">Higher quality</option>
        </select>`
    },
    {
      id: "rotate",
      icon: "🔄",
      name: "Rotate PDF",
      description: "Rotate all pages or selected pages.",
      button: "Rotate PDF",
      fields: `
        <label>Pages (e.g. 1,3-5). Leave blank for all pages.</label>
        <input data-pages placeholder="All pages">
        <label>Rotation</label>
        <select data-angle>
          <option value="90">90° clockwise</option>
          <option value="180">180°</option>
          <option value="270">270° clockwise</option>
        </select>`
    },
    {
      id: "delete",
      icon: "🗑️",
      name: "Delete PDF Pages",
      description: "Remove unwanted pages from your PDF.",
      button: "Delete Pages",
      fields: `
        <label>Pages to delete (e.g. 2,4-6)</label>
        <input data-pages placeholder="2,4-6" required>`
    },
    {
      id: "extract",
      icon: "📄",
      name: "Extract PDF Pages",
      description: "Create a new PDF containing only selected pages.",
      button: "Extract Pages",
      fields: `
        <label>Pages to extract (e.g. 1,3-5)</label>
        <input data-pages placeholder="1,3-5" required>`
    },
    {
      id: "images",
      icon: "🖼️",
      name: "Images to PDF",
      description: "Combine JPG, PNG and other browser-supported images into one PDF.",
      button: "Create PDF",
      fields: ""
    },
    {
      id: "toimages",
      icon: "📸",
      name: "PDF to Images",
      description: "Convert each PDF page into a downloadable PNG image.",
      button: "Convert to Images",
      fields: `
        <label>Image resolution</label>
        <select data-scale>
          <option value="1">Standard</option>
          <option value="1.5" selected>High</option>
          <option value="2">Very high</option>
        </select>`
    },
    {
      id: "numbers",
      icon: "🔢",
      name: "Add Page Numbers",
      description: "Add page numbers to your PDF pages.",
      button: "Add Page Numbers",
      fields: `
        <label>Starting number</label>
        <input data-start type="number" min="1" value="1">
        <label>Position</label>
        <select data-position>
          <option value="bottom-center">Bottom centre</option>
          <option value="bottom-right">Bottom right</option>
          <option value="bottom-left">Bottom left</option>
          <option value="top-center">Top centre</option>
        </select>`
    },
    {
      id: "protect",
      icon: "🔐",
      name: "Protect PDF",
      description: "Create a password-protected PDF. Pages are converted to images.",
      button: "Protect PDF",
      fields: `
        <label>Open password (minimum 6 characters)</label>
        <input data-password type="password" minlength="6" placeholder="Enter password" required>
        <label>Confirm password</label>
        <input data-confirm type="password" minlength="6" placeholder="Confirm password" required>`
    }
  ];

  const style = document.createElement("style");
  style.textContent = `
    #imtlovepdf-pdf-studio {
      max-width: 1180px;
      margin: 55px auto;
      padding: 0 20px;
      color: inherit;
      font-family: inherit;
    }
    #imtlovepdf-pdf-studio .pdf-heading {
      text-align: center;
      margin-bottom: 28px;
    }
    #imtlovepdf-pdf-studio .pdf-heading h2 {
      margin: 0 0 9px;
      font-size: clamp(25px, 4vw, 34px);
      font-weight: 800;
    }
    #imtlovepdf-pdf-studio .pdf-heading p {
      margin: 0;
      opacity: .72;
      line-height: 1.6;
    }
    #imtlovepdf-pdf-studio .pdf-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
    }
    #imtlovepdf-pdf-studio .pdf-card {
      border: 1px solid rgba(128,128,128,.24);
      border-radius: 16px;
      padding: 20px;
      background: var(--card-bg, rgba(128,128,128,.045));
      min-width: 0;
    }
    #imtlovepdf-pdf-studio .pdf-card-icon {
      font-size: 27px;
      margin-bottom: 10px;
    }
    #imtlovepdf-pdf-studio .pdf-card h3 {
      margin: 0 0 8px;
      font-size: 18px;
    }
    #imtlovepdf-pdf-studio .pdf-card p {
      min-height: 44px;
      margin: 0 0 15px;
      font-size: 13px;
      line-height: 1.55;
      opacity: .72;
    }
    #imtlovepdf-pdf-studio label {
      display: block;
      margin: 12px 0 6px;
      font-size: 12px;
      font-weight: 700;
    }
    #imtlovepdf-pdf-studio input,
    #imtlovepdf-pdf-studio select {
      display: block;
      box-sizing: border-box;
      width: 100%;
      min-height: 41px;
      padding: 9px 11px;
      border: 1px solid rgba(128,128,128,.35);
      border-radius: 9px;
      background: var(--input-bg, transparent);
      color: inherit;
      font: inherit;
      font-size: 13px;
    }
    #imtlovepdf-pdf-studio input[type=file] {
      padding: 8px;
      font-size: 12px;
    }
    #imtlovepdf-pdf-studio button {
      width: 100%;
      min-height: 43px;
      margin-top: 15px;
      padding: 10px 14px;
      border: 0;
      border-radius: 9px;
      background: var(--accent, #2563eb);
      color: white;
      font: inherit;
      font-size: 13px;
      font-weight: 750;
      cursor: pointer;
    }
    #imtlovepdf-pdf-studio button:disabled {
      opacity: .55;
      cursor: wait;
    }
    #imtlovepdf-pdf-studio .pdf-status {
      min-height: 18px;
      margin-top: 10px;
      font-size: 12px;
      line-height: 1.5;
      overflow-wrap: anywhere;
    }
    #imtlovepdf-pdf-studio .pdf-note {
      margin-top: 22px;
      padding: 14px 16px;
      border-radius: 10px;
      background: rgba(128,128,128,.09);
      font-size: 12px;
      line-height: 1.6;
      opacity: .85;
    }
    @media (max-width: 850px) {
      #imtlovepdf-pdf-studio .pdf-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 560px) {
      #imtlovepdf-pdf-studio {
        margin: 38px auto;
        padding: 0 14px;
      }
      #imtlovepdf-pdf-studio .pdf-grid {
        grid-template-columns: 1fr;
      }
      #imtlovepdf-pdf-studio .pdf-card p {
        min-height: 0;
      }
    }
  `;
  document.head.appendChild(style);

  function addScript(src) {
    return new Promise((resolve, reject) => {
      const existing = [...document.scripts].find(s => s.src === src);
      if (existing) {
        if (existing.dataset.loaded === "yes") return resolve();
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = src;
      script.onload = () => {
        script.dataset.loaded = "yes";
        resolve();
      };
      script.onerror = () => reject(new Error("Could not load a required PDF library."));
      document.head.appendChild(script);
    });
  }

  async function loadPdfJs() {
    if (!window.pdfjsLib) await addScript(PDFJS_URL);
    if (!window.pdfjsLib) throw new Error("PDF rendering library did not load.");
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    return window.pdfjsLib;
  }

  async function loadPdfKit() {
    if (!window.PDFDocument) await addScript(PDFKIT_URL);
    if (!window.blobStream) await addScript(BLOB_STREAM_URL);
    if (!window.PDFDocument || !window.blobStream) {
      throw new Error("The PDF password library could not be loaded.");
    }
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  function downloadBytes(bytes, filename, type = "application/pdf") {
    downloadBlob(new Blob([bytes], { type }), filename);
  }

  function baseName(filename) {
    return filename.replace(/\.pdf$/i, "").replace(/[^\w-]+/g, "-") || "document";
  }

  async function readPdf(file) {
    if (!file || file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      throw new Error("Please select a valid PDF file.");
    }
    if (!window.PDFLib) throw new Error("PDF-Lib is not available. Please refresh the page.");
    return window.PDFLib.PDFDocument.load(await file.arrayBuffer());
  }

  function parsePages(value, total) {
    const result = new Set();
    const parts = value.split(",").map(x => x.trim()).filter(Boolean);

    if (!parts.length) throw new Error("Please enter the page numbers.");

    for (const part of parts) {
      if (/^\d+$/.test(part)) {
        const n = Number(part);
        if (n < 1 || n > total) throw new Error(`Page ${n} is outside this PDF.`);
        result.add(n - 1);
      } else if (/^\d+\s*-\s*\d+$/.test(part)) {
        const [a, b] = part.split("-").map(x => Number(x.trim()));
        if (a < 1 || b > total || a > b) {
          throw new Error(`Invalid page range: ${part}`);
        }
        for (let n = a; n <= b; n++) result.add(n - 1);
      } else {
        throw new Error(`Invalid page entry: ${part}`);
      }
    }

    return [...result].sort((a, b) => a - b);
  }

  async function renderPdfPages(file, scale, callback) {
    const pdfjs = await loadPdfJs();
    const data = new Uint8Array(await file.arrayBuffer());
    const pdf = await pdfjs.getDocument({ data }).promise;

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d", { alpha: false });

      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);

      await page.render({ canvasContext: context, viewport }).promise;
      await callback(canvas, pageNumber, viewport);

      canvas.width = 0;
      canvas.height = 0;
    }

    return pdf.numPages;
  }

  function canvasToJpeg(canvas, quality) {
    return canvas.toDataURL("image/jpeg", quality);
  }

  async function runTool(id, card) {
    const fileInput = card.querySelector("[data-file]");
    const file = fileInput && fileInput.files[0];
    const status = card.querySelector(".pdf-status");

    if (!file) throw new Error("Please choose a file first.");

    const name = baseName(file.name);

    if (id === "images") {
      const files = [...fileInput.files];
      if (!files.length) throw new Error("Please select one or more images.");

      const { PDFDocument } = window.PDFLib;
      const pdf = await PDFDocument.create();

      for (const imageFile of files) {
        const bytes = await imageFile.arrayBuffer();
        let image;

        if (imageFile.type === "image/png") {
          image = await pdf.embedPng(bytes);
        } else if (imageFile.type === "image/jpeg" || imageFile.type === "image/jpg") {
          image = await pdf.embedJpg(bytes);
        } else {
          const bitmap = await createImageBitmap(imageFile);
          const canvas = document.createElement("canvas");
          canvas.width = bitmap.width;
          canvas.height = bitmap.height;
          canvas.getContext("2d").drawImage(bitmap, 0, 0);
          const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.92));
          if (!blob) throw new Error(`Could not convert ${imageFile.name}.`);
          image = await pdf.embedJpg(await blob.arrayBuffer());
          bitmap.close();
        }

        const page = pdf.addPage([image.width, image.height]);
        page.drawImage(image, {
          x: 0,
          y: 0,
          width: image.width,
          height: image.height
        });
      }

      downloadBytes(await pdf.save(), "imtlovepdf-images-to-pdf.pdf");
      return `${files.length} image(s) added to the PDF.`;
    }

    if (id === "toimages") {
      const scale = Number(card.querySelector("[data-scale]").value);
      let count = 0;

      await renderPdfPages(file, scale, async (canvas, pageNumber) => {
        const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
        if (!blob) throw new Error(`Could not convert page ${pageNumber}.`);
        downloadBlob(blob, `${name}-page-${pageNumber}.png`);
        count++;
        status.textContent = `Preparing image ${count}...`;
      });

      return `${count} page image(s) created. Your browser may ask permission for multiple downloads.`;
    }

    if (id === "compress") {
      const quality = Number(card.querySelector("[data-quality]").value);
      const { PDFDocument } = window.PDFLib;
      const output = await PDFDocument.create();
      let count = 0;

      await renderPdfPages(file, 1.25, async (canvas) => {
        const jpeg = canvasToJpeg(canvas, quality);
        const image = await output.embedJpg(jpeg);
        const page = output.addPage([image.width, image.height]);
        page.drawImage(image, {
          x: 0,
          y: 0,
          width: image.width,
          height: image.height
        });
        count++;
        status.textContent = `Compressing page ${count}...`;
      });

      downloadBytes(await output.save(), `${name}-compressed.pdf`);
      return "Compressed PDF created. Check the file size; some PDFs may not become smaller.";
    }

    if (id === "protect") {
      const password = card.querySelector("[data-password]").value;
      const confirm = card.querySelector("[data-confirm]").value;

      if (password.length < 6) throw new Error("Password must contain at least 6 characters.");
      if (password !== confirm) throw new Error("The passwords do not match.");

      await loadPdfKit();

      const pages = [];
      await renderPdfPages(file, 1.5, async canvas => {
        pages.push({
          data: canvasToJpeg(canvas, 0.9),
          width: canvas.width,
          height: canvas.height
        });
        status.textContent = `Preparing page ${pages.length}...`;
      });

      const doc = new window.PDFDocument({
        autoFirstPage: false,
        userPassword: password,
        ownerPassword: password
      });
      const stream = doc.pipe(window.blobStream());

      const finished = new Promise((resolve, reject) => {
        stream.on("finish", () => resolve(stream.toBlob("application/pdf")));
        stream.on("error", reject);
      });

      for (const page of pages) {
        doc.addPage({
          size: [page.width, page.height],
          margin: 0
        });
        doc.image(page.data, 0, 0, {
          width: page.width,
          height: page.height
        });
      }

      doc.end();
      const blob = await finished;
      downloadBlob(blob, `${name}-protected.pdf`);
      return "Password-protected PDF created.";
    }

    const pdf = await readPdf(file);
    const total = pdf.getPageCount();
    const pagesInput = card.querySelector("[data-pages]");
    const pageSpec = pagesInput ? pagesInput.value.trim() : "";

    if (id === "split") {
      for (let i = 0; i < total; i++) {
        const part = await window.PDFLib.PDFDocument.create();
        const [copied] = await part.copyPages(pdf, [i]);
        part.addPage(copied);
        downloadBytes(await part.save(), `${name}-page-${i + 1}.pdf`);
        status.textContent = `Creating page ${i + 1} of ${total}...`;
      }
      return `${total} separate PDF file(s) created. Your browser may ask permission for multiple downloads.`;
    }

    if (id === "rotate") {
      const angle = Number(card.querySelector("[data-angle]").value);
      const selected = pageSpec ? parsePages(pageSpec, total) : [...Array(total).keys()];

      selected.forEach(index => {
        const page = pdf.getPage(index);
        const current = page.getRotation().angle;
        page.setRotation(window.PDFLib.degrees((current + angle) % 360));
      });

      downloadBytes(await pdf.save(), `${name}-rotated.pdf`);
      return `${selected.length} page(s) rotated.`;
    }

    if (id === "delete") {
      const remove = new Set(parsePages(pageSpec, total));
      const keep = [...Array(total).keys()].filter(i => !remove.has(i));
      if (!keep.length) throw new Error("You cannot delete every page.");

      const output = await window.PDFLib.PDFDocument.create();
      const copied = await output.copyPages(pdf, keep);
      copied.forEach(page => output.addPage(page));

      downloadBytes(await output.save(), `${name}-pages-deleted.pdf`);
      return `${remove.size} page(s) removed.`;
    }

    if (id === "extract") {
      const selected = parsePages(pageSpec, total);
      const output = await window.PDFLib.PDFDocument.create();
      const copied = await output.copyPages(pdf, selected);
      copied.forEach(page => output.addPage(page));

      downloadBytes(await output.save(), `${name}-extracted-pages.pdf`);
      return `${selected.length} page(s) extracted.`;
    }

    if (id === "numbers") {
      const start = Number(card.querySelector("[data-start]").value);
      const position = card.querySelector("[data-position]").value;
      if (!Number.isInteger(start) || start < 1) throw new Error("Enter a valid starting number.");

      const font = await pdf.embedFont(window.PDFLib.StandardFonts.Helvetica);
      const pages = pdf.getPages();

      pages.forEach((page, index) => {
        const { width, height } = page.getSize();
        const size = 11;
        const label = String(start + index);
        const textWidth = font.widthOfTextAtSize(label, size);
        let x = (width - textWidth) / 2;
        let y = 18;

        if (position === "bottom-right") x = width - textWidth - 25;
        if (position === "bottom-left") x = 25;
        if (position === "top-center") {
          x = (width - textWidth) / 2;
          y = height - 25;
        }

        page.drawText(label, {
          x,
          y,
          size,
          font,
          color: window.PDFLib.rgb(0.25, 0.25, 0.25)
        });
      });

      downloadBytes(await pdf.save(), `${name}-numbered.pdf`);
      return `${pages.length} page number(s) added.`;
    }

    throw new Error("Unknown PDF tool.");
  }

  function createStudio() {
    if (document.getElementById("imtlovepdf-pdf-studio")) return;

    const section = document.createElement("section");
    section.id = "imtlovepdf-pdf-studio";

    section.innerHTML = `
      <div class="pdf-heading">
        <h2>PDF Tools</h2>
        <p>More useful PDF tools — free to use and processed directly in your browser.</p>
      </div>
      <div class="pdf-grid">
        ${tools.map(tool => `
          <article class="pdf-card" data-tool="${tool.id}">
            <div class="pdf-card-icon">${tool.icon}</div>
            <h3>${tool.name}</h3>
            <p>${tool.description}</p>
            <label>${tool.id === "images" ? "Choose image files" : "Choose PDF file"}</label>
            <input
              data-file
              type="file"
              ${tool.id === "images"
                ? 'accept="image/*" multiple'
                : 'accept="application/pdf,.pdf"'}
              ${tool.id === "images" ? "" : "required"}
            >
            ${tool.fields}
            <button type="button" data-run>${tool.button}</button>
            <div class="pdf-status" aria-live="polite"></div>
          </article>
        `).join("")}
      </div>
      <div class="pdf-note">
        <strong>Privacy:</strong> Your selected documents are processed locally in your browser.
        IMTLOVEPDF does not upload your PDF files to its server. Some features load PDF libraries
        from a content delivery network. Compressing and password-protecting PDFs converts
        pages into images, which can remove selectable text, links and other interactive content.
      </div>
    `;

    const footer = document.querySelector("footer");
    const main = document.querySelector("main");

    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(section, footer);
    } else if (main && main.parentNode) {
      main.parentNode.appendChild(section);
    } else {
      document.body.appendChild(section);
    }

    section.addEventListener("click", async event => {
      const button = event.target.closest("[data-run]");
      if (!button) return;

      const card = button.closest("[data-tool]");
      const id = card.dataset.tool;
      const status = card.querySelector(".pdf-status");

      button.disabled = true;
      status.textContent = "Working... Please keep this page open.";

      try {
        const message = await runTool(id, card);
        status.textContent = message;
      } catch (error) {
        console.error("IMTLOVEPDF PDF Studio:", error);
        status.textContent = error && error.message
          ? error.message
          : "Something went wrong. Please try again.";
      } finally {
        button.disabled = false;
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createStudio, { once: true });
  } else {
    createStudio();
  }
})();
