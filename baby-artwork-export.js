(() => {
  function createExportError(code) {
    const error = new Error(code);
    error.name = "BabyArtworkExportError";
    return error;
  }

  async function waitForImage(image) {
    if (!image.complete) {
      await new Promise((resolve, reject) => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", () => reject(createExportError("image")), { once: true });
      });
    }
    if (!image.naturalWidth || !image.naturalHeight) throw createExportError("image");
    if (typeof image.decode === "function") await image.decode();
  }

  function cleanClone(poster, width, height, transparent, scale) {
    const clone = poster.cloneNode(true);
    clone.removeAttribute("id");
    clone.querySelectorAll(".is-selected").forEach((node) => node.classList.remove("is-selected"));
    const sourceObjects = [...poster.querySelectorAll(".baby-studio-canvas-object-image")];
    const clonedObjects = [...clone.querySelectorAll(".baby-studio-canvas-object-image")];
    if (sourceObjects.length !== clonedObjects.length) throw createExportError("image");
    clonedObjects.forEach((node, index) => {
      const sourceObject = sourceObjects[index];
      const sourceImage = sourceObject.querySelector("img");
      const image = node.querySelector("img");
      if (!sourceImage || !image || !sourceImage.naturalWidth || !sourceImage.naturalHeight) {
        throw createExportError("image");
      }

      const imageScale = Math.min(
        sourceObject.clientWidth / sourceImage.naturalWidth,
        sourceObject.clientHeight / sourceImage.naturalHeight
      );
      if (!imageScale || !Number.isFinite(imageScale)) throw createExportError("image");
      const displayWidth = sourceImage.naturalWidth * imageScale;
      const displayHeight = sourceImage.naturalHeight * imageScale;
      const raster = document.createElement("canvas");
      raster.width = Math.max(1, Math.ceil(displayWidth * scale));
      raster.height = Math.max(1, Math.ceil(displayHeight * scale));
      const context = raster.getContext("2d");
      if (!context) throw createExportError("canvas");
      context.drawImage(sourceImage, 0, 0, raster.width, raster.height);
      raster.style.width = `${displayWidth}px`;
      raster.style.height = `${displayHeight}px`;
      node.style.display = "flex";
      node.style.alignItems = "center";
      node.style.justifyContent = "center";
      image.replaceWith(raster);
    });
    clone.querySelectorAll(".baby-studio-canvas-resize-handle").forEach((node) => node.remove());
    clone.querySelectorAll("[data-element-id]").forEach((node) => {
      node.tabIndex = -1;
      node.setAttribute("aria-pressed", "false");
      node.removeAttribute("id");
    });
    clone.style.width = `${width}px`;
    clone.style.height = `${height}px`;
    clone.style.maxWidth = "none";
    clone.style.flex = "none";
    clone.style.transform = "none";
    clone.style.aspectRatio = `${poster.dataset.canvasWidth} / ${poster.dataset.canvasHeight}`;
    if (transparent) clone.style.background = "transparent";
    return clone;
  }

  async function renderArtwork({ poster, width, height, transparent, onProgress }) {
    if (typeof window.html2canvas !== "function") throw createExportError("renderer");
    if (!poster || !Number.isInteger(width) || !Number.isInteger(height)) {
      throw createExportError("canvas");
    }

    onProgress("exportWaiting", 12);
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    if (document.fonts && !document.fonts.check('16px "Noto Sans Khmer"')) {
      throw createExportError("font");
    }
    await Promise.all([...poster.querySelectorAll("img")].map(waitForImage));

    const computed = getComputedStyle(poster);
    const layoutWidth = Number.parseFloat(computed.width);
    const layoutHeight = Number.parseFloat(computed.height);
    if (!layoutWidth || !layoutHeight) throw createExportError("canvas");

    const clone = cleanClone(poster, layoutWidth, layoutHeight, transparent, width / layoutWidth);
    const stage = document.createElement("div");
    stage.setAttribute("aria-hidden", "true");
    stage.style.position = "fixed";
    stage.style.left = "-100000px";
    stage.style.top = "0";
    stage.style.width = `${layoutWidth}px`;
    stage.style.height = `${layoutHeight}px`;
    stage.style.overflow = "hidden";
    stage.style.pointerEvents = "none";
    stage.append(clone);
    document.body.append(stage);

    let captured;
    try {
      onProgress("exportRendering", 24);
      captured = await window.html2canvas(clone, {
        allowTaint: false,
        backgroundColor: transparent ? null : "#ffffff",
        height: layoutHeight,
        logging: false,
        scale: width / layoutWidth,
        useCORS: true,
        width: layoutWidth
      });
    } catch (error) {
      console.error("Could not render Baby Artwork export:", error);
      throw createExportError("render");
    } finally {
      stage.remove();
    }

    if (!captured.width || !captured.height) throw createExportError("canvas");
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { alpha: transparent });
    if (!context) throw createExportError("canvas");
    if (!transparent) {
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);
    }
    context.drawImage(captured, 0, 0, width, height);
    return canvas;
  }

  function canvasToBlob(canvas, mimeType, quality) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob || blob.type !== mimeType) {
          reject(createExportError("canvas"));
          return;
        }
        resolve(blob);
      }, mimeType, quality);
    });
  }

  function textBytes(text) {
    return new TextEncoder().encode(text);
  }

  async function createPdf(jpegBlob, width, height) {
    const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer());
    const pointsPerPixel = 72 / 96;
    const pageWidth = (width * pointsPerPixel).toFixed(4);
    const pageHeight = (height * pointsPerPixel).toFixed(4);
    const content = `q\n${pageWidth} 0 0 ${pageHeight} 0 0 cm\n/Im0 Do\nQ\n`;
    const contentBytes = textBytes(content);
    const chunks = [];
    const offsets = [0];
    let byteLength = 0;

    const append = (bytes) => {
      chunks.push(bytes);
      byteLength += bytes.length;
    };
    const appendText = (text) => append(textBytes(text));
    const appendObject = (number, parts) => {
      offsets[number] = byteLength;
      appendText(`${number} 0 obj\n`);
      parts.forEach((part) => typeof part === "string" ? appendText(part) : append(part));
      appendText("\nendobj\n");
    };

    appendText("%PDF-1.4\n");
    appendObject(1, ["<< /Type /Catalog /Pages 2 0 R >>"]);
    appendObject(2, ["<< /Type /Pages /Kids [3 0 R] /Count 1 >>"]);
    appendObject(3, [
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] `,
      "/Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>"
    ]);
    appendObject(4, [
      `<< /Length ${contentBytes.length} >>\nstream\n`,
      contentBytes,
      "endstream"
    ]);
    appendObject(5, [
      `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} `,
      `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`,
      jpegBytes,
      "\nendstream"
    ]);

    const xrefOffset = byteLength;
    appendText("xref\n0 6\n0000000000 65535 f \n");
    for (let number = 1; number <= 5; number += 1) {
      appendText(`${String(offsets[number]).padStart(10, "0")} 00000 n \n`);
    }
    appendText(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);
    return new Blob(chunks, { type: "application/pdf" });
  }

  async function exportArtwork(options) {
    const { format, quality, width, height } = options;
    const canvas = await renderArtwork(options);
    options.onProgress("exportEncoding", 76);

    if (format === "png") return canvasToBlob(canvas, "image/png");
    if (format === "jpg") return canvasToBlob(canvas, "image/jpeg", quality);
    if (format === "pdf") {
      const jpeg = await canvasToBlob(canvas, "image/jpeg", 0.98);
      return createPdf(jpeg, width, height);
    }
    throw createExportError("format");
  }

  window.BabyArtworkExporter = Object.freeze({ exportArtwork });
})();
