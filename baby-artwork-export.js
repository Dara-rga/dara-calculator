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
    clone.querySelectorAll(".baby-studio-grid-overlay").forEach((node) => node.remove());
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

  function escapeXml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function dataUrlFromBlob(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.addEventListener("error", () => reject(createExportError("image")), { once: true });
      reader.addEventListener("load", () => {
        if (typeof reader.result !== "string") {
          reject(createExportError("image"));
          return;
        }
        resolve(reader.result);
      }, { once: true });
      reader.readAsDataURL(blob);
    });
  }

  async function getEmbeddedImageSource(image) {
    if (image.currentSrc.startsWith("data:image/")) return image.currentSrc;
    try {
      const response = await fetch(image.currentSrc);
      if (!response.ok) throw createExportError("image");
      return await dataUrlFromBlob(await response.blob());
    } catch (error) {
      if (error && error.name === "BabyArtworkExportError") throw error;
      throw createExportError("image");
    }
  }

  function shapeMarkup(element, width, height) {
    const x = element.x * width / 100;
    const y = element.y * height / 100;
    const shapeWidth = element.width * width / 100;
    const shapeHeight = element.height * height / 100;
    const fill = element.shapeKind === "line" ? "none" : escapeXml(element.fill || "#000000");
    const stroke = escapeXml(element.stroke || "#000000");
    const strokeWidth = Math.max(0, Number(element.strokeWidth) || 0);
    const attributes = `fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round"`;

    if (element.shapeKind === "ellipse") {
      return `<ellipse cx="${x + shapeWidth / 2}" cy="${y + shapeHeight / 2}" rx="${shapeWidth / 2}" ry="${shapeHeight / 2}" ${attributes}/>`;
    }
    if (element.shapeKind === "line") {
      return `<line x1="${x}" y1="${y}" x2="${x + shapeWidth}" y2="${y + shapeHeight}" ${attributes}/>`;
    }
    return `<rect x="${x}" y="${y}" width="${shapeWidth}" height="${shapeHeight}" ${attributes}/>`;
  }

  function getTextEffects(element, layout, fontSize, index, exportScale) {
    const filterId = `text-effect-${index}`;
    const isPriceLayout = (layout === "user-price" || layout === "user-buy-two-get-one")
      && element.field === "headline";
    const effect = element.textEffect || "none";
    const definitions = [];
    const attributes = [];

    if (isPriceLayout) {
      attributes.push('stroke="#ffffff"', `stroke-width="${exportScale}"`, 'paint-order="stroke fill"');
      definitions.push(
        `<filter id="${filterId}" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">`,
        `<feDropShadow in="SourceGraphic" dx="0" dy="${3 * exportScale}" stdDeviation="0" flood-color="#b90f18" result="hard-shadow"/>`,
        `<feDropShadow in="SourceGraphic" dx="${2 * exportScale}" dy="${6 * exportScale}" stdDeviation="${(layout === "user-price" ? 2.5 : 2) * exportScale}" flood-color="#460000" flood-opacity="${layout === "user-price" ? 0.25 : 0.24}" result="soft-shadow"/>`,
        '<feMerge><feMergeNode in="soft-shadow"/><feMergeNode in="hard-shadow"/><feMergeNode in="SourceGraphic"/></feMerge>',
        "</filter>"
      );
    } else if (effect === "shadow" || effect === "glow") {
      const deviation = effect === "shadow" ? fontSize * 0.08 : fontSize * 0.22;
      const dx = effect === "shadow" ? fontSize * 0.06 : 0;
      const dy = effect === "shadow" ? fontSize * 0.06 : 0;
      const color = effect === "shadow" ? "#142030" : (element.color || "#333333");
      const opacity = effect === "shadow" ? 0.65 : 0.9;
      definitions.push(
        `<filter id="${filterId}" x="-40%" y="-40%" width="180%" height="180%" color-interpolation-filters="sRGB"><feDropShadow dx="${dx}" dy="${dy}" stdDeviation="${deviation}" flood-color="${escapeXml(color)}" flood-opacity="${opacity}"/></filter>`
      );
    } else if (effect === "outline") {
      attributes.push('stroke="#172033"', `stroke-width="${exportScale}"`, 'paint-order="stroke fill"');
    }

    if (definitions.length) attributes.push(`filter="url(#${filterId})"`);
    return { definitions, attributes: attributes.join(" ") };
  }

  async function createSvgArtwork({ poster, width, height, state, onProgress }) {
    if (!poster || !state || !Number.isInteger(width) || !Number.isInteger(height)) {
      throw createExportError("canvas");
    }

    onProgress("exportWaiting", 12);
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    await Promise.all([...poster.querySelectorAll("img")].map(waitForImage));

    const nodes = new Map([...poster.querySelectorAll("[data-element-id]")]
      .map((node) => [node.dataset.elementId, node]));
    const parts = [`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`];
    const definitions = [];
    const posterWidth = poster.getBoundingClientRect().width;
    const exportScale = posterWidth ? width / posterWidth : 1;
    if (state.layout === "user-save-price") {
      parts.push(
        `<rect width="${width}" height="${height}" fill="#ffffff"/>`,
        `<polygon points="0,0 ${width},0 ${width},${height * 0.47} 0,${height * 0.65}" fill="${escapeXml(state.accent)}"/>`
      );
    } else {
      parts.push(`<rect width="${width}" height="${height}" fill="${escapeXml(state.background)}"/>`);
    }
    if (state.layout === "user-save-price") {
      const radians = 14 * Math.PI / 180;
      const centerX = width * 0.51;
      const centerY = height * 0.36 + exportScale;
      const halfLength = width * 0.82 / 2;
      const offsetX = Math.cos(radians) * halfLength;
      const offsetY = Math.sin(radians) * halfLength;
      parts.push(`<line x1="${centerX - offsetX}" y1="${centerY - offsetY}" x2="${centerX + offsetX}" y2="${centerY + offsetY}" stroke="#ffffff" stroke-width="${2 * exportScale}"/>`);
    } else if (state.layout === "user-price" || state.layout === "user-buy-two-get-one") {
      parts.push(`<line x1="0" y1="${height / 2}" x2="${width}" y2="${height / 2}" stroke="#ffffff" stroke-opacity="0.9" stroke-width="${2 * exportScale}"/>`);
    }

    for (const element of state.elements) {
      if (element.visible === false) continue;
      const x = element.x * width / 100;
      const y = element.y * height / 100;
      const elementWidth = element.width * width / 100;
      const elementHeight = element.height * height / 100;

      if (element.type === "shape") {
        parts.push(shapeMarkup(element, width, height));
        continue;
      }

      if (element.type === "image") {
        const node = nodes.get(element.id);
        const image = node && node.querySelector("img");
        if (!image) throw createExportError("image");
        const source = await getEmbeddedImageSource(image);
        parts.push(`<image x="${x}" y="${y}" width="${elementWidth}" height="${elementHeight}" preserveAspectRatio="xMidYMid meet" href="${escapeXml(source)}"/>`);
        continue;
      }

      const text = element.field
        ? element.field === "discountPercent" && state.fields[element.field]
          ? `${state.fields[element.field]}%`
          : state.fields[element.field] || ""
        : element.text || "";
      if (!text.trim()) continue;

      const node = nodes.get(element.id);
      const style = node ? getComputedStyle(node) : null;
      const fontSize = style && posterWidth
        ? Number.parseFloat(style.fontSize) * width / posterWidth
        : element.fontSize || 24;
      const lines = String(text).split(/\r?\n/);
      const lineHeight = fontSize * 1.2;
      const firstLineY = y + elementHeight / 2 - (lines.length - 1) * lineHeight / 2;
      const textAnchor = element.align === "left" ? "start" : element.align === "right" ? "end" : "middle";
      const textX = element.align === "left" ? x : element.align === "right" ? x + elementWidth : x + elementWidth / 2;
      const color = element.color || state.textColor;
      const fontFamily = style ? style.fontFamily : "sans-serif";
      const fontWeight = element.fontWeight || 600;
      const fontStyle = element.italic ? "italic" : "normal";
      const textDecoration = [
        element.underline ? "underline" : "",
        element.field === "originalPrice" ? "line-through" : ""
      ].filter(Boolean).join(" ");
      const textEffects = getTextEffects(element, state.layout, fontSize, definitions.length, exportScale);
      definitions.push(...textEffects.definitions);

      if (element.backgroundColor) {
        parts.push(`<rect x="${x}" y="${y}" width="${elementWidth}" height="${elementHeight}" rx="12" fill="${escapeXml(element.backgroundColor)}"/>`);
      }
      const tspans = lines.map((line, index) => (
        `<tspan x="${textX}" y="${firstLineY + index * lineHeight}">${escapeXml(line)}</tspan>`
      )).join("");
      parts.push(`<text text-anchor="${textAnchor}" dominant-baseline="central" fill="${escapeXml(color)}" font-family="${escapeXml(fontFamily)}" font-size="${fontSize}" font-weight="${fontWeight}" font-style="${fontStyle}"${textDecoration ? ` text-decoration="${textDecoration}"` : ""}${textEffects.attributes ? ` ${textEffects.attributes}` : ""}>${tspans}</text>`);
    }

    if (definitions.length) parts.splice(1, 0, `<defs>${definitions.join("")}</defs>`);
    parts.push("</svg>");
    onProgress("exportEncoding", 76);
    return new Blob([parts.join("")], { type: "image/svg+xml;charset=utf-8" });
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

  async function createPdf(jpegBlob, width, height, pageSize) {
    const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer());
    const pointsPerPixel = 72 / 96;
    const pageWidth = (pageSize ? pageSize.width : width * pointsPerPixel).toFixed(4);
    const pageHeight = (pageSize ? pageSize.height : height * pointsPerPixel).toFixed(4);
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
    if (format === "svg") return createSvgArtwork(options);
    const canvas = await renderArtwork(options);
    options.onProgress("exportEncoding", 76);

    if (format === "png") return canvasToBlob(canvas, "image/png");
    if (format === "jpg") return canvasToBlob(canvas, "image/jpeg", quality);
    if (format === "pdf") {
      const jpeg = await canvasToBlob(canvas, "image/jpeg", 0.98);
      return createPdf(jpeg, width, height, options.pdfPageSize);
    }
    throw createExportError("format");
  }

  window.BabyArtworkExporter = Object.freeze({ exportArtwork });
})();
