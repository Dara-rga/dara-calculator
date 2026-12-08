(() => {
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const svgNamespace = "http://www.w3.org/2000/svg";
  const presetFontFamilies = new Set([
    "khmer",
    "english",
    "sans",
    "rounded",
    "display",
    "handwritten",
    "monospace"
  ]);

  class BabyArtworkCanvas {
    constructor({ poster, layer, getElementName, onSelect, onEditStart, onChange, onEditEnd }) {
      if (!poster || !layer) throw new Error("Baby Artwork canvas elements are required.");
      this.poster = poster;
      this.layer = layer;
      this.getElementName = getElementName;
      this.onSelect = onSelect;
      this.onEditStart = onEditStart;
      this.onChange = onChange;
      this.onEditEnd = onEditEnd;
      this.state = null;
      this.selectedId = null;
      this.drag = null;

      this.layer.addEventListener("pointerdown", (event) => this.handlePointerDown(event));
      this.layer.addEventListener("pointermove", (event) => this.handlePointerMove(event));
      this.layer.addEventListener("pointerup", (event) => this.finishPointerEdit(event));
      this.layer.addEventListener("pointercancel", (event) => this.finishPointerEdit(event));
      this.layer.addEventListener("lostpointercapture", (event) => this.finishPointerEdit(event));
      this.layer.addEventListener("focusin", (event) => {
        const node = event.target.closest("[data-element-id]");
        if (node) this.selectElement(node.dataset.elementId);
      });
      this.layer.addEventListener("keydown", (event) => this.handleArrowKey(event));
      this.poster.addEventListener("pointerdown", (event) => {
        if (!event.target.closest("[data-element-id]")) this.selectElement(null);
      });
      this.resizeObserver = new ResizeObserver(() => {
        if (this.state) this.render(this.state, this.selectedId);
      });
      this.resizeObserver.observe(this.poster);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (this.state) this.render(this.state, this.selectedId);
        });
      }
    }

    render(state, selectedId) {
      this.state = state;
      this.selectedId = selectedId;
      this.poster.dataset.layout = state.layout;
      this.poster.dataset.canvasWidth = String(state.width);
      this.poster.dataset.canvasHeight = String(state.height);
      this.poster.dataset.grid = String(Boolean(state.showGrid));
      this.poster.style.aspectRatio = `${state.width} / ${state.height}`;
      const posterWidth = this.poster.getBoundingClientRect().width;
      const posterHeight = posterWidth * state.height / state.width;
      this.poster.style.borderWidth = `${Math.min(8, Math.min(posterWidth, posterHeight) * 0.025)}px`;
      this.poster.style.setProperty("--poster-background", state.background);
      this.poster.style.setProperty("--poster-accent", state.accent);
      this.poster.style.setProperty("--poster-text", state.textColor);
      this.poster.dataset.decorations = String(state.decorations);
      this.layer.replaceChildren();

      state.elements.forEach((element) => {
        if (element.visible === false) return;
        const text = this.getElementText(element);
        if (element.type === "text" && !text.trim()) return;

        const node = document.createElement("div");
        node.className = `baby-studio-canvas-object baby-studio-canvas-object-${element.type}`;
        node.dataset.elementId = element.id;
        node.dataset.elementType = element.type;
        node.tabIndex = 0;
        node.classList.toggle("is-selected", element.id === selectedId);
        node.classList.toggle("is-locked", Boolean(element.locked));
        node.setAttribute("role", "button");
        node.setAttribute("aria-pressed", String(element.id === selectedId));
        const elementName = this.getElementName(element);
        node.setAttribute("aria-label", element.type === "image"
          ? `${elementName}: ${element.alt || ""}`
          : element.type === "shape"
            ? elementName
            : `${elementName}: ${text}`);
        if (element.field) node.dataset.field = element.field;

        if (element.type === "text") {
          node.textContent = text;
          const fontFamily = element.fontFamily || "khmer";
          node.dataset.fontFamily = fontFamily;
          if (!presetFontFamilies.has(fontFamily)) {
            node.style.fontFamily = `"${fontFamily}", "Noto Sans Khmer", sans-serif`;
          }
          node.dataset.textEffect = element.textEffect || "none";
          node.dataset.textUnderline = String(Boolean(element.underline));
          node.style.fontWeight = String(element.fontWeight || 600);
          node.style.fontStyle = element.italic ? "italic" : "normal";
          node.style.textAlign = element.align;
          node.style.color = element.color || state.textColor;
          if (element.field === "offer" || element.field === "discountPercent" || element.field === "promotionPrice") {
            node.style.backgroundColor = element.backgroundColor || state.accent;
          }
          if (element.field === "originalPrice") node.classList.add("is-original-price");
        } else if (element.type === "image") {
          const image = document.createElement("img");
          image.src = element.src;
          image.alt = element.alt || "";
          image.draggable = false;
          image.addEventListener("load", () => {
            if (!element.aspectRatio && image.naturalHeight) {
              element.aspectRatio = image.naturalWidth / image.naturalHeight;
            }
          }, { once: true });
          node.append(image);
        } else if (element.type === "shape") {
          const svg = document.createElementNS(svgNamespace, "svg");
          const shapeWidth = element.width * state.width / 100;
          const shapeHeight = element.height * state.height / 100;
          const strokeWidth = element.strokeWidth === undefined ? 2 : element.strokeWidth;
          svg.setAttribute("viewBox", `0 0 ${shapeWidth} ${shapeHeight}`);
          svg.setAttribute("preserveAspectRatio", "none");
          svg.setAttribute("aria-hidden", "true");
          let shape;
          if (element.shapeKind === "ellipse") {
            shape = document.createElementNS(svgNamespace, "ellipse");
            shape.setAttribute("cx", String(shapeWidth / 2));
            shape.setAttribute("cy", String(shapeHeight / 2));
            shape.setAttribute("rx", String(Math.max(0, shapeWidth / 2 - strokeWidth / 2)));
            shape.setAttribute("ry", String(Math.max(0, shapeHeight / 2 - strokeWidth / 2)));
          } else if (element.shapeKind === "line") {
            shape = document.createElementNS(svgNamespace, "line");
            shape.setAttribute("x1", String(strokeWidth / 2));
            shape.setAttribute("y1", String(strokeWidth / 2));
            shape.setAttribute("x2", String(shapeWidth - strokeWidth / 2));
            shape.setAttribute("y2", String(shapeHeight - strokeWidth / 2));
          } else {
            shape = document.createElementNS(svgNamespace, "rect");
            shape.setAttribute("x", String(strokeWidth / 2));
            shape.setAttribute("y", String(strokeWidth / 2));
            shape.setAttribute("width", String(Math.max(0, shapeWidth - strokeWidth)));
            shape.setAttribute("height", String(Math.max(0, shapeHeight - strokeWidth)));
          }
          shape.setAttribute("fill", element.shapeKind === "line" ? "none" : element.fill || state.accent);
          shape.setAttribute("stroke", element.stroke || state.textColor);
          shape.setAttribute("stroke-width", String(strokeWidth));
          shape.setAttribute("stroke-linecap", "round");
          svg.append(shape);
          node.append(svg);
        }

        const handle = document.createElement("span");
        handle.className = "baby-studio-canvas-resize-handle";
        handle.dataset.resizeHandle = "true";
        handle.setAttribute("aria-hidden", "true");
        node.append(handle);
        this.layer.append(node);
        this.applyGeometry(node, element, element.type === "text");
      });
    }

    fitTextToBox(node, element) {
      const baseFontSize = element.fontSize * this.poster.clientWidth / this.state.width;
      if (!baseFontSize || !node.clientWidth || !node.clientHeight) return;
      let fontSize = baseFontSize;
      const minFontSize = Math.max(1, baseFontSize * 0.4);
      node.style.fontSize = `${fontSize}px`;

      for (let attempt = 0; attempt < 12; attempt += 1) {
        const widthScale = node.scrollWidth > node.clientWidth
          ? node.clientWidth / node.scrollWidth
          : 1;
        const heightScale = node.scrollHeight > node.clientHeight
          ? node.clientHeight / node.scrollHeight
          : 1;
        const scale = Math.min(widthScale, heightScale);
        if (scale >= 1) break;
        const nextFontSize = Math.max(minFontSize, fontSize * scale * 0.94);
        if (nextFontSize >= fontSize) break;
        fontSize = nextFontSize;
        node.style.fontSize = `${fontSize}px`;
      }
    }

    getElementText(element) {
      if (element.type !== "text") return "";
      return element.field
        ? this.formatField(element.field, this.state.fields[element.field])
        : element.text;
    }

    formatField(field, value) {
      if (field === "discountPercent" && value) return `${value}%`;
      return value || "";
    }

    selectElement(id) {
      if (this.selectedId === id) return;
      this.selectedId = id;
      this.updateSelectionStyles();
      this.onSelect(id);
    }

    updateSelectionStyles() {
      this.layer.querySelectorAll("[data-element-id]").forEach((node) => {
        const selected = node.dataset.elementId === this.selectedId;
        node.classList.toggle("is-selected", selected);
        node.setAttribute("aria-pressed", String(selected));
      });
    }

    applyGeometry(node, element, fitText = false) {
      node.style.left = `${element.x}%`;
      node.style.top = `${element.y}%`;
      node.style.width = `${element.width}%`;
      node.style.height = `${element.height}%`;
      if (fitText) this.fitTextToBox(node, element);
    }

    handlePointerDown(event) {
      if (event.button !== 0) return;
      const node = event.target.closest("[data-element-id]");
      if (!node) return;
      const element = this.state.elements.find((candidate) => candidate.id === node.dataset.elementId);
      if (!element) throw new Error(`Canvas element not found: ${node.dataset.elementId}`);

      this.selectElement(element.id);
      if (element.locked) {
        event.preventDefault();
        return;
      }
      this.onEditStart();
      this.drag = {
        id: element.id,
        node,
        pointerId: event.pointerId,
        resize: Boolean(event.target.closest("[data-resize-handle]")),
        startX: event.clientX,
        startY: event.clientY,
        initialX: element.x,
        initialY: element.y,
        initialWidth: element.width,
        initialHeight: element.height,
        changed: false
      };
      node.setPointerCapture(event.pointerId);
      event.preventDefault();
    }

    handlePointerMove(event) {
      if (!this.drag || event.pointerId !== this.drag.pointerId) return;
      const element = this.state.elements.find((candidate) => candidate.id === this.drag.id);
      if (!element) throw new Error(`Canvas element not found during drag: ${this.drag.id}`);
      const rect = this.poster.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const deltaX = (event.clientX - this.drag.startX) / rect.width * 100;
      const deltaY = (event.clientY - this.drag.startY) / rect.height * 100;
      if (Math.abs(deltaX) < 0.01 && Math.abs(deltaY) < 0.01) return;
      const previousX = element.x;
      const previousY = element.y;
      const previousWidth = element.width;
      const previousHeight = element.height;

      if (this.drag.resize) {
        const minWidth = 3;
        const minHeight = 2;
        if (element.type === "image" && element.aspectRatio) {
          const heightPerWidth = rect.width / (element.aspectRatio * rect.height);
          const maxWidth = Math.max(0, Math.min(100 - element.x, (100 - element.y) / heightPerWidth));
          element.width = clamp(this.drag.initialWidth + deltaX, Math.min(minWidth, maxWidth), maxWidth);
          element.height = element.width * heightPerWidth;
        } else {
          element.width = clamp(this.drag.initialWidth + deltaX, minWidth, 100 - element.x);
          element.height = clamp(this.drag.initialHeight + deltaY, minHeight, 100 - element.y);
        }
      } else {
        element.x = clamp(this.drag.initialX + deltaX, 0, 100 - element.width);
        element.y = clamp(this.drag.initialY + deltaY, 0, 100 - element.height);
      }

      if (this.state.snapToGrid) {
        const gridStep = 5;
        if (this.drag.resize) {
          const snappedWidth = Math.round(element.width / gridStep) * gridStep;
          if (element.type === "image" && element.aspectRatio) {
            const heightPerWidth = rect.width / (element.aspectRatio * rect.height);
            const maxWidth = Math.max(0, Math.min(100 - element.x, (100 - element.y) / heightPerWidth));
            element.width = clamp(snappedWidth, Math.min(3, maxWidth), maxWidth);
            element.height = element.width * heightPerWidth;
          } else {
            element.width = clamp(snappedWidth, 3, 100 - element.x);
            element.height = clamp(Math.round(element.height / gridStep) * gridStep, 2, 100 - element.y);
          }
        } else {
          element.x = clamp(Math.round(element.x / gridStep) * gridStep, 0, 100 - element.width);
          element.y = clamp(Math.round(element.y / gridStep) * gridStep, 0, 100 - element.height);
        }
      }

      if (element.x === previousX && element.y === previousY && element.width === previousWidth && element.height === previousHeight) return;
      this.drag.changed = true;
      this.onChange();
      this.applyGeometry(this.drag.node, element, this.drag.resize && element.type === "text");
    }

    finishPointerEdit(event) {
      if (!this.drag || (event.pointerId !== undefined && event.pointerId !== this.drag.pointerId)) return;
      const { node, pointerId, changed } = this.drag;
      this.drag = null;
      if (node.hasPointerCapture(pointerId)) node.releasePointerCapture(pointerId);
      this.onEditEnd();
      if (changed) this.onSelect(this.selectedId);
    }

    handleArrowKey(event) {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      const node = event.target.closest("[data-element-id]");
      if (!node) return;
      const element = this.state.elements.find((candidate) => candidate.id === node.dataset.elementId);
      if (!element) throw new Error(`Canvas element not found for keyboard movement: ${node.dataset.elementId}`);
      if (element.locked) {
        event.preventDefault();
        return;
      }

      const step = event.shiftKey ? 5 : 1;
      const initialX = element.x;
      const initialY = element.y;
      this.onEditStart();
      if (event.key === "ArrowLeft") element.x = clamp(element.x - step, 0, 100 - element.width);
      if (event.key === "ArrowRight") element.x = clamp(element.x + step, 0, 100 - element.width);
      if (event.key === "ArrowUp") element.y = clamp(element.y - step, 0, 100 - element.height);
      if (event.key === "ArrowDown") element.y = clamp(element.y + step, 0, 100 - element.height);
      const changed = element.x !== initialX || element.y !== initialY;
      if (changed) this.onChange();
      this.applyGeometry(node, element);
      this.onEditEnd();
      if (changed) this.onSelect(this.selectedId);
      event.preventDefault();
    }
  }

  window.BabyArtworkCanvas = BabyArtworkCanvas;
})();
