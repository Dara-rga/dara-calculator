(() => {
  const library = window.BabyArtworkStudioLibrary;
  const Canvas = window.BabyArtworkCanvas;
  if (!library || !Array.isArray(library.templates) || library.templates.length === 0) {
    throw new Error("Baby Artwork Studio template library is missing or empty.");
  }

  function getCanvasElementName(element) {
    if (element.type === "image") return localize("imageElement");
    if (element.type === "shape") {
      const shapeLabels = { rect: "shapeRectangle", ellipse: "shapeEllipse", line: "shapeLine" };
      return localize(shapeLabels[element.shapeKind]);
    }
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
    layout: getDomElement("babyStudioLayout"),
    editorSidebar: getDomElement("babyStudioEditorSidebar"),
    propertiesPanel: getDomElement("babyStudioPropertiesPanel"),
    tabButtons: document.querySelectorAll("[data-studio-tab]"),
    tabPanels: document.querySelectorAll("[data-studio-panel]"),
    list: getDomElement("babyStudioTemplateList"),
    newArtwork: getDomElement("babyStudioNewArtwork"),
    layerList: getDomElement("babyStudioLayerList"),
    layerStatus: getDomElement("babyStudioLayerStatus"),
    groupSelected: getDomElement("babyStudioGroupSelected"),
    ungroupSelected: getDomElement("babyStudioUngroupSelected"),
    count: getDomElement("babyStudioTemplateCount"),
    search: getDomElement("babyStudioTemplateSearch"),
    emptyState: getDomElement("babyStudioEmptyState"),
    useTemplate: getDomElement("babyStudioUseTemplate"),
    status: getDomElement("babyStudioTemplateStatus"),
    currentTemplate: getDomElement("babyStudioCurrentTemplate"),
    textFields: getDomElement("babyStudioTextFields"),
    addText: getDomElement("babyStudioAddText"),
    poster: getDomElement("babyStudioPoster"),
    canvasLayer: getDomElement("babyStudioCanvasElements"),
    canvasZoom: getDomElement("babyStudioCanvasZoom"),
    canvasArea: getDomElement("babyStudioCanvasArea"),
    canvasSize: document.querySelector(".baby-studio-canvas-size"),
    undo: getDomElement("babyStudioUndo"),
    redo: getDomElement("babyStudioRedo"),
    reset: getDomElement("babyStudioResetTemplate"),
    preview: getDomElement("babyStudioAppsPreview"),
    download: getDomElement("babyStudioAppsDownload"),
    previewDialog: getDomElement("babyStudioPreviewDialog"),
    previewMount: getDomElement("babyStudioPreviewMount"),
    closePreview: getDomElement("babyStudioClosePreview"),
    fullscreenPreview: getDomElement("babyStudioFullscreenPreview"),
    toggleFullscreen: getDomElement("babyStudioToggleFullscreen"),
    customDimensions: getDomElement("babyStudioCustomDimensions"),
    customWidth: getDomElement("babyStudioCustomWidth"),
    customHeight: getDomElement("babyStudioCustomHeight"),
    applyCustomDimensions: getDomElement("babyStudioApplyCustomDimensions"),
    zoomOut: getDomElement("babyStudioZoomOut"),
    zoomIn: getDomElement("babyStudioZoomIn"),
    zoomValue: getDomElement("babyStudioZoomValue"),
    toggleTemplatesPanel: getDomElement("babyStudioToggleTemplatesPanel"),
    togglePropertiesPanel: getDomElement("babyStudioTogglePropertiesPanel"),
    background: getDomElement("babyStudioBackgroundColor"),
    accent: getDomElement("babyStudioAccentColor"),
    textColor: getDomElement("babyStudioTextColor"),
    decorations: getDomElement("babyStudioDecorationsToggle"),
    showGrid: getDomElement("babyStudioShowGrid"),
    snapToGrid: getDomElement("babyStudioSnapToGrid"),
    productSelect: getDomElement("babyStudioProductSelect"),
    upload: getDomElement("babyStudioImageUpload"),
    uploadButton: getDomElement("babyStudioUploadButton"),
    duplicate: getDomElement("babyStudioDuplicateElement"),
    delete: getDomElement("babyStudioDeleteElement"),
    removeImage: getDomElement("babyStudioRemoveImage"),
    saveProject: getDomElement("babyStudioSaveProject"),
    openProject: getDomElement("babyStudioOpenProject"),
    projectFile: getDomElement("babyStudioProjectFile"),
    selectedName: getDomElement("babyStudioSelectedElementName"),
    selectedText: getDomElement("babyStudioSelectedText"),
    textToolbar: getDomElement("babyStudioTextToolbar"),
    fontSize: getDomElement("babyStudioElementFontSize"),
    fontSizeValue: getDomElement("babyStudioElementFontSizeValue"),
    fontSizeDecrease: getDomElement("babyStudioFontSizeDecrease"),
    fontSizeIncrease: getDomElement("babyStudioFontSizeIncrease"),
    elementColor: getDomElement("babyStudioElementColor"),
    fontFamily: getDomElement("babyStudioFontFamily"),
    fontBold: getDomElement("babyStudioFontBold"),
    fontItalic: getDomElement("babyStudioFontItalic"),
    fontUnderline: getDomElement("babyStudioFontUnderline"),
    alignment: getDomElement("babyStudioTextAlignment"),
    textEffect: getDomElement("babyStudioTextEffect"),
    shapeStyleControls: getDomElement("babyStudioShapeStyleControls"),
    shapeFill: getDomElement("babyStudioShapeFill"),
    shapeStroke: getDomElement("babyStudioShapeStroke"),
    shapeStrokeWidth: getDomElement("babyStudioShapeStrokeWidth"),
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
      toggleTemplatesPanel: "បង្ហាញ ឬលាក់ផ្ទាំង Template",
      togglePropertiesPanel: "បង្ហាញ ឬលាក់ផ្ទាំងការកំណត់រចនា",
      canvasZoom: "ពង្រីកផ្ទាំង",
      zoomOut: "បង្រួម",
      zoomIn: "ពង្រីក",
      selectedText: "អត្ថបទរបស់ Element ដែលបានជ្រើស",
      fontSize: "ទំហំអក្សរ",
      selectedTextColor: "ពណ៌អក្សររបស់ Element",
      fontFamily: "ប្រភេទពុម្ពអក្សរ",
      fontGroupCommon: "ពុម្ពអក្សរទូទៅ",
      fontGroupKhmer: "ពុម្ពអក្សរខ្មែរ",
      fontKhmer: "Noto Sans Khmer",
      fontEnglish: "Georgia",
      fontSans: "Arial",
      fontRounded: "Trebuchet MS",
      fontDisplay: "Impact",
      fontHandwritten: "Comic Sans MS",
      fontMonospace: "Consolas",
      decreaseFontSize: "បន្ថយទំហំអក្សរ",
      increaseFontSize: "បង្កើនទំហំអក្សរ",
      textToolbar: "ឧបករណ៍កែរចនាប័ទ្មអក្សរ",
      newArtwork: "បង្កើត Artwork ផ្ទាល់ខ្លួន",
      addText: "បន្ថែមអត្ថបទ",
      newText: "អត្ថបទថ្មី",
      textAdded: "បានបន្ថែមអត្ថបទទៅលើផ្ទាំង។",
      blankArtworkCreated: "បានបង្កើតផ្ទាំងទទេ។ បន្ថែមអត្ថបទ ឬរូបភាពដើម្បីចាប់ផ្ដើម។",
      textStyle: "រចនាប័ទ្មអក្សរ",
      boldText: "អក្សរដិត",
      italicText: "អក្សរទ្រេត",
      underlineText: "គូសបន្ទាត់ក្រោម",
      textEffect: "បែបផែនអក្សរ",
      effectNone: "គ្មាន",
      effectShadow: "ស្រមោល",
      effectOutline: "គែមអក្សរ",
      effectGlow: "ពន្លឺ",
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
      multiSelectHelp: "សង្កត់ Ctrl/Shift រួចចុចលើ Element ឬ Layer ដើម្បីជ្រើសច្រើន។",
      groupElements: "ដាក់ជាក្រុម",
      ungroupElements: "បំបែកក្រុម",
      selectedElementsCount: "បានជ្រើស {count} Element",
      groupCreated: "បានដាក់ Element ទៅជាក្រុម។",
      groupRemoved: "បានបំបែកក្រុមរួចរាល់។",
      previewTitle: "មើល Artwork ជាមុន",
      closePreview: "បិទការមើលជាមុន",
      fullScreenStudio: "ពេញអេក្រង់",
      exitFullScreenStudio: "ចេញពីពេញអេក្រង់",
      fullScreenError: "មិនអាចប្ដូរទម្រង់ពេញអេក្រង់បានទេ។ សូមសាកម្ដងទៀត។",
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
      customText: "អត្ថបទផ្ទាល់ខ្លួន",
      imageElement: "រូបផលិតផល",
      layersText: "អត្ថបទ",
      layersImages: "រូបភាព",
      layersShapes: "រាង",
      addShapeGroup: "បន្ថែមរាងវ៉ិចទ័រ",
      alignCanvasGroup: "តម្រឹមទៅផ្ទាំង",
      shapeRectangle: "ចតុកោណ",
      shapeEllipse: "ពងក្រពើ",
      shapeLine: "បន្ទាត់",
      addRectangle: "បន្ថែមចតុកោណ",
      addEllipse: "បន្ថែមពងក្រពើ",
      addLine: "បន្ថែមបន្ទាត់",
      shapeFill: "ពណ៌ផ្ទៃរាង",
      shapeStroke: "ពណ៌គែម",
      shapeStrokeWidth: "កម្រាស់គែម (px)",
      alignCanvasLeft: "តម្រឹមឆ្វេង",
      alignCanvasCenterX: "កណ្ដាលផ្ដេក",
      alignCanvasRight: "តម្រឹមស្ដាំ",
      alignCanvasTop: "តម្រឹមលើ",
      alignCanvasCenterY: "កណ្ដាលបញ្ឈរ",
      alignCanvasBottom: "តម្រឹមក្រោម",
      showGrid: "បង្ហាញក្រឡាចត្រង្គ",
      snapToGrid: "តម្រឹមតាមក្រឡាចត្រង្គពេលអូស",
      layersShow: "បង្ហាញ",
      layersHide: "លាក់",
      layersLock: "ចាក់សោ",
      layersUnlock: "ដោះសោ",
      layersRaise: "នាំមកមុខ",
      layersLower: "ផ្ញើទៅក្រោយ",
      shapeAdded: "បានបន្ថែមរាងទៅលើផ្ទាំង។",
      elementLocked: "សូមដោះសោ Element មុនពេលកែវា។",
      saveProject: "រក្សាទុក Project",
      openProject: "បើក Project",
      projectHelp: "រក្សាទុក Project ដែលអាចកែបានជា JSON ឬនាំចេញជា PNG, JPG, PDF និង SVG។",
      projectSaved: "បានរក្សាទុក Project រួចរាល់។",
      projectLoaded: "បានបើក Project រួចរាល់។",
      projectInvalid: "ឯកសារ Project មិនត្រឹមត្រូវ ឬមិនគាំទ្រទេ។",
      projectTooLarge: "ឯកសារ Project ធំពេក (កំណត់ 50 MB)។",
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
      toggleTemplatesPanel: "Toggle templates panel",
      togglePropertiesPanel: "Toggle design settings panel",
      canvasZoom: "Canvas zoom",
      zoomOut: "Zoom out",
      zoomIn: "Zoom in",
      selectedText: "Selected element text",
      fontSize: "Selected font size",
      selectedTextColor: "Selected text color",
      fontFamily: "Font family",
      fontGroupCommon: "Common fonts",
      fontGroupKhmer: "Khmer fonts",
      fontKhmer: "Noto Sans Khmer",
      fontEnglish: "Georgia",
      fontSans: "Arial",
      fontRounded: "Trebuchet MS",
      fontDisplay: "Impact",
      fontHandwritten: "Comic Sans MS",
      fontMonospace: "Consolas",
      decreaseFontSize: "Decrease font size",
      increaseFontSize: "Increase font size",
      textToolbar: "Text formatting toolbar",
      newArtwork: "Create your own artwork",
      addText: "Add text",
      newText: "Your text",
      textAdded: "Text added to the canvas.",
      blankArtworkCreated: "Blank artwork created. Add text or images to get started.",
      textStyle: "Text style",
      boldText: "Bold",
      italicText: "Italic",
      underlineText: "Underline",
      textEffect: "Text effect",
      effectNone: "None",
      effectShadow: "Shadow",
      effectOutline: "Outline",
      effectGlow: "Glow",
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
      multiSelectHelp: "Hold Ctrl/Shift and click elements or layers to select multiple.",
      groupElements: "Group selected",
      ungroupElements: "Ungroup selected",
      selectedElementsCount: "{count} elements selected",
      groupCreated: "Elements grouped.",
      groupRemoved: "Group removed.",
      previewTitle: "Artwork preview",
      closePreview: "Close preview",
      fullScreenStudio: "Full screen studio",
      exitFullScreenStudio: "Exit full screen",
      fullScreenError: "Could not change full screen mode. Please try again.",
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
      customText: "Custom text",
      imageElement: "Product image",
      layersText: "Text",
      layersImages: "Images",
      layersShapes: "Shapes",
      addShapeGroup: "Add vector shapes",
      alignCanvasGroup: "Align to canvas",
      shapeRectangle: "Rectangle",
      shapeEllipse: "Ellipse",
      shapeLine: "Line",
      addRectangle: "Add rectangle",
      addEllipse: "Add ellipse",
      addLine: "Add line",
      shapeFill: "Shape fill",
      shapeStroke: "Shape stroke",
      shapeStrokeWidth: "Stroke width (px)",
      alignCanvasLeft: "Align left",
      alignCanvasCenterX: "Center horizontally",
      alignCanvasRight: "Align right",
      alignCanvasTop: "Align top",
      alignCanvasCenterY: "Center vertically",
      alignCanvasBottom: "Align bottom",
      showGrid: "Show alignment grid",
      snapToGrid: "Snap to grid while moving",
      layersShow: "Show",
      layersHide: "Hide",
      layersLock: "Lock",
      layersUnlock: "Unlock",
      layersRaise: "Bring forward",
      layersLower: "Send backward",
      shapeAdded: "Shape added to the canvas.",
      elementLocked: "Unlock this element before editing it.",
      saveProject: "Save project",
      openProject: "Open project",
      projectHelp: "Save editable projects as JSON; export finished artwork as PNG, JPG, PDF, or SVG.",
      projectSaved: "Project saved.",
      projectLoaded: "Project opened.",
      projectInvalid: "This project file is invalid or unsupported.",
      projectTooLarge: "Project file is too large (50 MB limit).",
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
      toggleTemplatesPanel: "显示或隐藏模板面板",
      togglePropertiesPanel: "显示或隐藏设计设置面板",
      canvasZoom: "画布缩放",
      zoomOut: "缩小",
      zoomIn: "放大",
      selectedText: "所选元素文字",
      fontSize: "所选文字大小",
      selectedTextColor: "所选文字颜色",
      fontFamily: "字体",
      fontGroupCommon: "常用字体",
      fontGroupKhmer: "高棉字体",
      fontKhmer: "Noto Sans Khmer",
      fontEnglish: "Georgia",
      fontSans: "Arial",
      fontRounded: "Trebuchet MS",
      fontDisplay: "Impact",
      fontHandwritten: "Comic Sans MS",
      fontMonospace: "Consolas",
      decreaseFontSize: "缩小字号",
      increaseFontSize: "增大字号",
      textToolbar: "文字样式工具栏",
      newArtwork: "创建自己的作品",
      addText: "添加文字",
      newText: "输入文字",
      textAdded: "文字已添加到画布。",
      blankArtworkCreated: "空白作品已创建。添加文字或图片开始设计。",
      textStyle: "文字样式",
      boldText: "粗体",
      italicText: "斜体",
      underlineText: "下划线",
      textEffect: "文字效果",
      effectNone: "无",
      effectShadow: "阴影",
      effectOutline: "描边",
      effectGlow: "发光",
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
      multiSelectHelp: "按住 Ctrl/Shift 并单击元素或图层以进行多选。",
      groupElements: "组合所选项",
      ungroupElements: "取消组合",
      selectedElementsCount: "已选择 {count} 个元素",
      groupCreated: "元素已组合。",
      groupRemoved: "已取消组合。",
      previewTitle: "作品预览",
      closePreview: "关闭预览",
      fullScreenStudio: "工作室全屏",
      exitFullScreenStudio: "退出全屏",
      fullScreenError: "无法切换全屏模式，请重试。",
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
      customText: "自定义文字",
      imageElement: "商品图片",
      layersText: "文字",
      layersImages: "图片",
      layersShapes: "形状",
      addShapeGroup: "添加矢量形状",
      alignCanvasGroup: "对齐到画布",
      shapeRectangle: "矩形",
      shapeEllipse: "椭圆",
      shapeLine: "直线",
      addRectangle: "添加矩形",
      addEllipse: "添加椭圆",
      addLine: "添加直线",
      shapeFill: "形状填充",
      shapeStroke: "形状描边",
      shapeStrokeWidth: "描边宽度（像素）",
      alignCanvasLeft: "左对齐",
      alignCanvasCenterX: "水平居中",
      alignCanvasRight: "右对齐",
      alignCanvasTop: "顶端对齐",
      alignCanvasCenterY: "垂直居中",
      alignCanvasBottom: "底端对齐",
      showGrid: "显示对齐网格",
      snapToGrid: "移动时吸附到网格",
      layersShow: "显示",
      layersHide: "隐藏",
      layersLock: "锁定",
      layersUnlock: "解锁",
      layersRaise: "上移",
      layersLower: "下移",
      shapeAdded: "形状已添加到画布。",
      elementLocked: "请先解锁此元素再进行编辑。",
      saveProject: "保存项目",
      openProject: "打开项目",
      projectHelp: "将可编辑项目保存为 JSON，或导出为 PNG、JPG、PDF 和 SVG。",
      projectSaved: "项目已保存。",
      projectLoaded: "项目已打开。",
      projectInvalid: "项目文件无效或不受支持。",
      projectTooLarge: "项目文件过大（限制为 50 MB）。",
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
    A4: { width: 2480, height: 3508 },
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
  const maxProjectBytes = 50 * 1024 * 1024;
  const acceptedImageTypes = new Set(["image/png", "image/jpeg", "image/webp"]);

  let language = document.documentElement.lang;
  if (!languageOrder.includes(language)) language = "en";
  let categoryFilter = "all";
  let selectedTemplateId = library.templates[0].id;
  let selectedElementId = null;
  let selectedElementIds = [];
  const zoomLevels = [50, 75, 100, 125, 150, 175, 200, 225, 250, 275, 300, 325, 350, 375, 400];
  let zoom = 100;
  let canvasPan = null;
  let state = null;
  let transactionSnapshot = null;
  let transactionChanged = false;
  const undoStack = [];
  const redoStack = [];
  const fieldInputs = new Map();
  let statusKey = "";
  let layerStatusKey = "";
  let isExporting = false;

  const canvas = new Canvas({
    poster: elements.poster,
    layer: elements.canvasLayer,
    getElementName: getCanvasElementName,
    onSelect: (id) => {
      selectedElementId = id;
      syncSelectionPanel();
    },
    onSelectionChange: (ids) => {
      selectedElementIds = ids;
    },
    onEditStart: beginTransaction,
    onChange: markTransactionChanged,
    onEditEnd: finishTransaction
  });

  function getTemplate(id) {
    const template = id === library.blankTemplate.id
      ? library.blankTemplate
      : library.templates.find((candidate) => candidate.id === id);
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
      headline: copy.headline || "",
      subtitle: copy.description || "",
      eyebrow: copy.eyebrow || "",
      offer: copy.offer || "",
      footer: copy.footer || "",
      productName: copy.productName || "",
      discountPercent: copy.discountPercent || "",
      originalPrice: copy.originalPrice || "",
      promotionPrice: copy.promotionPrice || "",
      promotionDate: copy.promotionDate || "",
      additionalDescription: copy.additionalDescription || ""
    };
  }

  function createDefaultState(template, locale) {
    const defaults = getTemplateFieldDefaults(template, locale);
    const ratio = template.ratio || "4:5";
    const layouts = template.elementLayouts || fieldLayouts;
    const fields = {
      headline: defaults.headline,
      subtitle: defaults.subtitle,
      productName: defaults.productName,
      discountPercent: defaults.discountPercent,
      originalPrice: defaults.originalPrice,
      promotionPrice: defaults.promotionPrice,
      promotionDate: defaults.promotionDate,
      additionalDescription: defaults.additionalDescription,
      eyebrow: defaults.eyebrow,
      offer: defaults.offer,
      footer: defaults.footer
    };
    const elementsState = layouts.map((layout) => ({
      id: layout.id || layout.field,
      type: "text",
      field: layout.field,
      name: layout.name || layout.field,
      text: "",
      x: layout.x,
      y: layout.y,
      width: layout.width,
      height: layout.height,
      fontSize: layout.fontSize,
      fontWeight: layout.fontWeight,
      fontFamily: layout.fontFamily || "khmer",
      italic: Boolean(layout.italic),
      underline: Boolean(layout.underline),
      textEffect: layout.textEffect || "none",
      align: layout.align,
      color: layout.color || "",
      ...(layout.backgroundColor ? { backgroundColor: layout.backgroundColor } : {}),
      visible: true
    }));
    if (template.image) {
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
    }

    return {
      templateId: template.id,
      layout: template.layout,
      width: ratios[ratio].width,
      height: ratios[ratio].height,
      ratio,
      background: template.palette.background,
      accent: template.palette.accent,
      textColor: template.palette.text,
      decorations: template.decorations !== false,
      showGrid: false,
      snapToGrid: false,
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

  function getSelectedElements() {
    return selectedElementIds.map((id) => getElement(id)).filter(Boolean);
  }

  function setSelectedElements(ids, primaryId = ids[ids.length - 1] || null) {
    selectedElementIds = [...new Set(ids.filter((id) => getElement(id)))];
    selectedElementId = selectedElementIds.includes(primaryId)
      ? primaryId
      : selectedElementIds[selectedElementIds.length - 1] || null;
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

  function setLayerStatus(key) {
    layerStatusKey = key;
    elements.layerStatus.textContent = localize(key);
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

      if (template.image) {
        const image = document.createElement("img");
        image.src = template.image;
        image.alt = "";
        image.loading = "lazy";
        thumbnail.append(image);
      }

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
    elements.useTemplate.disabled = !library.templates.some((template) => template.id === selectedTemplateId);
  }

  function renderLayers() {
    elements.layerList.replaceChildren();
    const list = document.createElement("div");
    list.className = "baby-studio-layer-items";
    list.setAttribute("role", "list");
    [...state.elements].reverse().forEach((element) => {
      const name = getCanvasElementName(element);
      const elementText = element.type === "text" ? getTextValue(element).trim() : "";
      const label = elementText ? `${name} · ${elementText}` : name;
      const row = document.createElement("div");
      row.className = "baby-studio-layer-row";
      row.setAttribute("role", "listitem");

      const select = document.createElement("button");
      select.className = "baby-studio-layer-item";
      select.type = "button";
      select.dataset.layerElementId = element.id;
      select.classList.toggle("is-grouped", Boolean(element.groupId));
      select.classList.toggle("is-hidden", element.visible === false);
      select.setAttribute("aria-pressed", String(selectedElementIds.includes(element.id)));
      select.textContent = label;

      const controls = document.createElement("div");
      controls.className = "baby-studio-layer-controls";
      [
        {
          action: "visibility",
          label: localize(element.visible === false ? "layersShow" : "layersHide"),
          icon: element.visible === false ? "○" : "◉",
          pressed: element.visible !== false
        },
        {
          action: "lock",
          label: localize(element.locked ? "layersUnlock" : "layersLock"),
          icon: element.locked ? "▣" : "□",
          pressed: Boolean(element.locked)
        },
        { action: "raise", label: localize("layersRaise"), icon: "↑", disabled: state.elements.indexOf(element) === state.elements.length - 1 },
        { action: "lower", label: localize("layersLower"), icon: "↓", disabled: state.elements.indexOf(element) === 0 }
      ].forEach(({ action, label: actionLabel, icon, pressed, disabled }) => {
        const actionButton = document.createElement("button");
        actionButton.type = "button";
        actionButton.dataset.layerAction = action;
        actionButton.dataset.layerElementId = element.id;
        actionButton.setAttribute("aria-label", `${actionLabel}: ${name}`);
        if (pressed !== undefined) actionButton.setAttribute("aria-pressed", String(pressed));
        if (disabled) actionButton.disabled = true;
        actionButton.textContent = icon;
        controls.append(actionButton);
      });

      row.append(select, controls);
      list.append(row);
    });
    elements.layerList.append(list);
  }

  function setActiveStudioTab(tabName) {
    const activePanel = [...elements.tabPanels].find((panel) => panel.dataset.studioPanel === tabName);
    if (!activePanel) throw new Error(`Baby Artwork Studio panel not found: ${tabName}`);
    elements.tabButtons.forEach((button) => {
      const selected = button.dataset.studioTab === tabName;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    elements.tabPanels.forEach((panel) => {
      panel.hidden = panel === activePanel ? false : true;
    });
  }

  function renderCanvas() {
    canvas.render(state, selectedElementId, selectedElementIds);
    elements.canvasSize.textContent = `${state.width} × ${state.height} px`;
    renderLayers();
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
    elements.textFields.hidden = state.templateId === library.blankTemplate.id;
    elements.showGrid.checked = Boolean(state.showGrid);
    elements.snapToGrid.checked = Boolean(state.snapToGrid);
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
    const isMultiSelection = selectedElementIds.length > 1;
    const selected = isMultiSelection ? null : getSelectedElement();
    const isText = selected && selected.type === "text";
    const isImage = selected && selected.type === "image";
    const isShape = selected && selected.type === "shape";
    const isLocked = Boolean(selected && selected.locked);
    const selectedElements = getSelectedElements();
    const selectedGroupId = selectedElements[0] && selectedElements[0].groupId;
    const selectionAlreadyGrouped = Boolean(
      selectedGroupId && selectedElements.length > 1 &&
      selectedElements.every((element) => element.groupId === selectedGroupId)
    );
    elements.textToolbar.hidden = !isText;
    elements.shapeStyleControls.hidden = !isShape;
    elements.selectedName.textContent = isMultiSelection
      ? localize("selectedElementsCount").replace("{count}", String(selectedElementIds.length))
      : selected ? getCanvasElementName(selected) : localize("emptySelection");
    elements.selectedText.disabled = !isText || isLocked || Boolean(selected.field);
    elements.selectedText.value = isText && !selected.field ? selected.text : "";
    elements.fontSize.disabled = !isText || isLocked;
    elements.fontSizeDecrease.disabled = !isText || isLocked || selected.fontSize <= 14;
    elements.fontSizeIncrease.disabled = !isText || isLocked || selected.fontSize >= 1200;
    elements.elementColor.disabled = !isText || isLocked;
    elements.fontFamily.disabled = !isText || isLocked;
    elements.fontBold.disabled = !isText || isLocked;
    elements.fontItalic.disabled = !isText || isLocked;
    elements.fontUnderline.disabled = !isText || isLocked;
    elements.alignment.disabled = !isText || isLocked;
    elements.textEffect.disabled = !isText || isLocked;
    elements.fontSize.value = isText ? String(selected.fontSize) : "72";
    elements.fontSizeValue.textContent = `${elements.fontSize.value} px`;
    elements.elementColor.value = isText ? selected.color || state.textColor : state.textColor;
    elements.fontFamily.value = isText ? selected.fontFamily || "khmer" : "khmer";
    elements.alignment.value = isText ? selected.align || "center" : "center";
    elements.fontBold.setAttribute("aria-pressed", String(isText && selected.fontWeight >= 600));
    elements.fontItalic.setAttribute("aria-pressed", String(Boolean(isText && selected.italic)));
    elements.fontUnderline.setAttribute("aria-pressed", String(Boolean(isText && selected.underline)));
    elements.textEffect.value = isText ? selected.textEffect || "none" : "none";
    elements.shapeFill.value = isShape && selected.shapeKind !== "line" ? selected.fill || state.accent : state.accent;
    elements.shapeStroke.value = isShape ? selected.stroke || state.textColor : state.textColor;
    elements.shapeStrokeWidth.value = isShape ? String(selected.strokeWidth === undefined ? 2 : selected.strokeWidth) : "2";
    elements.shapeFill.disabled = !isShape || isLocked || selected.shapeKind === "line";
    elements.shapeStroke.disabled = !isShape || isLocked;
    elements.shapeStrokeWidth.disabled = !isShape || isLocked;
    elements.x.value = selected ? String(Math.round(selected.x)) : "0";
    elements.y.value = selected ? String(Math.round(selected.y)) : "0";
    elements.width.value = selected ? String(Math.round(selected.width)) : "0";
    elements.height.value = selected ? String(Math.round(selected.height)) : "0";
    [elements.x, elements.y, elements.width, elements.height].forEach((input) => {
      input.disabled = !selected || isLocked;
    });
    elements.duplicate.disabled = !selected || isLocked || isMultiSelection;
    elements.delete.disabled = !selected || isLocked || isMultiSelection;
    elements.removeImage.disabled = !isImage || isMultiSelection;
    elements.groupSelected.disabled = selectedElements.length < 2 || selectionAlreadyGrouped;
    elements.ungroupSelected.disabled = !selectedElements.some((element) => element.groupId);
    document.querySelectorAll("[data-align-canvas]").forEach((button) => {
      button.disabled = !selected || isLocked || isMultiSelection;
    });
    elements.uploadButton.textContent = isImage ? localize("uploadImage") : localize("uploadImage");
    elements.uploadButton.disabled = isImage && isLocked;
    elements.productSelect.disabled = isImage && isLocked;
    renderLayers();
  }

  function syncEditorLanguage() {
    const localeMessages = messages[language];
    document.querySelectorAll("[data-editor-i18n]").forEach((node) => {
      const key = node.dataset.editorI18n;
      if (!localeMessages[key]) throw new Error(`Baby Artwork Studio translation missing: ${key}`);
      node.textContent = localeMessages[key];
    });
    document.querySelectorAll("[data-editor-i18n-label]").forEach((node) => {
      const key = node.dataset.editorI18nLabel;
      if (!localeMessages[key]) throw new Error(`Baby Artwork Studio label translation missing: ${key}`);
      node.setAttribute("label", localeMessages[key]);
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
    if (layerStatusKey) setLayerStatus(layerStatusKey);
    syncSelectionPanel();
    syncFullscreenControl();
    syncStudioFullscreenControl();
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
    elements.canvasArea.classList.toggle("is-pannable", zoom > 100);
    const zoomIndex = zoomLevels.indexOf(zoom);
    elements.zoomOut.disabled = zoomIndex <= 0;
    elements.zoomIn.disabled = zoomIndex >= zoomLevels.length - 1;
  }

  function applyTemplate(template) {
    finishTransaction();
    beginTransaction();
    state = createDefaultState(template, language);
    selectedTemplateId = template.id;
    setSelectedElements(state.elements.length ? [state.elements[0].id] : []);
    markTransactionChanged();
    finishTransaction();
    renderTemplates();
    renderEditor();
    if (template.id === library.blankTemplate.id) {
      setActiveStudioTab("text");
      setStatus("blankArtworkCreated");
    } else {
      setStatus("templateApplied");
    }
  }

  function resetTemplate() {
    const template = getTemplate(state.templateId);
    performEdit(() => {
      state = createDefaultState(template, language);
      setSelectedElements(state.elements.length ? [state.elements[0].id] : []);
    });
    setStatus("templateReset");
  }

  function undo() {
    finishTransaction();
    if (!undoStack.length) return;
    redoStack.push(cloneState(state));
    const previousTemplateId = state.templateId;
    state = undoStack.pop();
    setSelectedElements(selectedElementIds, selectedElementId);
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
    setSelectedElements(selectedElementIds, selectedElementId);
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
    if (!selected || selected.locked) return;
    const numericProperties = new Set(["x", "y", "width", "height", "fontSize", "strokeWidth"]);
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
    else if (property === "fontSize") selected.fontSize = Math.min(1200, Math.max(14, nextValue));
    else if (property === "color") selected.color = value;
    else if (property === "fontFamily") selected.fontFamily = value;
    else if (property === "bold") selected.fontWeight = value ? 700 : 400;
    else if (property === "italic") selected.italic = Boolean(value);
    else if (property === "underline") selected.underline = Boolean(value);
    else if (property === "align") selected.align = value;
    else if (property === "textEffect") selected.textEffect = value;
    else if (property === "fill") selected.fill = value;
    else if (property === "stroke") selected.stroke = value;
    else if (property === "strokeWidth") selected.strokeWidth = Math.min(40, Math.max(0, nextValue));
    else throw new Error(`Unknown selected-element property: ${property}`);

    markTransactionChanged();
    renderCanvas();
    if (property === "fontSize") elements.fontSize.value = String(selected.fontSize);
    if (property === "fontSize") elements.fontSizeValue.textContent = `${selected.fontSize} px`;
    syncSelectionPanel();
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
    if (selected.locked) return;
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
      setSelectedElements([duplicate.id]);
    });
  }

  function addText() {
    performEdit(() => {
      const id = window.crypto && typeof window.crypto.randomUUID === "function"
        ? window.crypto.randomUUID()
        : `studio-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      state.elements.push({
        id,
        type: "text",
        name: "customText",
        field: null,
        text: localize("newText"),
        x: 20,
        y: 38,
        width: 60,
        height: 14,
        fontSize: 100,
        fontWeight: 700,
        fontFamily: "khmer",
        italic: false,
        underline: false,
        textEffect: "none",
        align: "center",
        color: state.textColor,
        visible: true
      });
      setSelectedElements([id]);
    });
    setActiveStudioTab("text");
    elements.selectedText.focus();
    elements.selectedText.select();
    setStatus("textAdded");
  }

  function addShape(shapeKind) {
    if (!["rect", "ellipse", "line"].includes(shapeKind)) {
      throw new Error(`Unknown Baby Artwork shape: ${shapeKind}`);
    }
    const id = window.crypto && typeof window.crypto.randomUUID === "function"
      ? window.crypto.randomUUID()
      : `studio-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    performEdit(() => {
      state.elements.push({
        id,
        type: "shape",
        shapeKind,
        name: `shape${shapeKind[0].toUpperCase()}${shapeKind.slice(1)}`,
        x: shapeKind === "line" ? 25 : 35,
        y: shapeKind === "line" ? 30 : 35,
        width: shapeKind === "line" ? 50 : 30,
        height: shapeKind === "line" ? 30 : 20,
        fill: shapeKind === "line" ? "none" : state.accent,
        stroke: state.textColor,
        strokeWidth: 2,
        visible: true,
        locked: false
      });
      setSelectedElements([id]);
    });
    setActiveStudioTab("elements");
    setStatus("shapeAdded");
  }

  function setLayerVisibility(id) {
    const element = getElement(id);
    if (!element) return;
    performEdit(() => {
      element.visible = element.visible === false;
    });
  }

  function setLayerLock(id) {
    const element = getElement(id);
    if (!element) return;
    performEdit(() => {
      element.locked = !element.locked;
    });
  }

  function moveLayer(id, direction) {
    const index = state.elements.findIndex((element) => element.id === id);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= state.elements.length) return;
    performEdit(() => {
      const [element] = state.elements.splice(index, 1);
      state.elements.splice(nextIndex, 0, element);
    });
  }

  function groupSelectedElements() {
    const selectedElements = getSelectedElements();
    if (selectedElements.length < 2) return;
    const selectedIds = new Set(selectedElements.map((element) => element.id));
    const selectedGroupIds = new Set(selectedElements.map((element) => element.groupId).filter(Boolean));
    const groupElements = state.elements.filter((element) => (
      selectedIds.has(element.id) || selectedGroupIds.has(element.groupId)
    ));
    const groupId = `group-${window.crypto && typeof window.crypto.randomUUID === "function"
      ? window.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`}`;
    performEdit(() => {
      groupElements.forEach((element) => {
        element.groupId = groupId;
      });
      setSelectedElements(groupElements.map((element) => element.id), selectedElementId);
    });
    setLayerStatus("groupCreated");
  }

  function ungroupSelectedElements() {
    const selectedElements = getSelectedElements();
    const selectedGroupIds = new Set(selectedElements.map((element) => element.groupId).filter(Boolean));
    if (!selectedGroupIds.size) return;
    const groupElements = state.elements.filter((element) => selectedGroupIds.has(element.groupId));
    const nextSelection = [...new Set([
      ...selectedElements.map((element) => element.id),
      ...groupElements.map((element) => element.id)
    ])];
    performEdit(() => {
      groupElements.forEach((element) => {
        delete element.groupId;
      });
      setSelectedElements(nextSelection, selectedElementId);
    });
    setLayerStatus("groupRemoved");
  }

  function alignSelectedToCanvas(alignment) {
    const selected = getSelectedElement();
    if (!selected || selected.locked) return;
    performEdit(() => {
      if (alignment === "left") selected.x = 0;
      else if (alignment === "center-x") selected.x = (100 - selected.width) / 2;
      else if (alignment === "right") selected.x = 100 - selected.width;
      else if (alignment === "top") selected.y = 0;
      else if (alignment === "center-y") selected.y = (100 - selected.height) / 2;
      else if (alignment === "bottom") selected.y = 100 - selected.height;
      else throw new Error(`Unknown canvas alignment: ${alignment}`);
    });
  }

  function deleteSelectedElement(removeImage = false) {
    const selected = getSelectedElements();
    if (!selected.length) {
      setStatus("noSelectedElement");
      return;
    }
    const removable = selected.filter((element) => !element.locked && (!removeImage || element.type === "image"));
    if (!removable.length) return;
    performEdit(() => {
      const removableIds = new Set(removable.map((element) => element.id));
      removable.forEach((element) => {
        if (element.field) element.visible = false;
      });
      state.elements = state.elements.filter((element) => element.field || !removableIds.has(element.id));
      setSelectedElements([]);
    });
    if (removeImage) setStatus("imageRemoved");
  }

  function addOrReplaceImage(source, fileName, aspectRatio) {
    const selected = getSelectedElement();
    const target = selected && selected.type === "image"
      ? selected
      : state.elements.find((element) => element.type === "image");
    if (target && target.locked) {
      setStatus("elementLocked");
      return;
    }
    performEdit(() => {
      if (target) {
        target.src = source;
        target.alt = fileName;
        target.name = "productImage";
        target.aspectRatio = aspectRatio;
        target.visible = true;
        setSelectedElements([target.id]);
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
        setSelectedElements([id]);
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
    preview.querySelectorAll(".baby-studio-grid-overlay").forEach((node) => node.remove());
    elements.previewMount.append(preview);
    elements.previewDialog.showModal();
    fitPreviewToDialog();
  }

  function syncFullscreenControl() {
    const isFullscreen = elements.previewDialog.classList.contains("is-fullscreen");
    elements.fullscreenPreview.textContent = localize(isFullscreen ? "exitFullScreenPreview" : "fullScreenPreview");
    elements.fullscreenPreview.setAttribute("aria-pressed", String(isFullscreen));
  }

  function syncStudioFullscreenControl() {
    const isFullscreen = document.fullscreenElement === elements.root;
    elements.toggleFullscreen.setAttribute("aria-label", localize(isFullscreen ? "exitFullScreenStudio" : "fullScreenStudio"));
    elements.toggleFullscreen.setAttribute("aria-pressed", String(isFullscreen));
  }

  async function toggleStudioFullscreen() {
    try {
      if (document.fullscreenElement === elements.root) {
        await document.exitFullscreen();
      } else {
        await elements.root.requestFullscreen();
      }
    } catch (error) {
      console.error("Baby Artwork Studio fullscreen change failed:", error);
      setStatus("fullScreenError");
    }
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
      .replace(/\.(png|jpe?g|pdf|svg)$/i, "")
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
        state,
        pdfPageSize: state.ratio === "A4"
          ? { width: 210 * 72 / 25.4, height: 297 * 72 / 25.4 }
          : null,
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

  function isProjectColor(value, allowEmpty = false) {
    return (allowEmpty && value === "") || (typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value));
  }

  function normalizeProject(project) {
    if (!project || typeof project !== "object" || project.format !== "baby-artwork-studio" || project.version !== 1) {
      throw new Error("Unsupported artwork project.");
    }
    const source = project.state;
    if (!source || typeof source !== "object" || !Array.isArray(source.elements) || source.elements.length > 500) {
      throw new Error("Invalid artwork project state.");
    }
    const templateIds = [...library.templates, library.blankTemplate].map((template) => template.id);
    const template = templateIds.includes(source.templateId) ? getTemplate(source.templateId) : library.blankTemplate;
    const validFieldKeys = new Set(fieldDefinitions.map((field) => field.key));
    const fields = getTemplateFieldDefaults(template, language);
    if (source.fields && typeof source.fields === "object" && !Array.isArray(source.fields)) {
      Object.entries(source.fields).forEach(([key, value]) => {
        if (!validFieldKeys.has(key) || typeof value !== "string" || value.length > 160) {
          throw new Error("Invalid project text fields.");
        }
        fields[key] = value;
      });
    }

    const width = Number(source.width);
    const height = Number(source.height);
    if (!Number.isInteger(width) || width < 100 || width > 4096 || !Number.isInteger(height) || height < 100 || height > 4096) {
      throw new Error("Invalid project canvas size.");
    }
    if (!isProjectColor(source.background) || !isProjectColor(source.accent) || !isProjectColor(source.textColor)) {
      throw new Error("Invalid project colors.");
    }

    const ids = new Set();
    const knownFontFamilies = new Set([...elements.fontFamily.options].map((option) => option.value));
    const normalizedElements = source.elements.map((element) => {
      if (!element || typeof element !== "object" || typeof element.id !== "string" || !element.id || element.id.length > 120 || ids.has(element.id)) {
        throw new Error("Invalid project element identifier.");
      }
      ids.add(element.id);
      if (element.groupId !== undefined && (
        typeof element.groupId !== "string" || !element.groupId || element.groupId.length > 120
      )) {
        throw new Error("Invalid project element group.");
      }
      const geometry = ["x", "y", "width", "height"].map((key) => Number(element[key]));
      const [x, y, elementWidth, elementHeight] = geometry;
      if (geometry.some((value) => !Number.isFinite(value)) || x < 0 || y < 0 || elementWidth <= 0 || elementHeight <= 0
        || x + elementWidth > 100 || y + elementHeight > 100) {
        throw new Error("Invalid project element geometry.");
      }
      const base = {
        id: element.id,
        type: element.type,
        x,
        y,
        width: elementWidth,
        height: elementHeight,
        visible: element.visible !== false,
        locked: Boolean(element.locked),
        ...(element.groupId === undefined ? {} : { groupId: element.groupId })
      };

      if (element.type === "shape") {
        const validShapeFill = element.shapeKind === "line" && element.fill === "none"
          || isProjectColor(element.fill);
        if (!["rect", "ellipse", "line"].includes(element.shapeKind)
          || !validShapeFill
          || !isProjectColor(element.stroke)
          || !Number.isFinite(Number(element.strokeWidth))
          || Number(element.strokeWidth) < 0 || Number(element.strokeWidth) > 40) {
          throw new Error("Invalid project shape.");
        }
        return {
          ...base,
          type: "shape",
          shapeKind: element.shapeKind,
          fill: element.fill,
          stroke: element.stroke,
          strokeWidth: Number(element.strokeWidth),
          name: `shape${element.shapeKind[0].toUpperCase()}${element.shapeKind.slice(1)}`
        };
      }

      if (element.type === "image") {
        const validDataImage = typeof element.src === "string"
          && /^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(element.src);
        const validSampleSources = new Set([...elements.productSelect.options].map((option) => option.value).filter(Boolean));
        const validSampleImage = validSampleSources.has(element.src);
        if (!validDataImage && !validSampleImage) throw new Error("Invalid project image source.");
        if (typeof element.alt !== "string" || element.alt.length > 240) throw new Error("Invalid project image description.");
        const aspectRatio = element.aspectRatio === undefined ? undefined : Number(element.aspectRatio);
        if (aspectRatio !== undefined && (!Number.isFinite(aspectRatio) || aspectRatio <= 0 || aspectRatio > 1000)) {
          throw new Error("Invalid project image ratio.");
        }
        return {
          ...base,
          type: "image",
          name: "productImage",
          src: element.src,
          alt: element.alt,
          ...(aspectRatio === undefined ? {} : { aspectRatio })
        };
      }

      if (element.type === "text") {
        if (typeof element.text !== "string" || element.text.length > 160
          || (element.field !== undefined && element.field !== null && !validFieldKeys.has(element.field))
          || !Number.isFinite(Number(element.fontSize)) || Number(element.fontSize) < 14 || Number(element.fontSize) > 1200
          || !Number.isFinite(Number(element.fontWeight)) || Number(element.fontWeight) < 100 || Number(element.fontWeight) > 900
          || !isProjectColor(element.color, true)
          || (element.backgroundColor !== undefined
            && element.backgroundColor !== "transparent"
            && !isProjectColor(element.backgroundColor))
          || !knownFontFamilies.has(element.fontFamily || "khmer")
          || !["left", "center", "right"].includes(element.align)
          || !["none", "shadow", "outline", "glow"].includes(element.textEffect || "none")) {
          throw new Error("Invalid project text element.");
        }
        return {
          ...base,
          type: "text",
          name: element.name || (element.field || "customText"),
          field: element.field || null,
          text: element.text,
          fontSize: Number(element.fontSize),
          fontWeight: Number(element.fontWeight),
          fontFamily: element.fontFamily || "khmer",
          italic: Boolean(element.italic),
          underline: Boolean(element.underline),
          textEffect: element.textEffect || "none",
          align: element.align,
          color: element.color,
          ...(element.backgroundColor ? { backgroundColor: element.backgroundColor } : {})
        };
      }

      throw new Error("Unsupported project element type.");
    });

    const ratio = [...Object.keys(ratios), "custom"].includes(source.ratio) ? source.ratio : "custom";
    const editedFields = Array.isArray(source.editedFields)
      ? [...new Set(source.editedFields.filter((field) => validFieldKeys.has(field)))]
      : [];
    return {
      templateId: template.id,
      layout: template.layout,
      width,
      height,
      ratio,
      background: source.background,
      accent: source.accent,
      textColor: source.textColor,
      decorations: source.decorations !== false,
      showGrid: Boolean(source.showGrid),
      snapToGrid: Boolean(source.snapToGrid),
      fields,
      editedFields,
      elements: normalizedElements
    };
  }

  function saveProject() {
    const project = {
      format: "baby-artwork-studio",
      version: 1,
      state: cloneState(state)
    };
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: "application/json" });
    const basename = normalizedExportFilename() || "baby-artwork";
    downloadBlob(blob, `${basename}.babyartwork.json`);
    setStatus("projectSaved");
  }

  function handleProjectFile() {
    const file = elements.projectFile.files && elements.projectFile.files[0];
    elements.projectFile.value = "";
    if (!file) return;
    if (file.size > maxProjectBytes) {
      setStatus("projectTooLarge");
      return;
    }

    const reader = new FileReader();
    reader.addEventListener("error", () => setStatus("projectInvalid"), { once: true });
    reader.addEventListener("load", () => {
      if (typeof reader.result !== "string") {
        setStatus("projectInvalid");
        return;
      }
      let parsedProject;
      try {
        parsedProject = JSON.parse(reader.result);
      } catch {
        setStatus("projectInvalid");
        return;
      }
      let importedState;
      try {
        importedState = normalizeProject(parsedProject);
      } catch (error) {
        console.error("Baby Artwork project validation failed:", error);
        setStatus("projectInvalid");
        return;
      }
      performEdit(() => {
        state = importedState;
        selectedTemplateId = state.templateId;
        const topVisibleElement = [...state.elements].reverse().find((element) => element.visible !== false);
        setSelectedElements(topVisibleElement ? [topVisibleElement.id] : []);
      });
      renderTemplates();
      setStatus("projectLoaded");
    }, { once: true });
    reader.readAsText(file);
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
  setSelectedElements(state.elements.length ? [state.elements[0].id] : []);
  renderEditor();
  syncEditorLanguage();
  renderTemplates();

  elements.tabButtons.forEach((button) => {
    button.addEventListener("click", () => setActiveStudioTab(button.dataset.studioTab));
  });
  elements.layerList.addEventListener("click", (event) => {
    const actionButton = event.target.closest("button[data-layer-action]");
    if (actionButton && elements.layerList.contains(actionButton)) {
      const { layerElementId: id, layerAction: action } = actionButton.dataset;
      if (action === "visibility") setLayerVisibility(id);
      else if (action === "lock") setLayerLock(id);
      else if (action === "raise") moveLayer(id, 1);
      else if (action === "lower") moveLayer(id, -1);
      else throw new Error(`Unknown layer action: ${action}`);
      return;
    }
    const button = event.target.closest("button[data-layer-element-id]");
    if (button && elements.layerList.contains(button)) {
      canvas.selectElement(button.dataset.layerElementId, event.ctrlKey || event.metaKey || event.shiftKey);
    }
  });
  elements.groupSelected.addEventListener("click", groupSelectedElements);
  elements.ungroupSelected.addEventListener("click", ungroupSelectedElements);
  document.querySelectorAll("[data-add-shape]").forEach((button) => {
    button.addEventListener("click", () => addShape(button.dataset.addShape));
  });
  document.querySelectorAll("[data-align-canvas]").forEach((button) => {
    button.addEventListener("click", () => alignSelectedToCanvas(button.dataset.alignCanvas));
  });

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
  elements.newArtwork.addEventListener("click", () => applyTemplate(library.blankTemplate));
  elements.addText.addEventListener("click", addText);
  elements.useTemplate.addEventListener("click", () => applyTemplate(getTemplate(selectedTemplateId)));
  elements.undo.addEventListener("click", undo);
  elements.redo.addEventListener("click", redo);
  elements.reset.addEventListener("click", resetTemplate);
  elements.saveProject.addEventListener("click", saveProject);
  elements.openProject.addEventListener("click", () => elements.projectFile.click());
  elements.projectFile.addEventListener("change", handleProjectFile);
  elements.preview.addEventListener("click", showPreview);
  elements.download.addEventListener("click", openExportSettings);
  elements.closePreview.addEventListener("click", () => elements.previewDialog.close());
  elements.fullscreenPreview.addEventListener("click", toggleFullscreenPreview);
  elements.toggleFullscreen.addEventListener("click", toggleStudioFullscreen);
  document.addEventListener("fullscreenchange", syncStudioFullscreenControl);
  document.addEventListener("keydown", (event) => {
    if (
      event.key !== "Escape" ||
      event.defaultPrevented ||
      document.fullscreenElement !== elements.root ||
      elements.previewDialog.open ||
      elements.exportDialog.open
    ) return;
    event.preventDefault();
    document.exitFullscreen().catch((error) => {
      console.error("Baby Artwork Studio fullscreen exit failed:", error);
      setStatus("fullScreenError");
    });
  });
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
  let wheelZoomDelta = 0;
  elements.canvasArea.addEventListener("wheel", (event) => {
    if (!event.ctrlKey || event.deltaY === 0) return;
    event.preventDefault();
    const direction = event.deltaY < 0 ? 1 : -1;
    const zoomIndex = zoomLevels.indexOf(zoom);
    if ((direction < 0 && zoomIndex === 0) || (direction > 0 && zoomIndex === zoomLevels.length - 1)) {
      wheelZoomDelta = 0;
      return;
    }

    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? elements.canvasArea.clientHeight : 1);
    if (wheelZoomDelta && Math.sign(delta) !== Math.sign(wheelZoomDelta)) wheelZoomDelta = 0;
    wheelZoomDelta += delta;
    if (Math.abs(wheelZoomDelta) < 40) return;
    wheelZoomDelta = 0;
    setZoom(direction);
  }, { passive: false });
  elements.canvasArea.addEventListener("pointerdown", (event) => {
    if (zoom <= 100 || event.button !== 0 || event.target.closest("[data-element-id]")) return;
    canvasPan = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      scrollLeft: elements.canvasArea.scrollLeft,
      scrollTop: elements.canvasArea.scrollTop
    };
    elements.canvasArea.setPointerCapture(event.pointerId);
    elements.canvasArea.classList.add("is-panning");
    event.preventDefault();
  });
  elements.canvasArea.addEventListener("pointermove", (event) => {
    if (!canvasPan || event.pointerId !== canvasPan.pointerId) return;
    elements.canvasArea.scrollLeft = canvasPan.scrollLeft - (event.clientX - canvasPan.startX);
    elements.canvasArea.scrollTop = canvasPan.scrollTop - (event.clientY - canvasPan.startY);
  });
  function finishCanvasPan(event) {
    if (!canvasPan || event.pointerId !== canvasPan.pointerId) return;
    canvasPan = null;
    elements.canvasArea.classList.remove("is-panning");
    if (elements.canvasArea.hasPointerCapture(event.pointerId)) {
      elements.canvasArea.releasePointerCapture(event.pointerId);
    }
  }
  elements.canvasArea.addEventListener("pointerup", finishCanvasPan);
  elements.canvasArea.addEventListener("pointercancel", finishCanvasPan);
  elements.canvasArea.addEventListener("lostpointercapture", finishCanvasPan);
  function toggleStudioPanel(panel, button, hiddenClass) {
    const expanded = button.getAttribute("aria-expanded") === "true";
    panel.hidden = expanded;
    elements.layout.classList.toggle(hiddenClass, expanded);
    button.setAttribute("aria-expanded", String(!expanded));
  }
  elements.toggleTemplatesPanel.addEventListener("click", () => {
    toggleStudioPanel(elements.editorSidebar, elements.toggleTemplatesPanel, "is-templates-panel-hidden");
  });
  elements.togglePropertiesPanel.addEventListener("click", () => {
    toggleStudioPanel(elements.propertiesPanel, elements.togglePropertiesPanel, "is-properties-panel-hidden");
  });

  elements.root.addEventListener("keydown", (event) => {
    if (event.target.closest("input, textarea, select, button")) return;
    const modifier = event.ctrlKey || event.metaKey;
    const key = event.key.toLowerCase();
    if (modifier && key === "s") {
      saveProject();
      event.preventDefault();
    } else if (modifier && key === "o") {
      elements.projectFile.click();
      event.preventDefault();
    } else if (modifier && key === "z" && event.shiftKey) {
      redo();
      event.preventDefault();
    } else if (modifier && key === "z") {
      undo();
      event.preventDefault();
    } else if (modifier && key === "y") {
      redo();
      event.preventDefault();
    } else if (event.key === "Delete" || event.key === "Backspace") {
      if (!getSelectedElement()) return;
      deleteSelectedElement();
      event.preventDefault();
    } else if (modifier && key === "d") {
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
  elements.showGrid.addEventListener("change", () => performEdit(() => {
    state.showGrid = elements.showGrid.checked;
  }));
  elements.snapToGrid.addEventListener("change", () => performEdit(() => {
    state.snapToGrid = elements.snapToGrid.checked;
  }));
  elements.productSelect.addEventListener("change", () => {
    const source = elements.productSelect.value;
    if (!source) return;
    const selected = getSelectedElement();
    const target = selected && selected.type === "image"
      ? selected
      : state.elements.find((element) => element.type === "image");
    if (target && target.locked) {
      elements.productSelect.value = target.src;
      setStatus("elementLocked");
      return;
    }
    performEdit(() => {
      if (target) {
        target.src = source;
        target.alt = "";
        target.name = "productImage";
        delete target.aspectRatio;
        target.visible = true;
        setSelectedElements([target.id]);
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
        setSelectedElements([id]);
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

  elements.fontSize.addEventListener("focus", beginTransaction);
  elements.fontSize.addEventListener("blur", finishTransaction);
  elements.fontSize.addEventListener("change", () => updateSelectedProperty("fontSize", elements.fontSize.value));

  const selectedPropertyControls = [
    [elements.elementColor, "color"],
    [elements.shapeFill, "fill"],
    [elements.shapeStroke, "stroke"],
    [elements.shapeStrokeWidth, "strokeWidth"],
    [elements.fontFamily, "fontFamily"],
    [elements.alignment, "align"],
    [elements.textEffect, "textEffect"],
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
  function applyToolbarProperty(property, value) {
    finishTransaction();
    beginTransaction();
    updateSelectedProperty(property, value);
    finishTransaction();
  }

  elements.fontSizeDecrease.addEventListener("click", () => {
    const selected = getSelectedElement();
    if (selected && selected.type === "text") applyToolbarProperty("fontSize", selected.fontSize - 1);
  });
  elements.fontSizeIncrease.addEventListener("click", () => {
    const selected = getSelectedElement();
    if (selected && selected.type === "text") applyToolbarProperty("fontSize", selected.fontSize + 1);
  });
  elements.fontBold.addEventListener("click", () => {
    const selected = getSelectedElement();
    if (selected && selected.type === "text") applyToolbarProperty("bold", selected.fontWeight < 600);
  });
  elements.fontItalic.addEventListener("click", () => {
    const selected = getSelectedElement();
    if (selected && selected.type === "text") applyToolbarProperty("italic", !selected.italic);
  });
  elements.fontUnderline.addEventListener("click", () => {
    const selected = getSelectedElement();
    if (selected && selected.type === "text") applyToolbarProperty("underline", !selected.underline);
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
