(() => {
  const library = window.BabyArtworkStudioLibrary;
  const Canvas = window.BabyArtworkCanvas;
  if (!library || !Array.isArray(library.templates) || library.templates.length === 0) {
    throw new Error("Baby Artwork Studio template library is missing or empty.");
  }

  function getCanvasElementName(element) {
    if (element.type === "image") return localize("imageElement");
    const definition = fieldDefinitions.find((field) => field.key === element.field);
    return definition ? localize(definition.label) : localize("customText");
  }
  if (typeof Canvas !== "function") throw new Error("Baby Artwork Studio canvas component is missing.");

  const getDomElement = (id) => {
    const element = document.getElementById(id);
    if (!element) throw new Error(`Baby Artwork Studio is missing #${id}.`);
    return element;
  };

  const elements = {
    root: getDomElement("babyArtworkStudioView"),
    list: getDomElement("babyStudioTemplateList"),
    count: getDomElement("babyStudioTemplateCount"),
    search: getDomElement("babyStudioTemplateSearch"),
    emptyState: getDomElement("babyStudioEmptyState"),
    useTemplate: getDomElement("babyStudioUseTemplate"),
    status: getDomElement("babyStudioTemplateStatus"),
    currentTemplate: getDomElement("babyStudioCurrentTemplate"),
    textFields: getDomElement("babyStudioTextFields"),
    poster: getDomElement("babyStudioPoster"),
    canvasLayer: getDomElement("babyStudioCanvasElements"),
    canvasZoom: getDomElement("babyStudioCanvasZoom"),
    canvasSize: document.querySelector(".baby-studio-canvas-size"),
    undo: getDomElement("babyStudioUndo"),
    redo: getDomElement("babyStudioRedo"),
    reset: getDomElement("babyStudioResetTemplate"),
    preview: getDomElement("babyStudioPreview"),
    download: getDomElement("babyStudioDownload"),
    previewDialog: getDomElement("babyStudioPreviewDialog"),
    previewMount: getDomElement("babyStudioPreviewMount"),
    closePreview: getDomElement("babyStudioClosePreview"),
    fullscreenPreview: getDomElement("babyStudioFullscreenPreview"),
    customDimensions: getDomElement("babyStudioCustomDimensions"),
    customWidth: getDomElement("babyStudioCustomWidth"),
    customHeight: getDomElement("babyStudioCustomHeight"),
    applyCustomDimensions: getDomElement("babyStudioApplyCustomDimensions"),
    zoomOut: getDomElement("babyStudioZoomOut"),
    zoomIn: getDomElement("babyStudioZoomIn"),
    zoomValue: getDomElement("babyStudioZoomValue"),
    background: getDomElement("babyStudioBackgroundColor"),
    accent: getDomElement("babyStudioAccentColor"),
    textColor: getDomElement("babyStudioTextColor"),
    decorations: getDomElement("babyStudioDecorationsToggle"),
    productSelect: getDomElement("babyStudioProductSelect"),
    upload: getDomElement("babyStudioImageUpload"),
    uploadButton: getDomElement("babyStudioUploadButton"),
    duplicate: getDomElement("babyStudioDuplicateElement"),
    delete: getDomElement("babyStudioDeleteElement"),
    removeImage: getDomElement("babyStudioRemoveImage"),
    selectedName: getDomElement("babyStudioSelectedElementName"),
    selectedText: getDomElement("babyStudioSelectedText"),
    fontSize: getDomElement("babyStudioElementFontSize"),
    fontSizeValue: getDomElement("babyStudioElementFontSizeValue"),
    elementColor: getDomElement("babyStudioElementColor"),
    fontFamily: getDomElement("babyStudioFontFamily"),
    alignment: getDomElement("babyStudioTextAlignment"),
    x: getDomElement("babyStudioElementX"),
    y: getDomElement("babyStudioElementY"),
    width: getDomElement("babyStudioElementWidth"),
    height: getDomElement("babyStudioElementHeight"),
    exportDialog: getDomElement("babyStudioExportDialog"),
    closeExport: getDomElement("babyStudioCloseExport"),
    cancelExport: getDomElement("babyStudioCancelExport"),
    exportForm: getDomElement("babyStudioExportForm"),
    exportFilename: getDomElement("babyStudioExportFilename"),
    exportFormat: getDomElement("babyStudioExportFormat"),
    exportQualityGroup: getDomElement("babyStudioExportQualityGroup"),
    exportQuality: getDomElement("babyStudioExportQuality"),
    exportQualityValue: getDomElement("babyStudioExportQualityValue"),
    exportTransparentGroup: getDomElement("babyStudioExportTransparentGroup"),
    exportTransparent: getDomElement("babyStudioExportTransparent"),
    exportCanvasSize: getDomElement("babyStudioExportCanvasSize"),
    exportProgress: getDomElement("babyStudioExportProgress"),
    exportProgressBar: getDomElement("babyStudioExportProgressBar"),
    exportProgressText: getDomElement("babyStudioExportProgressText"),
    exportError: getDomElement("babyStudioExportError"),
    startExport: getDomElement("babyStudioStartExport")
  };

  if (!elements.canvasSize) throw new Error("Baby Artwork Studio canvas dimensions label is missing.");

  const messages = {
    km: {
      resetTemplate: "កំណត់ Template ឡើងវិញ",
      canvasZoom: "ពង្រីកផ្ទាំង",
      zoomOut: "បង្រួម",
      zoomIn: "ពង្រីក",
      selectedText: "អត្ថបទរបស់ Element ដែលបានជ្រើស",
      fontSize: "ទំហំអក្សរ",
      selectedTextColor: "ពណ៌អក្សររបស់ Element",
      fontFamily: "ប្រភេទពុម្ពអក្សរ",
      fontKhmer: "សមស្របសម្រាប់ភាសាខ្មែរ",
      fontEnglish: "អក្សរអង់គ្លេស",
      textAlignment: "តម្រឹមអត្ថបទ",
      alignLeft: "ឆ្វេង",
      alignCenter: "កណ្ដាល",
      alignRight: "ស្ដាំ",
      positionX: "ទីតាំង X (%)",
      positionY: "ទីតាំង Y (%)",
      elementWidth: "ទទឹង (%)",
      elementHeight: "កម្ពស់ (%)",
      chooseSampleImage: "ជ្រើសរើសរូបគំរូ",
      uploadImage: "បង្ហោះ / ប្ដូររូបភាព",
      uploadHelp: "PNG, JPEG ឬ WebP · មិនលើស ១០ MB ក្នុងមួយរូប",
      duplicateElement: "ស្ទួន Element",
      deleteElement: "លុប Element ដែលបានជ្រើស",
      removeImage: "លុបរូបភាពដែលបានជ្រើស",
      previewTitle: "មើល Artwork ជាមុន",
      closePreview: "បិទការមើលជាមុន",
      customCanvas: "កំណត់ផ្ទាល់ខ្លួន",
      customCanvasWidth: "ទទឹង (100–4096 px)",
      customCanvasHeight: "កម្ពស់ (100–4096 px)",
      applyCustomCanvas: "អនុវត្តទំហំផ្ទាំង",
      invalidCanvasDimensions: "សូមបញ្ចូលទទឹង និងកម្ពស់ជាចំនួនគត់ពី 100 ដល់ 4096 px។",
      customCanvasApplied: "បានអនុវត្តទំហំផ្ទាំងផ្ទាល់ខ្លួន។",
      fullScreenPreview: "ពេញអេក្រង់",
      exitFullScreenPreview: "ចេញពីពេញអេក្រង់",
      exportTitle: "ទាញយក Artwork",
      exportDescription: "កំណត់ឈ្មោះ និងទ្រង់ទ្រាយឯកសារមុនពេលទាញយក។",
      exportFilename: "ឈ្មោះឯកសារ",
      exportFormat: "ទ្រង់ទ្រាយឯកសារ",
      exportQuality: "គុណភាពរូបភាព",
      exportQualityHelp: "អនុវត្តចំពោះ JPG ប៉ុណ្ណោះ។",
      exportTransparent: "ផ្ទៃខាងក្រោយថ្លា (PNG)",
      exportCanvasSize: "ទំហំផ្ទាំង",
      closeExport: "បិទការកំណត់ទាញយក",
      cancelExport: "បោះបង់",
      downloadArtwork: "ទាញយក Artwork",
      exportPreparing: "កំពុងរៀបចំ Artwork…",
      exportWaiting: "កំពុងរង់ចាំពុម្ពអក្សរ និងរូបភាព…",
      exportRendering: "កំពុងបង្កើតរូបភាពក្នុងទំហំដើម…",
      exportEncoding: "កំពុងបង្កើតឯកសារ…",
      exportStartingDownload: "កំពុងចាប់ផ្ដើមទាញយក…",
      exportComplete: "បានបង្កើតឯកសាររួចរាល់។",
      exportInvalidFilename: "សូមបញ្ចូលឈ្មោះឯកសារដែលត្រឹមត្រូវ។",
      exportFontError: "មិនអាចផ្ទុកពុម្ពអក្សរខ្មែរបានទេ។ សូមផ្ទុកទំព័រឡើងវិញ ហើយសាកម្ដងទៀត។",
      exportImageError: "មិនអាចផ្ទុករូបភាពផលិតផលមួយ ឬច្រើនបានទេ។",
      exportCanvasError: "កម្មវិធីរុករកមិនអាចបង្កើតរូបភាពទំហំដែលបានជ្រើសទេ។ សូមសាកទំហំតូចជាងនេះ។",
      exportRendererError: "មិនអាចបង្ហាញ Artwork សម្រាប់ទាញយកបានទេ។",
      exportGenericError: "ការនាំចេញបរាជ័យ។ សូមសាកម្ដងទៀត។",
      showDecorations: "បង្ហាញគ្រឿងតុបតែង",
      mainTitle: "ចំណងជើងសំខាន់",
      subtitle: "ចំណងជើងរង",
      productName: "ឈ្មោះផលិតផល",
      discountPercent: "ភាគរយបញ្ចុះតម្លៃ",
      originalPrice: "តម្លៃដើម",
      promotionPrice: "តម្លៃប្រូម៉ូសិន",
      promotionDate: "កាលបរិច្ឆេទប្រូម៉ូសិន",
      additionalDescription: "ការពិពណ៌នាបន្ថែម",
      topLabel: "ស្លាកខាងលើ",
      offerText: "អត្ថបទប្រូម៉ូសិន",
      footerText: "អត្ថបទខាងក្រោម",
      emptySelection: "ជ្រើសរើស Element លើផ្ទាំង ដើម្បីកែរចនាប័ទ្ម ឬទីតាំង។",
      customText: "អត្ថបទចម្លង",
      imageElement: "រូបផលិតផល",
      templateSelected: "បានជ្រើសរើស",
      templateApplied: "បានបើក Template សម្រាប់កែសម្រួល។",
      templateReset: "បានកំណត់ Template ដើមឡើងវិញ។",
      imageTypeError: "ប្រភេទឯកសារមិនត្រឹមត្រូវ។ សូមប្រើ PNG, JPEG ឬ WebP។",
      imageSizeError: "រូបភាពត្រូវមានទំហំមិនលើស ១០ MB ក្នុងមួយឯកសារ។",
      imageReadError: "មិនអាចអានរូបភាពនេះបានទេ។ សូមព្យាយាមម្ដងទៀត។",
      imageDecodeError: "ឯកសារនេះមិនមែនជារូបភាពត្រឹមត្រូវទេ។",
      imageUploaded: "បានបន្ថែមរូបភាពទៅក្នុង Artwork។",
      imageRemoved: "បានលុបរូបភាពចេញពី Artwork។",
      noSelectedElement: "សូមជ្រើសរើស Element ជាមុនសិន។",
      fontSizeLabel: "ទំហំអក្សរ"
    },
    en: {
      resetTemplate: "Reset template",
      canvasZoom: "Canvas zoom",
      zoomOut: "Zoom out",
      zoomIn: "Zoom in",
      selectedText: "Selected element text",
      fontSize: "Selected font size",
      selectedTextColor: "Selected text color",
      fontFamily: "Font family",
      fontKhmer: "Khmer-friendly",
      fontEnglish: "English serif",
      textAlignment: "Text alignment",
      alignLeft: "Left",
      alignCenter: "Center",
      alignRight: "Right",
      positionX: "X position (%)",
      positionY: "Y position (%)",
      elementWidth: "Width (%)",
      elementHeight: "Height (%)",
      chooseSampleImage: "Choose sample image",
      uploadImage: "Upload / replace image",
      uploadHelp: "PNG, JPEG or WebP · up to 10 MB each",
      duplicateElement: "Duplicate element",
      deleteElement: "Delete selected",
      removeImage: "Remove selected image",
      previewTitle: "Artwork preview",
      closePreview: "Close preview",
      customCanvas: "Custom",
      customCanvasWidth: "Width (100–4096 px)",
      customCanvasHeight: "Height (100–4096 px)",
      applyCustomCanvas: "Apply dimensions",
      invalidCanvasDimensions: "Enter whole-number dimensions from 100 to 4096 px.",
      customCanvasApplied: "Custom canvas dimensions applied.",
      fullScreenPreview: "Full screen",
      exitFullScreenPreview: "Exit full screen",
      exportTitle: "Export artwork",
      exportDescription: "Set a file name and format before downloading.",
      exportFilename: "File name",
      exportFormat: "File format",
      exportQuality: "Image quality",
      exportQualityHelp: "Applies to JPG only.",
      exportTransparent: "Transparent background (PNG)",
      exportCanvasSize: "Canvas size",
      closeExport: "Close export settings",
      cancelExport: "Cancel",
      downloadArtwork: "Download Artwork",
      exportPreparing: "Preparing artwork…",
      exportWaiting: "Waiting for fonts and images…",
      exportRendering: "Rendering artwork at original resolution…",
      exportEncoding: "Encoding export file…",
      exportStartingDownload: "Starting download…",
      exportComplete: "Export is ready.",
      exportInvalidFilename: "Enter a valid file name.",
      exportFontError: "The Khmer font could not be loaded. Reload the page and try again.",
      exportImageError: "One or more product images could not be loaded.",
      exportCanvasError: "Your browser could not create this canvas size. Try a smaller size.",
      exportRendererError: "The artwork could not be rendered for export.",
      exportGenericError: "Export failed. Please try again.",
      showDecorations: "Show decorations",
      mainTitle: "Main title",
      subtitle: "Subtitle",
      productName: "Product name",
      discountPercent: "Discount percentage",
      originalPrice: "Original price",
      promotionPrice: "Promotion price",
      promotionDate: "Promotion date",
      additionalDescription: "Additional description",
      topLabel: "Top label",
      offerText: "Promotion text",
      footerText: "Footer text",
      emptySelection: "Select a canvas element to adjust its text, style, or position.",
      customText: "Duplicated text",
      imageElement: "Product image",
      templateSelected: "Selected",
      templateApplied: "Template loaded into the editor.",
      templateReset: "Template reset to its original design.",
      imageTypeError: "Unsupported file type. Use PNG, JPEG, or WebP.",
      imageSizeError: "Each image must be 10 MB or smaller.",
      imageReadError: "Could not read that image. Please try again.",
      imageDecodeError: "This file is not a valid image.",
      imageUploaded: "Image added to the artwork.",
      imageRemoved: "Image removed from the artwork.",
      noSelectedElement: "Select an element first.",
      fontSizeLabel: "Font size"
    },
    zh: {
      resetTemplate: "重置模板",
      canvasZoom: "画布缩放",
      zoomOut: "缩小",
      zoomIn: "放大",
      selectedText: "所选元素文字",
      fontSize: "所选文字大小",
      selectedTextColor: "所选文字颜色",
      fontFamily: "字体",
      fontKhmer: "适合高棉文",
      fontEnglish: "英文字体",
      textAlignment: "文字对齐",
      alignLeft: "左对齐",
      alignCenter: "居中",
      alignRight: "右对齐",
      positionX: "X 位置 (%)",
      positionY: "Y 位置 (%)",
      elementWidth: "宽度 (%)",
      elementHeight: "高度 (%)",
      chooseSampleImage: "选择示例图片",
      uploadImage: "上传 / 替换图片",
      uploadHelp: "PNG、JPEG 或 WebP · 每张不超过 10 MB",
      duplicateElement: "复制元素",
      deleteElement: "删除所选元素",
      removeImage: "删除所选图片",
      previewTitle: "作品预览",
      closePreview: "关闭预览",
      customCanvas: "自定义",
      customCanvasWidth: "宽度（100–4096 像素）",
      customCanvasHeight: "高度（100–4096 像素）",
      applyCustomCanvas: "应用尺寸",
      invalidCanvasDimensions: "请输入 100 到 4096 像素之间的整数尺寸。",
      customCanvasApplied: "已应用自定义画布尺寸。",
      fullScreenPreview: "全屏",
      exitFullScreenPreview: "退出全屏",
      exportTitle: "导出作品",
      exportDescription: "下载前设置文件名和格式。",
      exportFilename: "文件名",
      exportFormat: "文件格式",
      exportQuality: "图像质量",
      exportQualityHelp: "仅适用于 JPG。",
      exportTransparent: "透明背景（PNG）",
      exportCanvasSize: "画布尺寸",
      closeExport: "关闭导出设置",
      cancelExport: "取消",
      downloadArtwork: "下载作品",
      exportPreparing: "正在准备作品…",
      exportWaiting: "正在等待字体和图片…",
      exportRendering: "正在以原始分辨率渲染作品…",
      exportEncoding: "正在生成导出文件…",
      exportStartingDownload: "正在开始下载…",
      exportComplete: "导出文件已就绪。",
      exportInvalidFilename: "请输入有效的文件名。",
      exportFontError: "无法加载高棉字体。请刷新页面后重试。",
      exportImageError: "一个或多个商品图片无法加载。",
      exportCanvasError: "浏览器无法创建此画布尺寸，请尝试较小尺寸。",
      exportRendererError: "无法渲染作品以供导出。",
      exportGenericError: "导出失败，请重试。",
      showDecorations: "显示装饰",
      mainTitle: "主标题",
      subtitle: "副标题",
      productName: "商品名称",
      discountPercent: "折扣百分比",
      originalPrice: "原价",
      promotionPrice: "促销价",
      promotionDate: "促销日期",
      additionalDescription: "补充说明",
      topLabel: "顶部标签",
      offerText: "促销文字",
      footerText: "底部文字",
      emptySelection: "选择画布元素以调整文字、样式或位置。",
      customText: "复制的文字",
      imageElement: "商品图片",
      templateSelected: "已选择",
      templateApplied: "模板已载入编辑器。",
      templateReset: "模板已恢复为原始设计。",
      imageTypeError: "不支持此文件类型。请使用 PNG、JPEG 或 WebP。",
      imageSizeError: "每张图片大小不得超过 10 MB。",
      imageReadError: "无法读取图片，请重试。",
      imageDecodeError: "此文件不是有效图片。",
      imageUploaded: "图片已添加到作品。",
      imageRemoved: "图片已从作品中移除。",
      noSelectedElement: "请先选择一个元素。",
      fontSizeLabel: "字体大小"
    }
  };

  const languageOrder = ["km", "en", "zh"];
  const ratios = {
    "4:5": { width: 1080, height: 1350 },
    "1:1": { width: 1080, height: 1080 },
    "9:16": { width: 1080, height: 1920 },
    "16:9": { width: 1920, height: 1080 }
  };
  const fieldDefinitions = [
    { key: "headline", label: "mainTitle", type: "text", maxLength: 80, rows: 1 },
    { key: "subtitle", label: "subtitle", type: "textarea", maxLength: 120, rows: 2 },
    { key: "productName", label: "productName", type: "text", maxLength: 50, rows: 1 },
    { key: "discountPercent", label: "discountPercent", type: "number", min: 0, max: 100, step: 0.1 },
    { key: "originalPrice", label: "originalPrice", type: "text", maxLength: 30, rows: 1 },
    { key: "promotionPrice", label: "promotionPrice", type: "text", maxLength: 30, rows: 1 },
    { key: "promotionDate", label: "promotionDate", type: "text", maxLength: 50, rows: 1 },
    { key: "additionalDescription", label: "additionalDescription", type: "textarea", maxLength: 140, rows: 3 },
    { key: "eyebrow", label: "topLabel", type: "text", maxLength: 36, rows: 1 },
    { key: "offer", label: "offerText", type: "text", maxLength: 48, rows: 1 },
    { key: "footer", label: "footerText", type: "text", maxLength: 80, rows: 1 }
  ];
  const fieldLayouts = [
    { field: "eyebrow", x: 10, y: 5, width: 80, height: 4, fontSize: 22, align: "center", fontWeight: 700 },
    { field: "headline", x: 8, y: 12, width: 84, height: 13, fontSize: 72, align: "center", fontWeight: 800 },
    { field: "subtitle", x: 10, y: 26, width: 80, height: 7, fontSize: 25, align: "center", fontWeight: 500 },
    { field: "productName", x: 10, y: 62, width: 80, height: 5, fontSize: 26, align: "center", fontWeight: 650 },
    { field: "offer", x: 12, y: 69, width: 76, height: 6, fontSize: 34, align: "center", fontWeight: 800 },
    { field: "discountPercent", x: 10, y: 77, width: 27, height: 5, fontSize: 29, align: "center", fontWeight: 800 },
    { field: "originalPrice", x: 38, y: 77, width: 25, height: 5, fontSize: 23, align: "center", fontWeight: 500 },
    { field: "promotionPrice", x: 64, y: 77, width: 27, height: 5, fontSize: 27, align: "center", fontWeight: 800 },
    { field: "promotionDate", x: 10, y: 84, width: 80, height: 4, fontSize: 19, align: "center", fontWeight: 500 },
    { field: "additionalDescription", x: 9, y: 89, width: 82, height: 5, fontSize: 19, align: "center", fontWeight: 500 },
    { field: "footer", x: 10, y: 95, width: 80, height: 4, fontSize: 18, align: "center", fontWeight: 500 }
  ];
  const productImageLayout = { x: 35, y: 36, width: 30, height: 25 };
  const maxHistory = 30;
  const maxImageBytes = 10 * 1024 * 1024;
  const acceptedImageTypes = new Set(["image/png", "image/jpeg", "image/webp"]);

  let language = document.documentElement.lang;
  if (!languageOrder.includes(language)) language = "en";
  let categoryFilter = "all";
  let selectedTemplateId = library.templates[0].id;
  let selectedElementId = "headline";
  const zoomLevels = [50, 75, 100, 125, 150];
  let zoom = 100;
  let state = null;
  let transactionSnapshot = null;
  let transactionChanged = false;
  const undoStack = [];
  const redoStack = [];
  const fieldInputs = new Map();
  let statusKey = "";
  let isExporting = false;

  const canvas = new Canvas({
    poster: elements.poster,
    layer: elements.canvasLayer,
    getElementName: getCanvasElementName,
    onSelect: (id) => {
      selectedElementId = id;
      syncSelectionPanel();
    },
    onEditStart: beginTransaction,
    onChange: markTransactionChanged,
    onEditEnd: finishTransaction
  });

  function getTemplate(id) {
    const template = library.templates.find((candidate) => candidate.id === id);
    if (!template) throw new Error(`Baby Artwork Studio template not found: ${id}`);
    return template;
  }

  function getCategory(id) {
    const category = library.categories.find((candidate) => candidate.id === id);
    if (!category) throw new Error(`Baby Artwork Studio category not found: ${id}`);
    return category;
  }

  function localized(values) {
    return values[language] || values.en || "";
  }

  function localize(key) {
    const message = messages[language][key];
    if (!message) throw new Error(`Baby Artwork Studio message not found: ${key}`);
    return message;
  }

  function cloneState(source) {
    return {
      ...source,
      fields: { ...source.fields },
      editedFields: [...source.editedFields],
      elements: source.elements.map((element) => ({ ...element }))
    };
  }

  function getTemplateFieldDefaults(template, locale) {
    const copy = template.copy[locale] || template.copy.en;
    return {
      headline: copy.headline,
      subtitle: copy.description,
      eyebrow: copy.eyebrow,
      offer: copy.offer,
      footer: copy.footer
    };
  }

  function createDefaultState(template, locale) {
    const defaults = getTemplateFieldDefaults(template, locale);
    const fields = {
      headline: defaults.headline,
      subtitle: defaults.subtitle,
      productName: "",
      discountPercent: "",
      originalPrice: "",
      promotionPrice: "",
      promotionDate: "",
      additionalDescription: "",
      eyebrow: defaults.eyebrow,
      offer: defaults.offer,
      footer: defaults.footer
    };
    const elementsState = fieldLayouts.map((layout) => ({
      id: layout.field,
      type: "text",
      field: layout.field,
      name: layout.field,
      text: "",
      x: layout.x,
      y: layout.y,
      width: layout.width,
      height: layout.height,
      fontSize: layout.fontSize,
      fontWeight: layout.fontWeight,
      fontFamily: "khmer",
      align: layout.align,
      color: "",
      visible: true
    }));
    elementsState.splice(3, 0, {
      id: "product-image",
      type: "image",
      name: "productImage",
      src: template.image,
      alt: "",
      x: productImageLayout.x,
      y: productImageLayout.y,
      width: productImageLayout.width,
      height: productImageLayout.height,
      visible: true
    });

    return {
      templateId: template.id,
      layout: template.layout,
      width: ratios["4:5"].width,
      height: ratios["4:5"].height,
      ratio: "4:5",
      background: template.palette.background,
      accent: template.palette.accent,
      textColor: template.palette.text,
      decorations: true,
      fields,
      editedFields: [],
      elements: elementsState
    };
  }

  function getElement(id) {
    return state.elements.find((element) => element.id === id);
  }

  function getSelectedElement() {
    return selectedElementId ? getElement(selectedElementId) : null;
  }

  function getFieldElement(field) {
    return state.elements.find((element) => element.type === "text" && element.field === field);
  }

  function setStatus(key, values) {
    statusKey = key;
    let text = key ? localize(key) : "";
    if (values) {
      Object.entries(values).forEach(([name, value]) => {
        text = text.split(`{${name}}`).join(String(value));
      });
    }
    if (key === "templateSelected") text += `: ${localized(getTemplate(selectedTemplateId).name)}`;
    elements.status.textContent = text;
  }

  function beginTransaction() {
    if (transactionSnapshot) return;
    transactionSnapshot = cloneState(state);
    transactionChanged = false;
  }

  function markTransactionChanged() {
    if (!transactionSnapshot) beginTransaction();
    transactionChanged = true;
  }

  function finishTransaction() {
    if (!transactionSnapshot) return;
    if (transactionChanged) {
      undoStack.push(transactionSnapshot);
      if (undoStack.length > maxHistory) undoStack.shift();
      redoStack.length = 0;
    }
    transactionSnapshot = null;
    transactionChanged = false;
    syncHistoryButtons();
  }

  function performEdit(change) {
    finishTransaction();
    beginTransaction();
    change();
    markTransactionChanged();
    finishTransaction();
    renderEditor();
  }

  function getTextValue(element) {
    if (!element || element.type !== "text") return "";
    if (!element.field) return element.text || "";
    const value = state.fields[element.field] || "";
    return element.field === "discountPercent" && value ? `${value}%` : value;
  }

  function renderFieldControls() {
    elements.textFields.replaceChildren();
    fieldDefinitions.forEach((definition) => {
      const inputId = `babyStudioField-${definition.key}`;
      const label = document.createElement("label");
      label.className = "baby-studio-field";
      label.htmlFor = inputId;

      const labelText = document.createElement("span");
      labelText.dataset.editorI18n = definition.label;
      label.append(labelText);

      const input = document.createElement(definition.type === "textarea" ? "textarea" : "input");
      input.id = inputId;
      input.dataset.studioField = definition.key;
      if (definition.type !== "textarea") input.type = definition.type;
      if (definition.maxLength) input.maxLength = definition.maxLength;
      if (definition.rows && definition.type === "textarea") input.rows = definition.rows;
      if (definition.min !== undefined) input.min = String(definition.min);
      if (definition.max !== undefined) input.max = String(definition.max);
      if (definition.step !== undefined) input.step = String(definition.step);
      input.addEventListener("focus", () => {
        beginTransaction();
        const fieldElement = getFieldElement(definition.key);
        if (fieldElement) canvas.selectElement(fieldElement.id);
      });
      input.addEventListener("blur", finishTransaction);
      input.addEventListener("input", () => updateField(definition.key, input.value));
      fieldInputs.set(definition.key, input);
      label.append(input);
      elements.textFields.append(label);
    });
  }

  function renderTemplates() {
    const query = elements.search.value.toLocaleLowerCase().trim();
    const visibleTemplates = library.templates.filter((template) => {
      const category = getCategory(template.category);
      const searchable = [
        ...languageOrder.map((locale) => template.name[locale]),
        ...languageOrder.map((locale) => category.label[locale]),
        ...languageOrder.map((locale) => template.copy[locale].headline),
        template.category,
        template.layout
      ].join(" ").toLocaleLowerCase();
      const matchesCategory = categoryFilter === "all" || template.category === categoryFilter;
      return matchesCategory && (!query || searchable.includes(query));
    });

    elements.list.replaceChildren();
    visibleTemplates.forEach((template) => {
      const category = getCategory(template.category);
      const card = document.createElement("article");
      card.className = "baby-studio-template";
      card.classList.toggle("is-selected", template.id === selectedTemplateId);
      card.setAttribute("role", "listitem");
      card.dataset.templateId = template.id;

      const button = document.createElement("button");
      button.className = "baby-studio-template-select";
      button.type = "button";
      button.dataset.templateId = template.id;
      button.setAttribute("aria-pressed", String(template.id === selectedTemplateId));
      button.setAttribute("aria-label", `${localized(template.name)} — ${localized(category.label)}`);

      const thumbnail = document.createElement("span");
      thumbnail.className = "baby-studio-template-art";
      thumbnail.dataset.layout = template.layout;
      thumbnail.style.setProperty("--template-background", template.palette.background);
      thumbnail.style.setProperty("--template-accent", template.palette.accent);
      thumbnail.style.setProperty("--template-text", template.palette.text);

      const image = document.createElement("img");
      image.src = template.image;
      image.alt = "";
      image.loading = "lazy";
      thumbnail.append(image);

      const lines = document.createElement("span");
      lines.className = "baby-studio-template-art-lines";
      lines.setAttribute("aria-hidden", "true");
      thumbnail.append(lines);

      const copy = document.createElement("span");
      copy.className = "baby-studio-template-copy";
      const name = document.createElement("strong");
      name.textContent = localized(template.name);
      const categoryName = document.createElement("small");
      categoryName.textContent = localized(category.label);
      copy.append(name, categoryName);

      const check = document.createElement("span");
      check.className = "baby-studio-template-check";
      check.setAttribute("aria-hidden", "true");
      check.textContent = template.id === selectedTemplateId ? "✓" : "";
      button.append(thumbnail, copy, check);
      card.append(button);
      elements.list.append(card);
    });

    elements.count.textContent = String(visibleTemplates.length);
    elements.emptyState.hidden = visibleTemplates.length !== 0;
  }

  function renderCanvas() {
    canvas.render(state, selectedElementId);
    elements.canvasSize.textContent = `${state.width} × ${state.height} px`;
  }

  function syncPaletteButtons() {
    document.querySelectorAll("[data-background-color]").forEach((button) => {
      const selected = button.dataset.backgroundColor.toLowerCase() === state.background.toLowerCase();
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function syncProductSelect() {
    const firstImage = state.elements.find((element) => element.type === "image");
    const hasOption = firstImage && [...elements.productSelect.options]
      .some((option) => option.value === firstImage.src);
    elements.productSelect.value = hasOption ? firstImage.src : "";
  }

  function syncDesignControls() {
    elements.background.value = state.background;
    elements.accent.value = state.accent;
    elements.textColor.value = state.textColor;
    elements.decorations.checked = state.decorations;
    elements.customDimensions.hidden = state.ratio !== "custom";
    elements.customWidth.value = String(state.width);
    elements.customHeight.value = String(state.height);
    document.querySelectorAll("[data-canvas-ratio]").forEach((button) => {
      const selected = button.dataset.canvasRatio === state.ratio;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    syncPaletteButtons();
    syncProductSelect();
  }

  function syncSelectionPanel() {
    const selected = getSelectedElement();
    const isText = selected && selected.type === "text";
    const isImage = selected && selected.type === "image";
    elements.selectedName.textContent = selected
      ? selected.type === "image"
        ? localize("imageElement")
        : localize(selected.field ? fieldDefinitions.find((field) => field.key === selected.field).label : "customText")
      : localize("emptySelection");
    elements.selectedText.disabled = !isText || Boolean(selected.field);
    elements.selectedText.value = isText && !selected.field ? selected.text : "";
    elements.fontSize.disabled = !isText;
    elements.elementColor.disabled = !isText;
    elements.fontFamily.disabled = !isText;
    elements.alignment.disabled = !isText;
    elements.fontSize.value = isText ? String(selected.fontSize) : "72";
    elements.fontSizeValue.textContent = `${elements.fontSize.value} px`;
    elements.elementColor.value = isText ? selected.color || state.textColor : state.textColor;
    elements.fontFamily.value = isText ? selected.fontFamily || "khmer" : "khmer";
    elements.alignment.value = isText ? selected.align || "center" : "center";
    elements.x.value = selected ? String(Math.round(selected.x)) : "0";
    elements.y.value = selected ? String(Math.round(selected.y)) : "0";
    elements.width.value = selected ? String(Math.round(selected.width)) : "0";
    elements.height.value = selected ? String(Math.round(selected.height)) : "0";
    [elements.x, elements.y, elements.width, elements.height].forEach((input) => {
      input.disabled = !selected;
    });
    elements.duplicate.disabled = !selected;
    elements.delete.disabled = !selected;
    elements.removeImage.disabled = !isImage;
    elements.uploadButton.textContent = isImage ? localize("uploadImage") : localize("uploadImage");
  }

  function syncEditorLanguage() {
    const localeMessages = messages[language];
    document.querySelectorAll("[data-editor-i18n]").forEach((node) => {
      const key = node.dataset.editorI18n;
      if (!localeMessages[key]) throw new Error(`Baby Artwork Studio translation missing: ${key}`);
      node.textContent = localeMessages[key];
    });
    document.querySelectorAll("[data-editor-i18n-aria]").forEach((node) => {
      const key = node.dataset.editorI18nAria;
      if (!localeMessages[key]) throw new Error(`Baby Artwork Studio aria translation missing: ${key}`);
      node.setAttribute("aria-label", localeMessages[key]);
    });
    fieldInputs.forEach((input, key) => {
      input.placeholder = localeMessages[`${key}Placeholder`] || "";
    });
    if (statusKey) setStatus(statusKey);
    syncSelectionPanel();
    syncFullscreenControl();
    syncExportControls();
  }

  function syncHistoryButtons() {
    elements.undo.disabled = undoStack.length === 0;
    elements.redo.disabled = redoStack.length === 0;
  }

  function renderEditor() {
    fieldInputs.forEach((input, field) => {
      input.value = state.fields[field] || "";
    });
    renderCanvas();
    syncDesignControls();
    syncSelectionPanel();
    elements.currentTemplate.textContent = localized(getTemplate(state.templateId).name);
    syncHistoryButtons();
    updateZoom();
    syncExportControls();
  }

  function updateZoom() {
    elements.canvasZoom.style.transform = `scale(${zoom / 100})`;
    elements.zoomValue.textContent = `${zoom}%`;
    const zoomIndex = zoomLevels.indexOf(zoom);
    elements.zoomOut.disabled = zoomIndex <= 0;
    elements.zoomIn.disabled = zoomIndex >= zoomLevels.length - 1;
  }

  function applyTemplate(template) {
    finishTransaction();
    beginTransaction();
    state = createDefaultState(template, language);
    selectedTemplateId = template.id;
    selectedElementId = "headline";
    markTransactionChanged();
    finishTransaction();
    renderTemplates();
    renderEditor();
    setStatus("templateApplied");
  }

  function resetTemplate() {
    const template = getTemplate(state.templateId);
    performEdit(() => {
      state = createDefaultState(template, language);
      selectedElementId = "headline";
    });
    setStatus("templateReset");
  }

  function undo() {
    finishTransaction();
    if (!undoStack.length) return;
    redoStack.push(cloneState(state));
    const previousTemplateId = state.templateId;
    state = undoStack.pop();
    if (selectedElementId && !getElement(selectedElementId)) selectedElementId = null;
    if (previousTemplateId !== state.templateId) {
      selectedTemplateId = state.templateId;
      renderTemplates();
    }
    renderEditor();
  }

  function redo() {
    finishTransaction();
    if (!redoStack.length) return;
    undoStack.push(cloneState(state));
    const previousTemplateId = state.templateId;
    state = redoStack.pop();
    if (selectedElementId && !getElement(selectedElementId)) selectedElementId = null;
    if (previousTemplateId !== state.templateId) {
      selectedTemplateId = state.templateId;
      renderTemplates();
    }
    renderEditor();
  }

  function setZoom(direction) {
    const currentIndex = zoomLevels.indexOf(zoom);
    zoom = zoomLevels[Math.max(0, Math.min(zoomLevels.length - 1, currentIndex + direction))];
    updateZoom();
  }

  function updateField(field, value) {
    const input = fieldInputs.get(field);
    if (!input) throw new Error(`Artwork text field is not registered: ${field}`);
    if (field === "discountPercent" && value !== "" && (!Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100)) return;
    state.fields[field] = value;
    if (!state.editedFields.includes(field)) state.editedFields.push(field);
    markTransactionChanged();
    renderCanvas();
  }

  function updateSelectedProperty(property, value) {
    const selected = getSelectedElement();
    if (!selected) return;
    const numericProperties = new Set(["x", "y", "width", "height", "fontSize"]);
    const nextValue = numericProperties.has(property) ? Number(value) : value;
    if (numericProperties.has(property) && !Number.isFinite(nextValue)) return;
    if (property === "x") selected.x = Math.min(100 - selected.width, Math.max(0, nextValue));
    else if (property === "y") selected.y = Math.min(100 - selected.height, Math.max(0, nextValue));
    else if (property === "width") {
      if (selected.type === "image" && selected.aspectRatio) {
        const rect = elements.poster.getBoundingClientRect();
        if (rect.height && rect.width) {
          const heightPerWidth = rect.width / (selected.aspectRatio * rect.height);
          const maxWidth = Math.max(0, Math.min(100 - selected.x, (100 - selected.y) / heightPerWidth));
          selected.width = Math.min(maxWidth, Math.max(Math.min(3, maxWidth), nextValue));
          selected.height = selected.width * heightPerWidth;
        } else {
          selected.width = Math.min(100 - selected.x, Math.max(3, nextValue));
        }
      } else {
        selected.width = Math.min(100 - selected.x, Math.max(3, nextValue));
      }
    } else if (property === "height") {
      if (selected.type === "image" && selected.aspectRatio) {
        const rect = elements.poster.getBoundingClientRect();
        if (rect.height && rect.width) {
          const widthPerHeight = selected.aspectRatio * rect.height / rect.width;
          const maxHeight = Math.max(0, Math.min(100 - selected.y, (100 - selected.x) / widthPerHeight));
          selected.height = Math.min(maxHeight, Math.max(Math.min(2, maxHeight), nextValue));
          selected.width = selected.height * widthPerHeight;
        } else {
          selected.height = Math.min(100 - selected.y, Math.max(2, nextValue));
        }
      } else {
        selected.height = Math.min(100 - selected.y, Math.max(2, nextValue));
      }
    }
    else if (property === "fontSize") selected.fontSize = Math.min(120, Math.max(14, nextValue));
    else if (property === "color") selected.color = value;
    else if (property === "fontFamily") selected.fontFamily = value;
    else if (property === "align") selected.align = value;
    else throw new Error(`Unknown selected-element property: ${property}`);

    markTransactionChanged();
    renderCanvas();
    if (property === "fontSize") elements.fontSizeValue.textContent = `${selected.fontSize} px`;
    if (["x", "y", "width", "height"].includes(property)) {
      elements.x.value = String(Math.round(selected.x));
      elements.y.value = String(Math.round(selected.y));
      elements.width.value = String(Math.round(selected.width));
      elements.height.value = String(Math.round(selected.height));
    }
  }

  function duplicateElement() {
    const selected = getSelectedElement();
    if (!selected) {
      setStatus("noSelectedElement");
      return;
    }
    performEdit(() => {
      const duplicate = {
        ...selected,
        id: window.crypto && typeof window.crypto.randomUUID === "function"
          ? window.crypto.randomUUID()
          : `studio-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: selected.type === "image" ? "productImage" : "customText",
        field: null,
        text: selected.type === "text" ? getTextValue(selected) : undefined,
        x: Math.min(100 - selected.width, selected.x + 3),
        y: Math.min(100 - selected.height, selected.y + 3)
      };
      state.elements.push(duplicate);
      selectedElementId = duplicate.id;
    });
  }

  function deleteSelectedElement(removeImage = false) {
    const selected = getSelectedElement();
    if (!selected) {
      setStatus("noSelectedElement");
      return;
    }
    if (removeImage && selected.type !== "image") return;
    performEdit(() => {
      if (selected.field) selected.visible = false;
      else state.elements = state.elements.filter((element) => element.id !== selected.id);
      selectedElementId = null;
    });
    if (removeImage) setStatus("imageRemoved");
  }

  function addOrReplaceImage(source, fileName, aspectRatio) {
    const selected = getSelectedElement();
    const target = selected && selected.type === "image"
      ? selected
      : state.elements.find((element) => element.type === "image");
    performEdit(() => {
      if (target) {
        target.src = source;
        target.alt = fileName;
        target.name = "productImage";
        target.aspectRatio = aspectRatio;
        target.visible = true;
        selectedElementId = target.id;
      } else {
        const id = `product-image-${Date.now()}`;
        state.elements.push({
          id,
          type: "image",
          name: "productImage",
          src: source,
          alt: fileName,
          aspectRatio,
          x: productImageLayout.x,
          y: productImageLayout.y,
          width: productImageLayout.width,
          height: productImageLayout.height,
          visible: true
        });
        selectedElementId = id;
      }
    });
    setStatus("imageUploaded");
  }

  function handleImageUpload() {
    const file = elements.upload.files && elements.upload.files[0];
    elements.upload.value = "";
    if (!file) return;
    if (!acceptedImageTypes.has(file.type.toLowerCase())) {
      setStatus("imageTypeError");
      return;
    }
    if (file.size > maxImageBytes) {
      setStatus("imageSizeError");
      return;
    }

    const reader = new FileReader();
    reader.addEventListener("error", () => setStatus("imageReadError"), { once: true });
    reader.addEventListener("load", () => {
      if (typeof reader.result !== "string") {
        setStatus("imageReadError");
        return;
      }
      const probe = new Image();
      probe.addEventListener("error", () => setStatus("imageDecodeError"), { once: true });
      probe.addEventListener("load", () => {
        addOrReplaceImage(reader.result, file.name, probe.naturalWidth / probe.naturalHeight);
      }, { once: true });
      probe.src = reader.result;
    }, { once: true });
    reader.readAsDataURL(file);
  }

  function showPreview() {
    elements.previewMount.replaceChildren();
    const preview = elements.poster.cloneNode(true);
    preview.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
    preview.removeAttribute("id");
    preview.querySelectorAll(".is-selected").forEach((node) => node.classList.remove("is-selected"));
    preview.querySelectorAll("[data-element-id]").forEach((node) => {
      node.tabIndex = -1;
      node.setAttribute("aria-pressed", "false");
      node.removeAttribute("id");
    });
    preview.querySelectorAll(".baby-studio-canvas-resize-handle").forEach((node) => node.remove());
    elements.previewMount.append(preview);
    elements.previewDialog.showModal();
    fitPreviewToDialog();
  }

  function syncFullscreenControl() {
    const isFullscreen = elements.previewDialog.classList.contains("is-fullscreen");
    elements.fullscreenPreview.textContent = localize(isFullscreen ? "exitFullScreenPreview" : "fullScreenPreview");
    elements.fullscreenPreview.setAttribute("aria-pressed", String(isFullscreen));
  }

  function fitPreviewToDialog() {
    if (!elements.previewDialog.open || !elements.previewDialog.classList.contains("is-fullscreen")) return;
    const preview = elements.previewMount.querySelector(".baby-studio-poster");
    if (!preview) return;
    const availableWidth = Math.max(1, elements.previewMount.clientWidth - 32);
    const availableHeight = Math.max(1, elements.previewMount.clientHeight - 32);
    const fittedWidth = Math.min(availableWidth, availableHeight * state.width / state.height);
    preview.style.width = `${fittedWidth}px`;
  }

  const previewResizeObserver = new ResizeObserver(() => requestAnimationFrame(fitPreviewToDialog));
  previewResizeObserver.observe(elements.previewMount);

  function toggleFullscreenPreview() {
    elements.previewDialog.classList.toggle("is-fullscreen");
    syncFullscreenControl();
    requestAnimationFrame(fitPreviewToDialog);
  }

  function syncExportControls() {
    elements.exportCanvasSize.textContent = `${state.width} × ${state.height} px`;
    elements.exportQualityValue.textContent = `${elements.exportQuality.value}%`;
    const format = elements.exportFormat.value;
    elements.exportQualityGroup.hidden = format !== "jpg";
    elements.exportQuality.disabled = format !== "jpg" || isExporting;
    elements.exportTransparentGroup.hidden = format !== "png";
    elements.exportTransparent.disabled = format !== "png" || isExporting;
    elements.exportFilename.disabled = isExporting;
    elements.exportFormat.disabled = isExporting;
    elements.startExport.disabled = isExporting;
    elements.closeExport.disabled = isExporting;
    elements.cancelExport.disabled = isExporting;
  }

  function setExportProgress(key, value) {
    elements.exportProgress.hidden = false;
    elements.exportProgressText.textContent = localize(key);
    elements.exportProgressBar.value = value;
  }

  function showExportError(messageKey) {
    elements.exportProgress.hidden = true;
    elements.exportError.textContent = localize(messageKey);
    elements.exportError.hidden = false;
  }

  function openExportSettings() {
    elements.exportError.hidden = true;
    elements.exportProgress.hidden = true;
    elements.exportProgressBar.value = 0;
    syncExportControls();
    elements.exportDialog.showModal();
  }

  function normalizedExportFilename() {
    return elements.exportFilename.value
      .trim()
      .replace(/\.(png|jpe?g|pdf)$/i, "")
      .replace(/[<>:"\/\\|?*\u0000-\u001f]/g, "-")
      .replace(/[. ]+$/g, "")
      .slice(0, 100)
      .trim();
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  async function startArtworkExport() {
    if (isExporting) return;
    const basename = normalizedExportFilename();
    if (!basename) {
      showExportError("exportInvalidFilename");
      return;
    }

    const format = elements.exportFormat.value;
    const extension = format === "jpg" ? "jpg" : format;
    isExporting = true;
    elements.exportError.hidden = true;
    setExportProgress("exportPreparing", 4);
    syncExportControls();
    try {
      if (!window.BabyArtworkExporter) {
        const error = new Error("renderer");
        error.name = "BabyArtworkExportError";
        throw error;
      }
      const blob = await window.BabyArtworkExporter.exportArtwork({
        poster: elements.poster,
        width: state.width,
        height: state.height,
        format,
        quality: Number(elements.exportQuality.value) / 100,
        transparent: format === "png" && elements.exportTransparent.checked,
        onProgress: setExportProgress
      });
      setExportProgress("exportStartingDownload", 94);
      downloadBlob(blob, `${basename}.${extension}`);
      setExportProgress("exportComplete", 100);
    } catch (error) {
      console.error("Baby Artwork export failed:", error);
      const exportErrorKeys = {
        renderer: "exportRendererError",
        font: "exportFontError",
        image: "exportImageError",
        canvas: "exportCanvasError",
        render: "exportRendererError",
        format: "exportGenericError"
      };
      const messageKey = error && error.name === "BabyArtworkExportError"
        ? exportErrorKeys[error.message] || "exportGenericError"
        : "exportGenericError";
      showExportError(messageKey);
    } finally {
      isExporting = false;
      syncExportControls();
    }
  }

  function updateUneditedFieldsForLanguage() {
    const defaults = getTemplateFieldDefaults(getTemplate(state.templateId), language);
    Object.entries(defaults).forEach(([field, value]) => {
      if (!state.editedFields.includes(field)) state.fields[field] = value;
    });
    renderEditor();
  }

  renderFieldControls();
  state = createDefaultState(getTemplate(selectedTemplateId), language);
  renderEditor();
  syncEditorLanguage();
  renderTemplates();

  document.querySelectorAll("[data-template-category]").forEach((button) => {
    button.addEventListener("click", () => {
      categoryFilter = button.dataset.templateCategory;
      document.querySelectorAll("[data-template-category]").forEach((candidate) => {
        const selected = candidate === button;
        candidate.classList.toggle("is-selected", selected);
        candidate.setAttribute("aria-pressed", String(selected));
      });
      renderTemplates();
    });
  });

  elements.search.addEventListener("input", renderTemplates);
  elements.list.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-template-id]");
    if (!button || !elements.list.contains(button)) return;
    selectedTemplateId = button.dataset.templateId;
    renderTemplates();
    setStatus("templateSelected");
  });
  elements.useTemplate.addEventListener("click", () => applyTemplate(getTemplate(selectedTemplateId)));
  elements.undo.addEventListener("click", undo);
  elements.redo.addEventListener("click", redo);
  elements.reset.addEventListener("click", resetTemplate);
  elements.preview.addEventListener("click", showPreview);
  elements.download.addEventListener("click", openExportSettings);
  elements.closePreview.addEventListener("click", () => elements.previewDialog.close());
  elements.fullscreenPreview.addEventListener("click", toggleFullscreenPreview);
  elements.previewDialog.addEventListener("close", () => {
    elements.previewDialog.classList.remove("is-fullscreen");
    syncFullscreenControl();
  });
  elements.closeExport.addEventListener("click", () => elements.exportDialog.close());
  elements.cancelExport.addEventListener("click", () => elements.exportDialog.close());
  elements.exportDialog.addEventListener("cancel", (event) => {
    if (isExporting) event.preventDefault();
  });
  elements.exportDialog.addEventListener("close", () => {
    elements.exportError.hidden = true;
    elements.exportProgress.hidden = true;
  });
  elements.exportFormat.addEventListener("change", syncExportControls);
  elements.exportQuality.addEventListener("input", syncExportControls);
  elements.exportForm.addEventListener("submit", (event) => {
    event.preventDefault();
    startArtworkExport();
  });
  window.addEventListener("resize", () => requestAnimationFrame(fitPreviewToDialog));
  elements.zoomOut.addEventListener("click", () => setZoom(-1));
  elements.zoomIn.addEventListener("click", () => setZoom(1));

  elements.root.addEventListener("keydown", (event) => {
    if (event.target.closest("input, textarea, select, button")) return;
    if (event.key === "Delete" || event.key === "Backspace") {
      if (!getSelectedElement()) return;
      deleteSelectedElement();
      event.preventDefault();
    } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "d") {
      duplicateElement();
      event.preventDefault();
    }
  });

  elements.background.addEventListener("focus", beginTransaction);
  elements.background.addEventListener("blur", finishTransaction);
  elements.background.addEventListener("input", () => {
    state.background = elements.background.value;
    markTransactionChanged();
    renderCanvas();
    syncPaletteButtons();
  });
  elements.accent.addEventListener("focus", beginTransaction);
  elements.accent.addEventListener("blur", finishTransaction);
  elements.accent.addEventListener("input", () => {
    state.accent = elements.accent.value;
    markTransactionChanged();
    renderCanvas();
  });
  elements.textColor.addEventListener("focus", beginTransaction);
  elements.textColor.addEventListener("blur", finishTransaction);
  elements.textColor.addEventListener("input", () => {
    state.textColor = elements.textColor.value;
    markTransactionChanged();
    renderCanvas();
    syncSelectionPanel();
  });

  document.querySelectorAll("[data-background-color]").forEach((button) => {
    button.addEventListener("click", () => performEdit(() => {
      state.background = button.dataset.backgroundColor;
    }));
  });

  document.querySelectorAll("[data-canvas-ratio]").forEach((button) => {
    button.addEventListener("click", () => {
      const ratio = button.dataset.canvasRatio;
      if (ratio !== "custom" && !ratios[ratio]) throw new Error(`Unknown artwork canvas size: ${ratio}`);
      performEdit(() => {
        state.ratio = ratio;
        if (ratio !== "custom") {
          state.width = ratios[ratio].width;
          state.height = ratios[ratio].height;
        }
      });
    });
  });

  elements.customWidth.addEventListener("input", () => elements.customWidth.setCustomValidity(""));
  elements.customHeight.addEventListener("input", () => elements.customHeight.setCustomValidity(""));
  elements.applyCustomDimensions.addEventListener("click", () => {
    const width = Number(elements.customWidth.value);
    const height = Number(elements.customHeight.value);
    const widthValid = Number.isInteger(width) && width >= 100 && width <= 4096;
    const heightValid = Number.isInteger(height) && height >= 100 && height <= 4096;
    const validationMessage = localize("invalidCanvasDimensions");
    elements.customWidth.setCustomValidity(widthValid ? "" : validationMessage);
    elements.customHeight.setCustomValidity(heightValid ? "" : validationMessage);
    if (!widthValid || !heightValid) {
      (widthValid ? elements.customHeight : elements.customWidth).reportValidity();
      setStatus("invalidCanvasDimensions");
      return;
    }
    performEdit(() => {
      state.ratio = "custom";
      state.width = width;
      state.height = height;
    });
    setStatus("customCanvasApplied");
  });
  elements.decorations.addEventListener("change", () => performEdit(() => {
    state.decorations = elements.decorations.checked;
  }));
  elements.productSelect.addEventListener("change", () => {
    const source = elements.productSelect.value;
    if (!source) return;
    const selected = getSelectedElement();
    const target = selected && selected.type === "image"
      ? selected
      : state.elements.find((element) => element.type === "image");
    performEdit(() => {
      if (target) {
        target.src = source;
        target.alt = "";
        target.name = "productImage";
        delete target.aspectRatio;
        target.visible = true;
      } else {
        const id = `product-image-${Date.now()}`;
        state.elements.push({
          id,
          type: "image",
          name: "productImage",
          src: source,
          alt: "",
          x: productImageLayout.x,
          y: productImageLayout.y,
          width: productImageLayout.width,
          height: productImageLayout.height,
          visible: true
        });
        selectedElementId = id;
      }
    });
  });

  elements.uploadButton.addEventListener("click", () => elements.upload.click());
  elements.upload.addEventListener("change", handleImageUpload);
  elements.duplicate.addEventListener("click", duplicateElement);
  elements.delete.addEventListener("click", () => deleteSelectedElement());
  elements.removeImage.addEventListener("click", () => deleteSelectedElement(true));

  elements.selectedText.addEventListener("focus", beginTransaction);
  elements.selectedText.addEventListener("blur", finishTransaction);
  elements.selectedText.addEventListener("input", () => {
    const selected = getSelectedElement();
    if (!selected || selected.type !== "text" || selected.field) return;
    selected.text = elements.selectedText.value;
    markTransactionChanged();
    renderCanvas();
  });

  const selectedPropertyControls = [
    [elements.fontSize, "fontSize"],
    [elements.elementColor, "color"],
    [elements.fontFamily, "fontFamily"],
    [elements.alignment, "align"],
    [elements.x, "x"],
    [elements.y, "y"],
    [elements.width, "width"],
    [elements.height, "height"]
  ];
  selectedPropertyControls.forEach(([input, property]) => {
    input.addEventListener("focus", beginTransaction);
    input.addEventListener("blur", finishTransaction);
    input.addEventListener("input", () => updateSelectedProperty(property, input.value));
  });

  window.addEventListener("baby-artwork-language-change", (event) => {
    const nextLanguage = event.detail && event.detail.language;
    if (!languageOrder.includes(nextLanguage)) {
      throw new Error(`Unsupported Baby Artwork Studio language: ${nextLanguage}`);
    }
    language = nextLanguage;
    renderTemplates();
    updateUneditedFieldsForLanguage();
    syncEditorLanguage();
  });
})();
