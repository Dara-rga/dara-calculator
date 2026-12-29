const intro = document.getElementById("intro");
const introAnimation = window.lottie.loadAnimation({
  container: document.getElementById("introAnimationContainer"),
  renderer: "svg",
  loop: false,
  autoplay: false,
  path: "featured-entry-animation.json",
  rendererSettings: {
    preserveAspectRatio: "xMidYMid meet"
  }
});
const aboutDialog = document.getElementById("aboutDialog");
const settingsDialog = document.getElementById("settingsDialog");
const feedbackDialog = document.getElementById("feedbackDialog");
const feedbackForm = document.getElementById("feedbackForm");
const feedbackStatus = document.getElementById("feedbackStatus");
const sendFeedbackButton = document.getElementById("sendFeedback");
const feedbackWorkspace = document.getElementById("feedbackWorkspace");
const feedbackAccountBar = document.querySelector(".feedback-account-bar");
const feedbackTabs = document.querySelector(".feedback-tabs");
const feedbackHistoryView = document.getElementById("feedbackHistoryView");
const feedbackSubmitView = document.getElementById("feedbackSubmitView");
const feedbackDetailView = document.getElementById("feedbackDetailView");
const feedbackName = document.getElementById("feedbackName");
const feedbackMessage = document.getElementById("feedbackMessage");
const feedbackScreenshot = document.getElementById("feedbackScreenshot");
const feedbackWebsite = document.getElementById("feedbackWebsite");
const feedbackHistoryStatus = document.getElementById("feedbackHistoryStatus");
const feedbackList = document.getElementById("feedbackList");
const feedbackDetailContent = document.getElementById("feedbackDetailContent");
const feedbackNotificationContainer = document.getElementById("feedbackNotificationContainer");
const feedbackNotificationButton = document.getElementById("feedbackNotificationButton");
const feedbackNotificationDropdown = document.getElementById("feedbackNotificationDropdown");
const feedbackNotificationCount = document.getElementById("feedbackNotificationCount");
const feedbackNotificationMarkAll = document.getElementById("feedbackNotificationMarkAll");
const feedbackNotificationStatus = document.getElementById("feedbackNotificationStatus");
const feedbackNotificationList = document.getElementById("feedbackNotificationList");
const feedbackSessionStorageKey = "dragon-calculator-feedback-session-v1";
const introWelcome = document.getElementById("introWelcome");
const brandName = document.getElementById("brandName");
const calculatorLayout = document.querySelector(".calculator");
const functionToolbar = document.getElementById("functionToolbar");
const mobileAppNavigation = document.getElementById("mobileAppNavigation");
const mobileHomeActions = document.querySelectorAll("[data-mobile-home-action]");
let activeMobileNavigation = "home";
let mobileNavigationBeforeProfile = "home";
const sidebarCollapseToggle = document.getElementById("sidebarCollapseToggle");
const sidebarUserSection = document.getElementById("sidebarUserSection");
const sidebarUserButton = document.getElementById("sidebarUserButton");
const sidebarUserMenu = document.getElementById("sidebarUserMenu");
const sidebarUserAvatar = document.getElementById("sidebarUserAvatar");
const sidebarUserName = document.getElementById("sidebarUserName");
const sidebarUserDetails = document.getElementById("sidebarUserDetails");
const sidebarUserMenuAvatar = document.getElementById("sidebarUserMenuAvatar");
const sidebarUserMenuName = document.getElementById("sidebarUserMenuName");
const sidebarUserMenuDetails = document.getElementById("sidebarUserMenuDetails");
const sidebarAdminFeedbackButton = document.getElementById("sidebarAdminFeedbackButton");
const sidebarAdminPasswordButton = document.getElementById("sidebarAdminPasswordButton");
const sidebarUserManagementButton = document.getElementById("sidebarUserManagementButton");
const sidebarUserManagementSidebarButton = document.getElementById("sidebarUserManagementSidebarButton");
const sidebarAdminLogoutButton = document.getElementById("sidebarAdminLogoutButton");
const adminFeedbackDashboard = document.getElementById("adminFeedbackDashboard");
const adminFeedbackIdentity = document.getElementById("adminFeedbackIdentity");
const adminFeedbackTitle = document.getElementById("adminFeedbackTitle");
const adminFeedbackOverviewView = document.getElementById("adminFeedbackOverviewView");
const adminFeedbackListView = document.getElementById("adminFeedbackListView");
const adminFeedbackDetailView = document.getElementById("adminFeedbackDetailView");
const adminFeedbackStorageView = document.getElementById("adminFeedbackStorageView");
const adminFeedbackOverviewStatus = document.getElementById("adminFeedbackOverviewStatus");
const adminFeedbackActivityStatus = document.getElementById("adminFeedbackActivityStatus");
const adminFeedbackActivityList = document.getElementById("adminFeedbackActivityList");
const adminFeedbackListStatus = document.getElementById("adminFeedbackListStatus");
const adminFeedbackRecordList = document.getElementById("adminFeedbackRecordList");
const adminFeedbackPagination = document.getElementById("adminFeedbackPagination");
const adminFeedbackPageStatus = document.getElementById("adminFeedbackPageStatus");
const adminFeedbackSearch = document.getElementById("adminFeedbackSearch");
const adminFeedbackCategory = document.getElementById("adminFeedbackCategory");
const adminFeedbackPriority = document.getElementById("adminFeedbackPriority");
const adminFeedbackStatus = document.getElementById("adminFeedbackStatus");
const adminFeedbackSort = document.getElementById("adminFeedbackSort");
const adminFeedbackDetailStatus = document.getElementById("adminFeedbackDetailStatus");
const adminFeedbackDetailContent = document.getElementById("adminFeedbackDetailContent");
const adminFeedbackConfirmDialog = document.getElementById("adminFeedbackConfirmDialog");
const adminFeedbackConfirmMessage = document.getElementById("adminFeedbackConfirmMessage");
const adminFeedbackConfirmAccept = document.getElementById("adminFeedbackConfirmAccept");
const adminStorageStatus = document.getElementById("adminStorageStatus");
const adminStorageRefresh = document.getElementById("adminStorageRefresh");
const adminStorageBucketList = document.getElementById("adminStorageBucketList");
const adminStorageBucketsEmpty = document.getElementById("adminStorageBucketsEmpty");
const themeChoiceButtons = document.querySelectorAll("[data-theme-choice]");
const sidebarThemeButton = document.getElementById("sidebarThemeButton");
const sidebarThemeButtonLabel = document.getElementById("sidebarThemeButtonLabel");
const sidebarThemeIcon = document.getElementById("sidebarThemeIcon");
const sidebarNatureThemeButton = document.getElementById("sidebarNatureThemeButton");
const sidebarKhmerThemeButton = document.getElementById("sidebarKhmerThemeButton");
const sidebarGalaxyThemeButton = document.getElementById("sidebarGalaxyThemeButton");
const settingsButton = document.getElementById("settingsButton");
const settingsSubmenu = document.getElementById("settingsSubmenu");
const themeColor = document.getElementById("themeColor");
const languageButtons = document.querySelectorAll(".language-button");
const calculateTab = document.getElementById("calculateTab");
const calculatorSubmenu = document.getElementById("calculatorSubmenu");
const sidebarCalculatorItems = document.querySelectorAll(".sidebar-submenu-item[data-calculator-target]");
const appsTab = document.getElementById("appsTab");
const appsSubmenu = document.getElementById("appsSubmenu");
const sidebarAppItems = document.querySelectorAll(".sidebar-submenu-item[data-app-target]");
const babyArtworkStudioMenuItem = document.querySelector('[data-app-target="openBabyArtworkStudio"]');
const homePanel = document.getElementById("homePanel");
const homeClockTicks = document.getElementById("homeClockTicks");
const homeClockHourHand = document.getElementById("homeClockHourHand");
const homeClockMinuteHand = document.getElementById("homeClockMinuteHand");
const homeClockSecondHand = document.getElementById("homeClockSecondHand");
const homeClockAnalog = document.getElementById("homeClockAnalog");
const homeClockDigital = document.getElementById("homeClockDigital");
const homeClockWeekday = document.getElementById("homeClockWeekday");
const homeClockHoursMinutes = document.getElementById("homeClockHoursMinutes");
const homeClockPeriod = document.getElementById("homeClockPeriod");
const homeClockDate = document.getElementById("homeClockDate");
const homeClockModeButtons = document.querySelectorAll("[data-home-clock-mode]");
const homeClockFormatButton = document.getElementById("homeClockFormatButton");
const homeClockFormatValue = document.getElementById("homeClockFormatValue");
const homeClockSecondsButton = document.getElementById("homeClockSecondsButton");
const homeClockSecondsValue = document.getElementById("homeClockSecondsValue");
const homeClockSeconds = document.getElementById("homeClockSeconds");
const calculatePanel = document.getElementById("calculatePanel");
const calculatorCards = document.querySelectorAll(".calculator-card");
const calculatorOptions = document.querySelectorAll(".calculator-option");
const calculatorGrid = document.getElementById("calculatorGrid");
const calculatorDialog = document.getElementById("calculatorDialog");
const changeCalculatorButton = document.getElementById("changeCalculatorButton");
const appsPanel = document.getElementById("appsPanel");
const appsHeading = document.getElementById("appsHeading");
const appsDescription = document.getElementById("appsDescription");
const appPicker = document.getElementById("appPicker");
const openStockAppButton = document.getElementById("openStockApp");
const openExpGuideAppButton = document.getElementById("openExpGuideApp");
const openInventoryCatalogAppButton = document.getElementById("openInventoryCatalogApp");
const openGiftSetSlowMoveAppButton = document.getElementById("openGiftSetSlowMoveApp");
const openBabyArtworkStudioButton = document.getElementById("openBabyArtworkStudio");
const stockSupervisorView = document.getElementById("stockSupervisorView");
const expGuideView = document.getElementById("expGuideView");
const expGuideContent = document.getElementById("expGuideContent");
const editExpGuideButton = document.getElementById("editExpGuideButton");
const expGuideStatus = document.getElementById("expGuideStatus");
const expGuideEditorDialog = document.getElementById("expGuideEditorDialog");
const expGuideEditorForm = document.getElementById("expGuideEditorForm");
const expGuideEditorBlocks = document.getElementById("expGuideEditorBlocks");
const expGuideEditorStatus = document.getElementById("expGuideEditorStatus");
const saveExpGuideEditorButton = document.getElementById("saveExpGuideEditor");
const defaultExpGuideBlocks = [
  { type: "lead", text: "សួស្តី! ខាងក្រោមនេះជារបៀបកត់ EXP ប្រចាំខែ។" },
  { type: "paragraph", text: "សម្រាប់ថ្ងៃដែលអ្នកត្រូវស្រង់ចូល Report នោះជាដំបូង អ្នកត្រូវតែដឹងថាតើបច្ចុប្បន្នអ្នក កំពុងស្ថិតនៅក្នុងខែណា ឧទាហរណ៍ បច្ចុប្បន្នខ្ញុំស្ថិតក្នុងខែ 11 ឆ្នាំ2026 ដូចនេះ ការកត់ EXP ក្នុងខែ 11 នេះគឺមិនមែនកត់សម្រាប់ខែ 11 ទេគឺកត់សម្រាប់ខែបន្្ទាប់ទេ គឺខែ 12៕" },
  { type: "heading", text: "គោលការណ៍រាប់ខែ" },
  { type: "paragraph", text: "នេះជារបៀបរាប់ខែដែលអ្នកត្រូវដឹងគឺ រាប់ពីខែ" },
  { type: "list", text: "ខែ 1 ឆ្នាំ 2027 ទៅថាមួយខែ\nខែ 2 ឆ្នាំ 2027 ទៅថាពីរខែ\nខែ 3 ឆ្នាំ 2027 ទៅថាបីខែ\nខែ 4 ឆ្នាំ 2027 ទៅថាបួនខែ\nខែ 5 ឆ្នាំ 2027 ទៅថាប្រាំខែ\nខែ 6 ឆ្នាំ 2027 ទៅថាប្រាំមួយខែ" },
  { type: "paragraph", text: "ខែបន្ទាប់ៗទៀត រាប់បន្តតាមលំដាប់ដូចគ្នា។" },
  { type: "heading", text: "ឧទាហរណ៍៖ ម្សៅទឹកដោះគោ (យក EXP មុន 6 ខែ)" },
  { type: "paragraph", text: "ការគិតលំអិតគឺនូវទីនេះ: ខ្ញុំនិងចាប់ផ្តើមកត់ EXP សម្រាប់ម្សៅទឹកដោះគោ អ្នកត្រូវដឹងថា ម្សៅទឺកដោះគោ គឺយក EXP មុន 6ខែ" },
  { type: "paragraph", text: "ដូចនេះអ្នកបានដឹងពីរខាងលើហើយថា កត់EXP ក្នុងខែ 11ឆ្នាំ 2026 នេះមិនមានកត់សម្រាប់ខែ 11 ទេគឺសម្រាប់ខែ12" },
  { type: "paragraph", text: "ហើយអ្នកក៏បានដឹងពីរបៀបរាប់ខែដែរ គឺរាប់ពីខែបន្ទាប់នៃខែ 12 នោះថាមួយខែ ដូចនេះ ខែដែលអ្នកត្រូវយកសម្រាប់ប្រភេទម្សៅទឹកដោះគោនោះគឺ យកខែ 6ឆ្នាំ2027 ព្រោះយើងរាប់ពីរ រាប់ពីខែ 1ឆ្នាំ 2027 ទៅថាមួយខែ ខែ2ឆ្នាំ 2027 ទៅថាពីខែ ខែ3ឆ្នាំ 2027 ទៅថាបីខែ ខែ4ឆ្នាំ 2027 ទៅថាបួនខែ ខែ5ឆ្នាំ 2027 ទៅថាប្រាំខែ ខែ6ឆ្នាំ 2027 ទៅថាប្រាំមួយខែ។" },
  { type: "heading", text: "ឧទាហរណ៍៖ ប្រភេទនំ (យក EXP មុន 4 ខែ)" },
  { type: "paragraph", text: "ខ្ញុំនិងចាប់ផ្តើមកត់ EXP សម្រាប់ប្រភេទនំ អ្នកត្រូវដឹងថា ប្រភេទនំ គឺយក EXP មុន 4ខែ(ការកត់ EXP ក្នុង ឧទាហរណ៍នេះ ខ្ញុំស្ថិតក្នុងខែ 12ឆ្នាំ 2026)" },
  { type: "paragraph", text: "ដូចនេះអ្នកបានដឹងពីរខាងលើហើយថា កត់EXP ក្នុងខែ 12ឆ្នាំ 2026 នេះមិនមានកត់សម្រាប់ខែ 12 ទេគឺសម្រាប់ខែ1ឆ្នាំ2027" },
  { type: "paragraph", text: "ហើយអ្នកក៏បានដឹងពីរបៀបរាប់ខែដែរ គឺរាប់ពីខែបន្ទាប់នៃខែ 1ឆ្នាំ2027 នោះថាមួយខែ ដូចនេះ ខែដែលអ្នកត្រូវយកសម្រាប់ប្រភេទនំ នោះគឺ យកខែ 5ឆ្នាំ2027 ព្រោះយើងរាប់ពីរ រាប់ពីខែ 2ឆ្នាំ 2027 ទៅថាមួយខែ ខែ3ឆ្នាំ 2027 ទៅថាពីរខែ ខែ4ឆ្នាំ 2027 ទៅថាបីខែ ខែ5ឆ្នាំ 2027 ទៅថាបួនខែ។" },
  { type: "summary", text: "ម្សៅទឹកដោះគោ|ប្តូរមុន 6ខែ\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 10ខែ\n  - Primavita\n  - Pronuben\n  - En-Lac\n\nទឹកដោះគោស្រស់|ប្តូរមុន 4ខែ\n—\n\nខោទឹកនោម|ប្តូរមុន 6ខែ\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 12ខែ\n  - Bippi\n\nទឹកបរិសុទ្ធ|ប្តូរមុន 6ខែ\n—\n\nនំគ្រប់ប្រភេទ|ប្តូរមុន 4ខែ\n—\n\nប្រេងអូលីវ គ្រាប់ជី និង Vitamin|ប្តូរមុន 6ខែ\n—\n\nសាប៊ូគ្រប់មុខ ឡេ Cream និងទឹកអនាម័យ|ប្តូរមុន 6ខែ\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 7ខែ\n  - Dove\n  - Bio-Oil\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 18ខែ\n  - GROWNSY\n  - GOONGBE\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 12ខែ\n  - Moist Diane\n  - Kangaroo Mommy\n  - Tuoori\n\nសំឡីអនាម័យ និង Baby Pad|ប្តូរមុន 6ខែ\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 12ខែ\n  - Fify\n- Libress: ប្តូរមុនថ្ងៃផុតកំណត់ 3ខែ (ថ្ងៃផុតកំណត់គឺ 4ឆ្នាំបន្ទាប់ពីថ្ងៃផលិត)\n\nក្រដាសសើម|ប្តូរមុន 6ខែ\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 12ខែ\n  - Kangaroo Mommy\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 18ខែ\n  - GOONGBE\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 8ខែ\n  - TrioCare\n\nក្រដាសស្ងួត|ប្តូរមុន 6ខែ\n—\n\nថ្នាំដុសធ្មេញ ទឹកខ្ពុលមាត់ និងថ្នាំបន្តក់ធ្មេញ|ប្តូរមុន 6ខែ\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 12ខែ\n  - Kangaroo Mommy\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 18ខែ\n  - GOONGBE\n\nសេរ៉ូមប្រៃ សម្ភារៈពេទ្យ Vitamin បិតក្បាល និងប្រេងកូឡា|ប្តូរមុន 6ខែ\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 18ខែ\n  - GROWNSY\n  - Bear\n\nថ្នាំបាញ់មូស ប្រភេទសម្លាប់មេរោគ ស្ព្រៃបាញ់បន្ទប់ និង Roll-On|ប្តូរមុន 6ខែ\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 12ខែ\n  - Kangaroo Mommy\n- សម្រាប់ Brand ខាងក្រោមប្តូរមុន 18ខែ\n  - Bear\n\nទឹកផ្លែឈើ ភេសជ្ជៈ និងទឹកត្រជៀកកាំ|ប្តូរមុន 6ខែ\n—\n\nប្រភេទដប និងប្រភេទប្រើប្រាស់ផ្សេងៗ|ប្តូរមុន 6ខែ\n—" },
  { type: "lead", text: "បើមិនយល់ សូមទាក់ទងខ្ញុំ។" }
];
const stockSupervisorOverview = document.getElementById("stockSupervisorOverview");
const stockFeaturePicker = document.getElementById("stockFeaturePicker");
const openIncomingExpButton = document.getElementById("openIncomingExp");
const incomingExpView = document.getElementById("incomingExpView");
const inventoryReportsView = document.getElementById("inventoryReportsView");
const giftSetSlowMoveView = document.getElementById("giftSetSlowMoveView");
const inventoryCatalogView = document.getElementById("inventoryCatalogView");
const babyArtworkStudioView = document.getElementById("babyArtworkStudioView");
const stockAlertsView = document.getElementById("stockAlertsView");
const inventoryReportsButton = document.getElementById("inventoryReportsButton");
const inventoryMenuGroup = document.querySelector(".inventory-menu-group");
const inventorySubmenu = document.getElementById("inventorySubmenu");
const gamesMenuButton = document.getElementById("gamesMenuButton");
const gamesSubmenu = document.getElementById("gamesSubmenu");
const luckySpinGameMenuItem = document.getElementById("luckySpinGameMenuItem");
const klaKloukGameMenuItem = document.getElementById("klaKloukGameMenuItem");
const typingGameMenuItem = document.getElementById("typingGameMenuItem");
const luckySpinGameView = document.getElementById("luckySpinGameView");
const luckySpinGameFrame = document.getElementById("luckySpinGameFrame");
const luckySpinFullscreenButton = document.getElementById("luckySpinFullscreenButton");
const luckySpinFullscreenLabel = document.getElementById("luckySpinFullscreenLabel");
const luckySpinFullscreenStatus = document.getElementById("luckySpinFullscreenStatus");
const klaKloukGameView = document.getElementById("klaKloukGameView");
const klaKloukGameFrame = document.getElementById("klaKloukGameFrame");
const klaKloukGameHeading = document.getElementById("klaKloukGameHeading");
const klaKloukFullscreenButton = document.getElementById("klaKloukFullscreenButton");
const klaKloukFullscreenLabel = document.getElementById("klaKloukFullscreenLabel");
const klaKloukFullscreenStatus = document.getElementById("klaKloukFullscreenStatus");
const typingGameView = document.getElementById("typingGameView");
const typingGameFrame = document.getElementById("typingGameFrame");
const typingGameFrameStatus = document.getElementById("typingGameFrameStatus");
const typingGameFullscreenButton = document.getElementById("typingGameFullscreenButton");
const typingGameFullscreenLabel = document.getElementById("typingGameFullscreenLabel");
const typingGameFullscreenStatus = document.getElementById("typingGameFullscreenStatus");
const typingGameLoading = document.getElementById("typingGameLoading");
const sidebarInventoryItems = document.querySelectorAll(".sidebar-submenu-item[data-inventory-target]");
const inventoryReportsMenuItem = document.querySelector('[data-inventory-target="reports"]');
const inventoryCatalogMenuItem = document.querySelector('[data-inventory-target="catalog"]');
const inventoryCatalogSearch = document.getElementById("inventoryCatalogSearch");
const inventoryCatalogCategoryFilter = document.getElementById("inventoryCatalogCategoryFilter");
const inventoryCatalogBrandFilter = document.getElementById("inventoryCatalogBrandFilter");
const inventoryCatalogStatProducts = document.getElementById("inventoryCatalogStatProducts");
const inventoryCatalogStatCategories = document.getElementById("inventoryCatalogStatCategories");
const inventoryCatalogStatBrands = document.getElementById("inventoryCatalogStatBrands");
const inventoryCatalogStatus = document.getElementById("inventoryCatalogStatus");
const inventoryCatalogSyncStatus = document.getElementById("inventoryCatalogSyncStatus");
const inventoryCatalogRows = document.getElementById("inventoryCatalogRows");
const inventoryCatalogPageStatus = document.getElementById("inventoryCatalogPageStatus");
const inventoryCatalogPreviousButton = document.getElementById("inventoryCatalogPrevious");
const inventoryCatalogNextButton = document.getElementById("inventoryCatalogNext");
const addInventoryCatalogEntryButton = document.getElementById("addInventoryCatalogEntry");
const inventoryCatalogActionsHeader = document.querySelector(".catalog-artifact-table-wrap th:last-child");
const inventoryCatalogDetail = document.getElementById("inventoryCatalogDetail");
const inventoryCatalogDetailCode = document.getElementById("inventoryCatalogDetailCode");
const inventoryCatalogDetailDescription = document.getElementById("inventoryCatalogDetailDescription");
const inventoryCatalogDetailCategory = document.getElementById("inventoryCatalogDetailCategory");
const inventoryCatalogDetailBrand = document.getElementById("inventoryCatalogDetailBrand");
const inventoryCatalogDetailCost = document.getElementById("inventoryCatalogDetailCost");
const inventoryCatalogDetailPrice = document.getElementById("inventoryCatalogDetailPrice");
const inventoryCatalogDetailEdit = document.getElementById("inventoryCatalogDetailEdit");
const inventoryCatalogEditor = document.getElementById("inventoryCatalogEditor");
const inventoryCatalogEditorForm = document.getElementById("inventoryCatalogEditorForm");
const inventoryCatalogEditorTitle = document.getElementById("inventoryCatalogEditorTitle");
const inventoryCatalogEditorCode = document.getElementById("inventoryCatalogEditorCode");
const inventoryCatalogEditorDescription = document.getElementById("inventoryCatalogEditorDescription");
const inventoryCatalogEditorCategory = document.getElementById("inventoryCatalogEditorCategory");
const inventoryCatalogEditorBrand = document.getElementById("inventoryCatalogEditorBrand");
const inventoryCatalogEditorCost = document.getElementById("inventoryCatalogEditorCost");
const inventoryCatalogEditorPrice = document.getElementById("inventoryCatalogEditorPrice");
const inventoryCatalogExcelInput = document.getElementById("inventoryCatalogExcelInput");
const inventoryCatalogImportButton = document.getElementById("inventoryCatalogImportButton");
const inventoryCatalogExportButton = document.getElementById("inventoryCatalogExportButton");
const inventoryCatalogClearButton = document.getElementById("inventoryCatalogClearButton");
const inventoryCatalogEditorStatus = document.getElementById("inventoryCatalogEditorStatus");
const saveInventoryCatalogEntryButton = document.getElementById("saveInventoryCatalogEntry");
const inventoryReportForm = document.getElementById("inventoryReportForm");
const inventoryReportsActionsHeader = document.getElementById("inventoryReportsActionsHeader");
const saveInventoryReportButton = document.getElementById("saveInventoryReport");
const cancelInventoryReportEditButton = document.getElementById("cancelInventoryReportEdit");
const inventoryBarcode = document.getElementById("inventoryBarcode");
const inventoryBarcodeSuggestions = document.getElementById("inventoryBarcodeSuggestions");
const inventoryDescription = document.getElementById("inventoryDescription");
const inventoryCategory = document.getElementById("inventoryCategory");
const inventoryBrand = document.getElementById("inventoryBrand");
const inventoryQuantity = document.getElementById("inventoryQuantity");
const inventoryReason = document.getElementById("inventoryReason");
const inventorySolution = document.getElementById("inventorySolution");
const inventoryStatus = document.getElementById("inventoryStatus");
const inventoryReportsRows = document.getElementById("inventoryReportsRows");
const inventorySearch = document.getElementById("inventorySearch");
const giftSetSlowMoveForm = document.getElementById("giftSetSlowMoveForm");
const giftSetReportDate = document.getElementById("giftSetReportDate");
const giftSetReportBranch = document.getElementById("giftSetReportBranch");
const giftSetReportPreparedBy = document.getElementById("giftSetReportPreparedBy");
const giftSetReportNote = document.getElementById("giftSetReportNote");
const giftSetSlowMoveRows = document.getElementById("giftSetSlowMoveRows");
const giftSetSlowMoveStatus = document.getElementById("giftSetSlowMoveStatus");
const stockAlertsStatus = document.getElementById("stockAlertsStatus");
const stockAlertSummary = document.getElementById("stockAlertSummary");
const stockAlertList = document.getElementById("stockAlertList");
const stockWithdrawalStatus = document.getElementById("stockWithdrawalStatus");
const stockWithdrawalForm = document.getElementById("stockWithdrawalForm");
const stockWithdrawalType = document.getElementById("stockWithdrawalType");
const stockWithdrawalBarcode = document.getElementById("stockWithdrawalBarcode");
const stockWithdrawalDescription = document.getElementById("stockWithdrawalDescription");
const stockWithdrawalQuantity = document.getElementById("stockWithdrawalQuantity");
const stockWithdrawalNote = document.getElementById("stockWithdrawalNote");
const saveStockWithdrawalButton = document.getElementById("saveStockWithdrawal");
const cancelStockWithdrawalEditButton = document.getElementById("cancelStockWithdrawalEdit");
const stockWithdrawalSearch = document.getElementById("stockWithdrawalSearch");
const stockWithdrawalTypeFilter = document.getElementById("stockWithdrawalTypeFilter");
const stockWithdrawalSummary = document.getElementById("stockWithdrawalSummary");
const stockWithdrawalList = document.getElementById("stockWithdrawalList");
const stockExpiryNoticeDays = document.getElementById("stockExpiryNoticeDays");
const stockExpiryNoticeStatus = document.getElementById("stockExpiryNoticeStatus");
const stockAdminEditor = document.getElementById("stockAdminEditor");
const stockAdminStatus = document.getElementById("stockAdminStatus");
const stockInventoryForm = document.getElementById("stockInventoryForm");
const stockProductSelect = document.getElementById("stockProductSelect");
const stockBarcode = document.getElementById("stockBarcode");
const stockProductName = document.getElementById("stockProductName");
const stockProductCategory = document.getElementById("stockProductCategory");
const stockProductBrand = document.getElementById("stockProductBrand");
const stockMinimumQuantity = document.getElementById("stockMinimumQuantity");
const stockBatchQuantity = document.getElementById("stockBatchQuantity");
const stockExpiryDate = document.getElementById("stockExpiryDate");
const saveStockBatchButton = document.getElementById("saveStockBatch");
const cancelStockBatchEditButton = document.getElementById("cancelStockBatchEdit");
const stockAdminList = document.getElementById("stockAdminList");
const scanInventoryBarcodeButton = document.getElementById("scanInventoryBarcode");
const inventoryScannerDialog = document.getElementById("inventoryScannerDialog");
const inventoryScannerStatus = document.getElementById("inventoryScannerStatus");
const inventorySupabaseConfig = window.inventorySupabaseConfig || {};
const inventoryStorageKey = "inventory_reports";
const stockInventoryStorageKey = "stock_inventory_document";
const stockWithdrawalsStorageKey = "stock_inventory_withdrawals";
const inventoryCatalogStorageKey = "inventory_product_catalog";
const stockExpiryNoticeStorageKey = "dragon-calculator-stock-expiry-notice-days-v1";
const defaultStockExpiryNoticeDays = 7;
let inventoryReports = [];
let inventoryReportBeingEdited = null;
let inventoryReportSaveInProgress = false;
let stockInventoryDocument = { items: [] };
let stockInventoryDocumentLoaded = false;
let stockInventoryLoadPromise = null;
let stockInventorySaveInProgress = false;
let stockInventoryStatusKey = "stockAlertsLoading";
let stockWithdrawals = [];
let stockWithdrawalsStatusKey = "";
let stockWithdrawalSaveInProgress = false;
let stockWithdrawalBeingEdited = null;
let stockAdminStatusKey = "";
let stockExpiryNoticeStatusKey = "";
let stockBatchBeingEdited = null;
let inventoryProductCatalogPromise;
let inventoryCatalogOverridesPromise = null;
let inventoryCatalogOverrides = new Map();
let inventoryCatalogOverridesLoadError = false;
let inventoryCatalogSyncErrorKey = "inventoryCatalogSyncError";
let inventoryCatalogEntryBeingEdited = null;
let inventoryCatalogSaveInProgress = false;
let inventoryCatalogEntries = [];
let inventoryCatalogPage = 0;
const inventoryCatalogPageSize = 50;
let inventoryProductDetailsCode = "";
let inventoryBarcodeSuggestionRequest = 0;
let inventoryScannerLibraryPromise;
let inventoryScannerLibraryIsLoading = false;
let inventoryBarcodeScanner;
let inventoryScannerIsStarting = false;
let inventoryScannerStopRequested = false;
let inventoryScannerStopPromise;
const openCompanyCategoryDialogButton = document.getElementById("openCompanyCategoryDialog");
const companyCategoryDialog = document.getElementById("companyCategoryDialog");
const closeCompanyCategoryDialogButton = document.getElementById("closeCompanyCategoryDialog");
const companyCategoryHeading = document.getElementById("companyCategoryHeading");
const companyTypeColumnHeader = document.getElementById("companyTypeColumnHeader");
const companyMilkPowderNote = document.getElementById("companyMilkPowderNote");
const companyCategoryOptions = document.querySelectorAll(".company-category-option");
const companyConditionSearch = document.getElementById("companyConditionSearch");
const companySearchStatus = document.getElementById("companySearchStatus");
const companyConditionsRows = document.getElementById("companyConditionsRows");
const companyConditionsTableWrap = document.querySelector(".stock-feature-detail .company-conditions-table-wrap");
const roleDialog = document.getElementById("roleDialog");
const roleChoices = document.getElementById("roleChoices");
const regularUserButton = document.getElementById("regularUserButton");
const adminUserButton = document.getElementById("adminUserButton");
const adminHoverLottie = document.getElementById("adminHoverLottie");
const adminHoverVideo = document.getElementById("adminHoverVideo");
const roleStatus = document.getElementById("roleStatus");
const adminPasswordSetupDialog = document.getElementById("adminPasswordSetupDialog");
const adminPasswordSetupForm = document.getElementById("adminPasswordSetupForm");
const adminNewPassword = document.getElementById("adminNewPassword");
const adminConfirmPassword = document.getElementById("adminConfirmPassword");
const adminPasswordSetupStatus = document.getElementById("adminPasswordSetupStatus");
const adminPasswordSetupSubmit = document.getElementById("adminPasswordSetupSubmit");
const adminPasswordChangeDialog = document.getElementById("adminPasswordChangeDialog");
const adminPasswordChangeForm = document.getElementById("adminPasswordChangeForm");
const adminCurrentPassword = document.getElementById("adminCurrentPassword");
const adminChangedPassword = document.getElementById("adminChangedPassword");
const adminConfirmChangedPassword = document.getElementById("adminConfirmChangedPassword");
const adminPasswordChangeStatus = document.getElementById("adminPasswordChangeStatus");
const adminPasswordChangeSubmit = document.getElementById("adminPasswordChangeSubmit");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminUsername = document.getElementById("adminUsername");
const adminPassword = document.getElementById("adminPassword");
const adminPasswordToggle = document.getElementById("adminPasswordToggle");
const adminLoginStatus = document.getElementById("adminLoginStatus");
const adminLoginSubmit = document.getElementById("adminLoginSubmit");
const normalLoginForm = document.getElementById("normalLoginForm");
const normalName = document.getElementById("normalName");
const normalPassword = document.getElementById("normalPassword");
const normalPasswordToggle = document.getElementById("normalPasswordToggle");
const normalLoginStatus = document.getElementById("normalLoginStatus");
const normalLoginSubmit = document.getElementById("normalLoginSubmit");
const normalLoginRequestSubmit = document.getElementById("normalLoginRequestSubmit");
const normalBackToRoleChoices = document.getElementById("normalBackToRoleChoices");
const userManagementDialog = document.getElementById("userManagementDialog");
const userManagementCreateForm = document.getElementById("userManagementCreateForm");
const userManagementStatus = document.getElementById("userManagementStatus");
const userManagementList = document.getElementById("userManagementList");
const userPasswordResetDialog = document.getElementById("userPasswordResetDialog");
const userPasswordResetForm = document.getElementById("userPasswordResetForm");
const userPasswordResetStatus = document.getElementById("userPasswordResetStatus");
let userManagementResetTarget = null;
const loginRequestsStatus = document.getElementById("loginRequestsStatus");
const loginRequestsList = document.getElementById("loginRequestsList");
const addCompanyConditionButton = document.getElementById("addCompanyConditionButton");
const companyAdminStatus = document.getElementById("companyAdminStatus");
const companyActionsColumnHeader = document.getElementById("companyActionsColumnHeader");
const companyConditionEditor = document.getElementById("companyConditionEditor");
const companyConditionEditorForm = document.getElementById("companyConditionEditorForm");
const companyEditorGroup = document.getElementById("companyEditorGroup");
const companyEditorTypeField = document.getElementById("companyEditorTypeField");
const companyEditorType = document.getElementById("companyEditorType");
const companyEditorBrand = document.getElementById("companyEditorBrand");
const companyEditorExpiry = document.getElementById("companyEditorExpiry");
const companyEditorCondition = document.getElementById("companyEditorCondition");
const companyEditorNote = document.getElementById("companyEditorNote");
const companyEditorHighlight = document.getElementById("companyEditorHighlight");
const companyEditorStatus = document.getElementById("companyEditorStatus");
const adminSessionStorageKey = "dragon-calculator-admin-session-v1";
const normalSessionStorageKey = "dragon-calculator-normal-session-v1";
let currentUserRole = "viewer";
let adminSession = null;
let normalSession = null;
let feedbackAuthSession = null;
let feedbackSubmissions = [];
let feedbackSelectedSubmission = null;
let feedbackActiveView = "submit";
let feedbackIsSubmitting = false;
let feedbackIsLoading = false;
let feedbackHistoryRequestId = 0;
let feedbackNotificationRows = [];
let feedbackNotificationLoadPromise = null;
let feedbackNotificationRequestId = 0;
let feedbackNotificationUnreadCount = 0;
let adminPasswordSetupSession = null;
const adminFeedbackPageSize = 20;
let adminFeedbackDashboardReturnState = null;
let adminFeedbackDashboardView = "overview";
let adminStorageRequestId = 0;
let adminFeedbackCurrentPage = 1;
let adminFeedbackTotalCount = 0;
let adminFeedbackRows = [];
let adminFeedbackSelectedRecord = null;
let adminFeedbackPendingAction = null;
let adminFeedbackActionInProgress = false;
let adminFeedbackSearchTimer = null;
let adminFeedbackRequestId = 0;
let expGuideBlocks = defaultExpGuideBlocks.map((block) => ({ ...block }));
let expGuideEditorDraft = [];
let expGuideDocumentLoaded = false;
let expGuideLoadPromise = null;
let expGuideSaveInProgress = false;
let companyConditionsDocument = null;
let companyConditionsDocumentLoaded = false;
let companyConditionBeingEdited = null;
const companyConditions = [
  ["A2 Milk Powder", "7.5", 6],
  ["APLUS", "7.5", 6],
  ["Abbot (Similac + Glucerna+ Isomil+Pediasure+Ensure)", "4.5", 3],
  ["Anlene", "7.5", 6],
  ["Aptamil", "4.5", 3],
  ["Alula", "7.5", 6],
  ["Black More", "7.5", 6],
  ["Bellamy's", "11", null, "alert"],
  ["Baby Bio", "11", null, "warning"],
  ["Balactan", "7.5", 6],
  ["Mamilac", "7.5", 6],
  ["Danalac Goat Milk", "7.5", 6],
  ["Dana Milk", "7.5", 6],
  ["Danalac Gold", "7.5", 6],
  ["Danalac Standard", "7.5", 6],
  ["Dumex", "4.5", 3],
  ["Enfagrow Singapore", "10", null, "warning"],
  ["Enfagrow Thailand (Mega)", "5.5", 4],
  ["Enfagrow USA", "5", null],
  ["Enfamil USA", "5", null],
  ["En-Lac", "11.5", 10],
  ["France Bebe (ប្រភេទធម្មតា) ", "4.5", 3, "alert"],
  ["France Bebe Premium", "4.5", 3],
  ["France Bebe Bio", "4.5", 3, "alert"],
  ["France Lait", "4.5", 3],
  ["Gaulac", "7.5", 6],
  ["Guigoz (Product France)", "8", null, "warning"],
  ["Nature One", "7.5", 6],
  ["Grow Plus", "8.5", 7],
  ["Hey Care", "7.5", 6],
  ["Kabrita", "5.5", 4],
  ["Leben", "10", null, "warning"],
  ["Natalplex", "7.5", 6],
  ["Neolact", "7.5", 6],
  ["Nestle Lactogent", "4.5", 3],
  ["Nestle Nan", "4.5", 3],
  ["Oli6", "7.5", 6],
  ["BTNATURE", "7.5", 6],
  ["Nutrigold", "5.5", 4],
  ["Pronuben", "11.5", 10],
  ["Physiolac", "12", null, "warning"],
  ["Physiolac Mum", "10", null],
  ["Picot", "7.5", 6],
  ["Primavita", "11.5", 10],
  ["Modilac", "7.5", 6],
  ["Meiji", "7.5", 6],
  ["Meiji (RakuRaku Cube)", "4.5", 3],
  ["Regilait", "4.5", 3],
  ["Royal Premium Gold", "7.5", 6],
  ["Bubs", "7.5", 6],
  ["S-26 (Singapore)", "3.5", 2],
  ["Similac (USA)", "10", null, "warning"],
  ["Star Grow", "4.5", 3],
  ["USA Product New", "8", null, "warning"],
  ["Oz Farm", "7.5", 6],
  ["MEGMILK", "7.5", 6, "alert"],
  ["Maeil", "7.5", 6, "alert"],
  ["XO", "4.5", 3]
];
const companyFreshMilkConditions = [
  ["Angkor Milk", "4.5ខែឡើង", "មិនប្តូរ"],
  ["Anmum", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["Abbot (Similac Fresh Milk)", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["A2", "2ខែឡើង", "មិនប្តូរ", "warning"],
  ["A2 USA(130979)", "2ខែឡើង", "មិនប្តូរ", "alert"],
  ["Kirkland", "2ខែឡើង", "មិនប្តូរ", "alert"],
  ["Aptamil", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["Able Farm", "4.5ខែឡើង", "ដូរមុន Expire 3ខែ"],
  ["Australia's own", "4.5ខែឡើង", "ដូរមុន Expire 3ខែ"],
  ["Challenge", "", "", "warning"],
  ["Baby Bio", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Bambix", "4.5ខែឡើង", "ដូរមុន Expire 3ខែ"],
  ["Blue Diamond", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Chock Chai", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Chock Chai", "4.5ខែឡើង", "ដូរមុន Expire 3ខែ"],
  ["Cowhead", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["Dumex", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["Dumex Dugro", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["Dumex Hi-Q", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["Dumex Super Gold", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["Dutch Mill", "3.5ខែឡើង", "ដូរមុន Expire 2ខែ"],
  ["Ensure (USA)", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["fortilia", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["Abbot (Ensure, Glucerna, Pediasure)", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["Enfagrow (ទឹកដោះគោថៃ) ", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["Enfagrow USA (ទឹកដោះគោអាមេរិក) ", "6ខែឡើង", "មិនប្តូរ", "warning"],
  ["Guigoz", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["Gud", "4.5ខែឡើង", "ដូរមុន Expire 3ខែ"],
  ["Indomilk", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ", "success"],
  ["Star Grow", "1.5ខែឡើង", "ប្តូរ 1ខែ"],
  ["Kirisu", "10ថ្ងៃ", "មិនប្តូរ"],
  ["So Natural", "4.5ខែឡើង", "ដូរមុន Expire 3ខែ"],
  ["Marigold", "4.5ខែឡើង", "ដូរមុន Expire 3ខែ"],
  ["Magnolia", "3.5ខែឡើង", "ដូរមុន Expire 2ខែ"],
  ["Matilia", "4ខែឡើង", "មិនប្តូរ"],
  ["Nestle (Milo)", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["Nestle (គោឆៅ)", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Nestle (នាងចម)", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Nestle Lactogent", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["Pediasure (USA)", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["Pediasure (Singapore)", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["Promess", "4.5ខែឡើង", "ដូរមុន Expire 3ខែ"],
  ["Devondale", "3.5ខែឡើង", "ប្តូរ 2ខែ"],
  ["Dana Milk", "2.5ខែឡើង", "ប្តូរ 1ខែ", "alert"],
  ["Varna", "8.5ខែឡើង", "មិនប្តូរ"],
  ["Maeil", "1ខែឡើង", "ប្តូរ 14ថ្ងៃ"],
  ["S-26 Thailand", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["Lactimel", "4.5ខែឡើង", "ដូរមុន Expire 3ខែ"],
  ["Farm Fresh (minifood trading)", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["Farm Fresh (Meiji)", "3.5ខែឡើង", "ប្តូរ 2ខែ"],
  ["DAESANG", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["Goodday milk", "4.5ខែឡើង", "ដូរមុន Expire 3ខែ"],
  ["Living Planet", "5ខែឡើង", "មិនប្តូរ"],
  ["Meiji MeiBalance", "3.5ខែឡើង", "ប្តូរ 2ខែ"],
  ["NutiMilk", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["Arla", "4ខែឡើង", "មិនប្តូរ"],
  ["KINNS Dairy", "4.5ខែឡើង", "ដូរមុន Expire 3ខែ"],
  ["Kikkoman", "6ខែឡើង", "មិនប្តូរ", "alert"],
  ["Farm Fresh", "4.5ខែឡើង", "ប្តូរ 3ខែ", "alert"],
  ["Oatly", "4.5ខែឡើង", "ប្តូរ 3ខែ", "alert"],
  ["Meadow Fresh", "4.5ខែឡើង", "ប្តូរ 3ខែ", "alert"],
  ["Ultra Milk", "4ខែឡើង", "មិនប្តូរ", "alert"],
  ["KIN A2", "40ថ្ងៃឡើង", "ប្តូរ 5ថ្ងៃ", "alert"],
  ["PURE HARVEST", "5ខែឡើង", "មិនប្តូរ", "alert"],
  ["THAI-DENMARK", "3ខែឡើង", "មិនប្តូរ", "warning"]
];
const companyBabyDiaperConditions = [
  ["Amico", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["BC Product", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Baby Love", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Bambo", "៣.៥ខែឡើង", "ប្តូរមុន Expire ២ខែ"],
  ["BestDRY", "៥.៥ខែឡើង", "ប្តូរមុន Expire ៤ខែ"],
  ["Bobby", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Mokomori", "៤.៥ខែឡើង", "ប្តូរមុន Expire ៣ខែ"],
  ["Bippi", "១៣ខែឡើង", "ប្តូរមុន Expire ១២ខែ"],
  ["Bangbyki", "៥.៥ខែឡើង", "ប្តូរមុន Expire ៣ខែ"],
  ["Drypers", "៥.៥ខែឡើង", "ប្តូរមុន Expire ៣ខែ"],
  ["Daddy Cares", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Elibell", "៥.៥ខែឡើង", "ប្តូរមុន Expire ៤ខែ"],
  ["Hiya", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Moony", "៧.៥ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["ECOBOOM", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Goon", "៨.៥ខែឡើង", "ប្តូរមុន Expire ៧ខែ"],
  ["Huggies", "៤.៥ខែឡើង", "ប្តូរមុន Expire ៣ខែ"],
  ["Huggies (USA)", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["JUJU & PONY", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Cori Cori", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Little One", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Mamy Poko", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Smart Angel", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Merries", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["MOBY", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Nomeo", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Pampers Nappy USA", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Pampers Japan", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Poki Poki", "១ឆ្នាំឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Unidry", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Whoopee", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["K-Free", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ", "alert"],
  ["Yuniku", "៥.៥ខែឡើង", "ប្តូរមុន Expire ៣ខែ"]
];
const companyAdultDiaperConditions = [
  ["ABENA", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["ARBI-Flex", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Caryn", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Certainty", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Lifree", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Sun Mate", "១ឆ្នាំឡើង", "ប្តូរ"]
];
const companyBabyWipeConditions = [
  ["BC Product", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Pura", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ", "alert"],
  ["nufresh", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ", "alert"],
  ["Bambo", "៧.៥ខែឡើង", "ប្តូរមុន Expire ២ខែ"],
  ["Bippi", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Bangbyki", "៥.៥ខែឡើង", "ប្តូរមុន Expire ៣ខែ"],
  ["Biocher", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Biolane", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Dr Brown's", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Abena", "៣.៥ខែឡើង", "ប្តូរមុន Expire ២ខែ"],
  ["Ecoboom", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Huggies (USA)", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Johnson's (Local)", "៣.៥ខែឡើង", "មិនប្តូរ", "warning"],
  ["K-Mom", "៥.៥ខែឡើង", "ប្តូរមុន Expire ៤ខែ"],
  ["Klorane", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Kirkland", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Ohany", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Baby Love", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Lamoon", "16ខែឡើង", "មិនប្តូរ"],
  ["Little One", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Little Me", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Jackie", "១២.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Smart Angel", "១ឆ្នាំឡើង", "មិនប្តូរ"],
  ["Mamy Poko", "14ខែឡើង", "មិនប្តូរ"],
  ["Moko Mori", "៥.៥ខែឡើង", "ប្តូរមុន Expire ៣ខែ"],
  ["KOKOFIT", "២.៥ខែឡើង", "ប្តូរ ១ខែ"],
  ["Moby", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Nomeo", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Pampers Wipe USA", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Pampers Wipe Japan", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Japan Product", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["GOONGBE", "20ខែឡើង", "ប្តូរមុន Expire 18ខែ"],
  ["Parent's Choice", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Pigeon", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["JUJU&PONY", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Pureen", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["SaintAmand", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Wibbie", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Kangaroo Mommy", "១៣.៥ខែឡើង", "ប្តូរមុន Expire ១២ខែ"],
  ["Disney ZOOTOPIA", "12ខែឡើង", "មិនប្តូរ"],
  ["Disney MICKEY", "12ខែឡើង", "មិនប្តូរ"],
  ["Unidry", "12ខែឡើង", "មិនប្តូរ", "alert"],
  ["Bebesup", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["TrioCare", "9.5ខែឡើង", "ប្តូរមុន Expire 8ខែ"],
  ["Yuniku", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"]
];
const companyTissueConditions = [
  ["BC Product", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Cellox", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Comfy", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Moby", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Scott", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Kapbaah", "4.5ខែឡើង", "ប្តូរមុន 3ខែ"],
  ["Keepo", "អស់មុនលក់", "អត់ប្តូរ"],
  ["Nomeo", "អស់មុនលក់", "អត់ប្តូរ"],
  ["Vinda", "7.5ខែឡើង", "ប្តូរមុន 6ខែ"],
  ["Kleenex", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Little One", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["USA Product New", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Vatey Tissue", "១ឆ្នាំឡើង", "ប្តូរមុន 6ខែ"],
  ["Pura", "7.5ខែឡើង", "ប្តូរមុន 6ខែ"],
  ["ABENA", "7.5ខែឡើង", "ប្តូរមុន 6ខែ"],
  ["Tessa", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"]
];
const companyFoodSpecialConditions = [
  ["KinA2", "4ខែឡើង", "ប្តូរមុន Expire 3ខែ", "alert"]
];
const companyFoodYogurtConditions = [
  ["Geber", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Angkor Milk", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Milkana", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Elle & Vire", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Bubs", "៤.៥ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Well & Good", "៦ខែឡើង", "មិនប្តូរ", "warning"],
  ["Yabon", "៤.៥ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Ella's", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Home & Kids", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Piccolo", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Nestle", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Happy Baby", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Happi Sippi", "២.៥ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["cheeki monki", "៣.៥ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Bledina", "២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Little Bio", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Dutchie", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["France Bebe Bio", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Baby Bio", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Only Organic", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["USA Product New", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Arla Natural Yogurt", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Ivenet", "២.៥ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Indomilk", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ", "success"],
  ["កូនប៉ូវ (Yogurt ស្ងួត)", "6ខែឡើង", "មិនប្តូរ", "alert"],
  ["កូនប៉ូវ (Fresh Yogurt)", "១-២ថ្ងៃ (ក្រោយថ្ងៃផលិត)", "មិនប្តូរ", "alert"],
  ["Babychan", "៦ខែឡើង", "មិនប្តូរ"],
  ["Milna", "៦ខែឡើង", "មិនប្តូរ", "warning"]
];
const companyFoodPorridgeConditions = [
  ["បបរមាតា", "4ខែឡើង", "ប្តូរមុនExpire 3ខែ", "alert"],
  ["Gerber", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["PICNIC BABY", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Bubs", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Ryohin", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Ivenet", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Pigeon Product Japan", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Happy Baby", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Bledina", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["France Bebe Bio", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Babychan", "៦ខែឡើង", "មិនប្តូរ", "alert"],
  ["Babyyum", "៦ខែឡើង", "មិនប្តូរ", "alert"],
  ["Baby Bio", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["USA Product New", "២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Japan Product", "៦ខែឡើង", "មិនប្តូរ", "warning"],
  ["cheeki monki", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Little Bio", "4.5ខែឡើង", "ប្តូរមុន Expire 4ខែ"],
  ["KhmerngChhlat", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Maeil", "2.5ខែឡើង", "45ថ្ងៃ"]
];
const companyFoodCerealConditions = [
  ["Baby’s Hungry", "2ខែឡើង", "មិនប្តូរ", "alert"],
  ["Baby Bio", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["BRUGGEN", "2.5ខែឡើង", "45ថ្ងៃ"],
  ["BABY NATURA", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Bubs", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Knorr", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["BEBE FOOD KOREA", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Maeil", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Nobi Nobi", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Cow & Gate", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Danalac", "7ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Promina", "4ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["ក្មេងឆ្លាតបបរគ្រប់គ្រឿង", "៤.៥ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["EIYO", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Gerber", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Honilac", "4ខែឡើង", "ប្តូរមុន Expire 4ខែ"],
  ["Little Bio", "4ខែឡើង", "ប្តូរមុន Expire 4ខែ"],
  ["Milna", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Mr & Mrs", "3ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Nestle Cerelac", "4ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Temmy's", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["POST", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["Ivenet", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Gompyo", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["KP green Food", "3ខែឡើង", "ប្តូរមុន Expire 2ខែ", "alert"],
  ["Wakodo", "4ខែឡើង", "ប្តូរមុន Expire 3ខែ"]
];
const companyFoodNoodleConditions = [
  ["Baby’s Hungry", "១ឆ្នាំឡើង", "មិនប្តូរ", "alert"],
  ["Noodle Mama", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Noodle Wai wai", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Enaak", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["7Select", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Nongshim", "4ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["cheeki monki", "3ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Basraq Pororo", "3ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Ryohin", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Love Earth", "2ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Noodle Korean", "4ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Nissin", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["Japan Product", "៧ខែឡើង", "មិនប្តូរ", "warning"],
  ["Babychan", "១ឆ្នាំឡើង", "មិនប្តូរ"],
  ["Bebest", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["TOKYO", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Noodle Little Cook", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"]
];
const companyFoodBabyFoodConditions = [
  ["Japan Product", "៧ខែឡើង", "មិនប្តូរ", "warning"],
  ["Love Earth", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Pigeon Product Japan", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Ryohin", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["KPgreenfood", "3ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["GOMPYO (Hot Cake, Souffle Pancake)", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["QBB Cheese Dessert", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Ivenet", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Bebest", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Daesang", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"]
];
const companyFoodSaltConditions = [
  ["Babywum", "9ខែឡើង", "មិនប្តូរ", "alert"],
  ["Baby’s Hungry", "9ខែឡើង", "មិនប្តូរ", "alert"],
  ["THYDA", "4ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["KREUNG HLOUNG SABARA", "4ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Ivenet", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["AJINOMOTO", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["USA Product New", "៧ខែឡើង", "មិនប្តូរ", "warning"]
];
const companyFoodOliveConditions = [
  ["Cobram", "7ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Azure", "7ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["AJINOMOTO", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Bertoli", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ", "alert"],
  ["Carbonel", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ", "alert"],
  ["Nisshin", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Nisshin (Ouch Chankakada)", "7ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
  ["Showa", "7ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
  ["Dongwon", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ", "alert"],
  ["Sajo", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ", "alert"],
  ["Olive 1629", "7ខែឡើង", "ប្តូរមុន Expire 6ខែ"]
];
const companyFoodGeneralConditions = [
  ["Able Farm", "4ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["OREO", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["BOURBON", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["RIBON-STICK JELLY", "2ខែឡើង", "មិនប្តូរ", "warning"],
  ["EIVA", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["ANBER", "2ខែឡើង", "មិនប្តូរ", "warning"],
  ["KIDs&MAMA", "2ខែឡើង", "មិនប្តូរ", "warning"],
  ["Bingo (Seaweed)", "5ខែឡើង", "មិនប្តូរ"],
  ["Wando (Seaweed)", "5ខែឡើង", "មិនប្តូរ"],
  ["Loeng Manut", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["GYOMU Pure Honey", "4ខែឡើង", "មិនប្តូរ"],
  ["PURE HARVEST", "5ខែឡើង", "មិនប្តូរ", "alert"],
  ["Tiral", "4ខែឡើង", "មិនប្តូរ", "alert"],
  ["Frutia", "4ខែឡើង", "មិនប្តូរ", "alert"],
  ["Caplico", "4ខែឡើង", "មិនប្តូរ", "alert"],
  ["GINBIS", "4ខែឡើង", "មិនប្តូរ", "alert"],
  ["Trolli", "4ខែឡើង", "មិនប្តូរ", "alert"],
  ["Gummy's", "4ខែឡើង", "មិនប្តូរ", "alert"],
  ["ម្សៅត្រីល្អិត", "៣.៥ខែឡើង", "ប្តូរមុន Expire 2ខែ"]
];
const companySnackConditions = [
  ["BABY FARM", "6ខែឡើង", "មិនប្តូរ"],
  ["Bebest(Korean Products Imported Vietnam.)", "3ខែឡើង", "មិនប្តូរ"],
  ["Kwang Cheon Kim(Korean Products Imported Vietnam.)", "6ខែឡើង", "មិនប្តូរ"],
  ["Tip Top", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["DRAGONFLY", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["DDM", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ", "alert"],
  ["Apple Monkey", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["BEBEFOOD KOREA", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Baby Bites", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["BABY NATURA", "5.5ខែឡើង", "ប្តូរមុន Expire 4ខែ"],
  ["Bambix", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Little Bio", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Promina", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Promina (puff)", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Bebest(Prime Products)", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["HAITAI", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["kin's", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Barilla", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["KOKIRI", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Baby Bio", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Bledina", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Creamy Filled", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Disney", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Well & Good", "6ខែឡើង", "មិនប្តូរ", "warning"],
  ["7Eleven", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Nestle (សៀកលី)", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["PICK ME", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["KILIN", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["bibigo", "4ខែឡើង", "មិនប្តូរ"],
  ["Babe dang", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["SOLO", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Manjun", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Deli Foods", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["iLDONG", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Nobi Nobi", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Dr.Nature", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Kemy", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["OCHO BING", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Ryohin", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Pigeon Product Japan", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Gerber", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Greenday", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Happy Baby", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["LyLy Snack", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Honilac", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Kellogg’s", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Kraft", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Milna", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Mister Potato", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["ivenet Bebe", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Fullo", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Nestle", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["OREO", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["OREO (Japan-Baby Mart Items)", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Only Organic", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["PRETZ", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Pocky", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Monde", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ", "alert"],
  ["Temmy's", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Wakodo", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Maeil", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["M&M", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["AFC", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Tao kae noi", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["France Bebe Bio", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Big C", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Creamity", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Danisa", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Julie's", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Japan Product", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["LEXUS", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["PRAN", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Top", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Nabati", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["TABERU", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Loacker", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Solite", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Meiji", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Mister Potato", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["ORION", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Pop Corn", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Roma", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["HMF", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["COLADA", "4.5ខែឡើង", "មិនប្តូរ", "warning"],
  ["LAVISH", "4.5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Shoon Fatt", "4.5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Want-Want", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["ស្នាដៃកូនខ្មែរ", "2.5ខែឡើង", "ដូរមុន Expire 1ខែ"],
  ["ឡឹង ម៉ានុត", "4.5ខែឡើង", "ដូរមុន Expire 3ខែ"],
  ["Big Roll", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Big Bang", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["WF", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["HELLO BEE BEE", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Big Sheet", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Koriko", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["PaPang", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Genji", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Jinju", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Richy", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["ivenet Bebe", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Kim&Kim", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["KWANGCHEONKIM (KCK) (Minifood Trading)", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Pringles", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["WonderTok", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ", "warning"],
  ["Sweet Monster", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ", "warning"],
  ["Binari", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Basraq Pororo", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["YBC", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["Monesco", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ", "alert"],
  ["Bourbon", "4ខែឡើង", "មិនប្តូរ", "alert"],
  ["EIWA", "4ខែឡើង", "មិនប្តូរ"],
  ["Enaak", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["GINBIS", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["HAITAI (Baby Mart)", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["MACDA", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Matsunaga", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["POST", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["KP green Food", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ", "alert"],
  ["Babychan", "6ខែឡើង", "មិនប្តូរ", "alert"],
  ["Babyyum", "6ខែឡើង", "មិនប្តូរ", "alert"],
  ["Cheeki monki", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Love Earth", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["DeeFruit", "7.5ខែឡើង", "ប្តូរ 6ខែ", "alert"],
  ["GINBIS", "4ខែឡើង", "មិនប្តូរ", "alert"],
  ["Win2", "4ខែឡើង", "មិនប្តូរ", "warning"]
];
const companyCandyConditions = [
  ["Disney", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Dairy Milk", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Trident", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Nico Nico", "2ខែឡើង", "មិនប្តូរ", "alert"],
  ["Little Bio", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Pigeon Product Japan", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Haribo", "3ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["CHEWITS", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["The Jelly Bean", "3ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Kinder", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ", "success"],
  ["Marshmallows", "3ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Milk Tablets", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["My Chewy", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Nestle", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Nestle Kitkat", "3ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Peppa Pig", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Play", "3ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["USA Product New", "5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Japan Product", "3ខែឡើង", "មិនប្តូរ", "warning"],
  ["DeeFruit", "7.5ខែឡើង", "ប្តូរ 6ខែ", "alert"],
  ["Babyyum", "6ខែឡើង", "មិនប្តូរ", "alert"],
  ["ORIHiro", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["RIBON", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["YUKIGUNI AGURI", "4ខែឡើង", "មិនប្តូរ", "warning"],
  ["Measty", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ", "alert"],
  ["Lotte ZERO", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ", "alert"],
  ["M & M", "3ខែឡើង", "ប្តូរមុន Expire 2ខែ"]
];
const companySugarConditions = [
  ["Date Me", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"]
];
const companySnackNotes = [
  ["ចំពោះទំនិញដែលមិនមាន Brand ហើយនៅក្នុង Category ទាំងអស់នេះ", "4ខែឡើង", "មិនប្តូរ"],
  ["ចំពោះទំនិញដែលមាននៅក្នុង Vendor សៀកលី (Thai Product) ទោះបីជា Brand ដូចទៅនឹងទំនិញប្តូរក៏ដោយ", "4ខែឡើង", "មិនប្តូរ"]
];
const companyInsectSpecialConditions = [
  ["naga balm", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"]
];
const companyInsectPestControlConditions = [
  ["BC Product", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Jumbo", "16ខែឡើង", "មិនប្តូរ", "warning"],
  ["Jackie", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["K-Mom", "5.5ខែឡើង", "ប្តូរមុន Expire 4ខែ"],
  ["Kindee", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Lamoon", "16ខែឡើង", "មិនប្តូរ", "warning"],
  ["Ryohin", "10ខែឡើង", "មិនប្តូរ", "warning"],
  ["OFF", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Kangaroo Mommy", "13.5ខែឡើង", "ប្តូរមុន Expire 12ខែ"],
  ["Aiaoon", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Japan Product", "10ខែឡើង", "មិនប្តូរ", "warning"],
  ["Jolly (Electric Mosquito Liquid, Spray, Patch)", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
  ["Bear", "19.5ខែឡើង", "ប្តូរមុន Expire 18ខែ"],
  ["YSP", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Biolane", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
  ["Skin Vape", "១ឆ្នាំឡើង", "មិនប្តូរ", "success"],
  ["Raid", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"]
];
const companySprayConditions = [
  ["Bath & Body Works", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Biolane", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Dove", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["SAKKIN WATER", "6ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["BDFERM", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Suave", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"]
];
const companyAirFreshenerConditions = [
  ["NEVI", "១ឆ្នាំឡើង", "មិនប្តូរ", "alert"],
  ["CleanS", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
  ["Glade", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Jackie", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Lysol", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Shent", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"]
];
const companyRollOnConditions = [
  ["Degree", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Dove", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Chicco", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Johnson's USA", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Klorane", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "success"],
  ["ABENA", "3.5ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Nivea", "16ខែឡើង", "មិនប្តូរ", "warning"],
  ["Secret", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"]
];
const companyShampooCategoryRows = [
  ["Hair Care", "សាប៊ូកក់សក់មនុស្សធំ", "Featheraqua", "៤.៥ខែឡើង", "មិនប្តូរ", "warning"],
  ["Shampoo & Conditioner", "សាប៊ូកក់សក់នឹងបន្ទន់មនុស្សធំ", "ARGANIC", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Adult Wash", "សាប៊ូដុសខ្លួនមនុស្សធំ", "Barbie", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Facial Cleansers", "ហ្វមលាងមុខ", "Clear", "16ខែឡើង", "មិនប្តូរ", "warning"],
  ["Water Hygiene", "ទឹកអនាម័យ", "Dove", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Baby Head to Toe", "សាប៊ូកក់នឹងដុសខ្លួនទារក", "Famasi", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Bady Lotion & Cream", "ប្រភេទឡេ  Oil & Cream", "Head & Shoulders", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Baby Bath", "សាប៊ូដុសខ្លួនទារក", "Nivea (Local)", "16ខែឡើង", "មិនប្តូរ", "warning"],
  ["Baby Powder", "ប្រភេទម្សៅ", "PANTENE", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Baby Hand Wash", "ប្រភេទសាប៊ូលាងដៃ", "Rejoice", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Kids Shampoo & Conditioner", "សាប៊ូកក់សក់ នឹងបន្ទន់កុមារ", "Suave", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Baby Shampoo", "ប្រភេទសាប៊ូកក់សក់ទារក", "Sunsilk", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Soap Gift Set", "ឈុតកាដូរសាប៊ូ", "TRESemme", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Laundry Care", "សាប៊ូបោកខោអាវ", "Aussie", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Floor Care", "សាប៊ូជូតឥដ្ឋ", "Babi Mild", "៨.៥ខែឡើង", "ប្តូរមុនExpire 7ខែ"],
  ["Glass Cleaner", "សាប៊ូបាញ់សម្អាតផ្សេងៗ", "D-Nee", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Liquid Cleanser", "សាប៊ូលាងដប", "Johnson's (USA)", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Dishwashing Liquid", "សាប៊ូលាងចាន", "Johnson's (Local)", "16ខែឡើង", "មិនប្តូរ", "warning"],
  ["Fabric Softener", "សាប៊ូបន្ទន់ នឹង ទឹកក្រអូប", "Kindee", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Diaper Rash", "លាបរលាកខោទឹកនោម នឹងរលាកផ្សេងៗ", "Kodomo", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"]
];
const companyShampooSkinCareRows = [
  ["SAKKIN WATER", "៤ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["Elite Baby", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["GAIA Natural Baby", "៤.៥ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["Corin de Farm", "៤.៥ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["Aiaoon", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["B'5", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"]
];
const companyShampooOtherRows = [
  ["SAKS", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Dove", "8.5ខែឡើង", "ប្តូរមុនExpire 7ខែ", "alert"],
  ["GROWNSY", "19.5ខែឡើង", "ប្តូរមុន Expire 18ខែ"],
  ["CleanS", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Organic Ground", "1ឆ្នាំឡើង", "មិនប្តូរ"],
  ["ORA", "4.5ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["ORA", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["KENZEN", "4.5ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["Mustela", "១ឆ្នាំឡើង", "មិនប្្តូរ"],
  ["MALO", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Little Me", "១ឆ្នាំឡើង", "មិនប្តូរ"],
  ["Little Bio", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Lux", "16ខែឡើង", "មិនប្តូរ"],
  ["BDM", "១ឆ្នាំឡើង", "មិនប្តូរ"],
  ["Nomieo", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Ivenet", "2.5ខែឡើង", "ប្តូរមុនExpire 1ខែ"],
  ["Eco-Soap", "4.5ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["Himalaya", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Moist Diane", "13.5ខែឡើង", "ប្តូរមុនExpire 12ខែ"],
  ["Danut", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Smart Angel", "១ឆ្នាំឡើង", "មិនប្តូរ"],
  ["LOR", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Think Nature", "4.5ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["SAAT", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["My BeBe", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["OCIIO", "4.5ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["Enfant", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["OKA", "4.5ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["EMPRESS", "4.5ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["RINS", "4.5ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["Lucky Baby", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["dmp", "13.5ខែឡើង", "ប្តូរមុនExpire 12ខែ"],
  ["Senso", "៧.៥ឆ្នាំឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Kangaroo Mommy", "13.5ខែឡើង", "ប្តូរមុនExpire 12ខែ"],
  ["Fromom", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Neutrogena", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["ecostore", "១ឆ្នាំឡើង", "មិនប្តូរ", "alert"],
  ["Mongdies", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["USA Prodcut New (Noodle &Boo...)", "១០ខែឡើង", "មិនប្តូរ", "warning"],
  ["Earth Choice", "4.5ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["OC Organic", "4.5ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["Baby Shark", "១០ខែឡើង", "មិនប្តូរ", "warning"],
  ["Besura", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Tuoori", "13.5ខែឡើង", "ប្តូរមុនExpire 12ខែ"],
  ["Chicco", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["ABENA", "3.5ខែឡើង", "ប្តូរមុនExpire 2ខែ"],
  ["Blippi", "១០ខែឡើង", "មិនប្តូរ", "warning"],
  ["Barbie", "១០ខែឡើង", "មិនប្តូរ", "warning"],
  ["Coppertone", "១០ខែឡើង", "មិនប្តូរ", "warning"],
  ["Trolls", "១០ខែឡើង", "មិនប្តូរ", "warning"],
  ["Arau", "៧.៥ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["KLEN", "៧.៥ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Pigeon Product Japan", "១០ខែឡើង", "មិនប្តូរ", "warning"],
  ["GOONGBE", "20 ខែឡើង", "ប្តូរមុនExpire 18ខែ", "info"],
  ["Somanea Lotus", "មិនមានថ្ងៃផុតកំណត់", "គិតចាប់ពីថ្ងៃបើកប្រើ 3ខែ", "info"],
  ["Pigeon", "៧.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Pigeon Product Japan", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Pureen", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Sanosan", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Life Boy", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Citra", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Fruiser", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Klorane (Nappy Cream)", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Klorane (Anti Hair Loss)", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Klorane (Dry Shampoo)", "7.5ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Protex", "៤.៥ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["Shokubutsu", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Vaseline (Men)", "16ខែឡើង", "មិនប្តូរ", "warning"],
  ["POND'S", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Biolane", "៧.៥ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Femfresh", "៤.៥ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["Bio-Oil", "៨.៥ខែឡើង", "ប្តូរមុនExpire 7ខែ"],
  ["PH Care", "៧.៥ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Saforelle", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Aveeno", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Baby Magic", "៧.៥ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Celliz", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Cetaphil", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Curash", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Drypers", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Japan Product", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["I Dore", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["K-Mom", "៥.៥ខែឡើង", "ប្តូរមុនExpire 4ខែ"],
  ["Laffair", "៤.៥ខែឡើង", "ប្តូរមុនExpire 3ខែ"],
  ["Lamoon", "16ខែឡើង", "មិនប្តូរ", "warning"],
  ["Mustela", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Noodle&Boo", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Charlie", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Aquaphor", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Baby Bee", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Babyganics", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Bath & Body Works", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Bepanthen", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Biocher", "៧.៥ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Condio", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Disney", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Avergers", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Minions", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Paw Petrol", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Spide-Man", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Troll", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["USA (Cerave)", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Clotrimazole", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Aqua", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Assured", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["BC Product", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Green Cross", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["KLEN", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["OKA", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Pipper", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Briz", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Downy", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Fineline", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Hygiene", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["PAO", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Tide", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Viso", "13ខែឡើង", "មិនប្តូរ", "warning"],
  ["Xam", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Duck", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Glade", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Whiz", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Winwow", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Jackie", "៧.៥ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["PRO", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["TEEPOL", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Toddy", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["LION", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Sunlight", "13ខែឡើង", "មិនប្តូរ", "warning"],
  ["Comfort", "8ខែឡើង", "មិនប្តូរ", "warning"],
  ["Calendula", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Desitin", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Milk Baobab", "3.5 ខែឡើង", "ប្តូរមុនExpire 2ខែ"],
  ["Sudocream", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Juju Pony (Powder, Shampoo, Cotton Bud, Oil)", "៧.៥ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Eloezy", "៧.៥ខែឡើង", "ប្តូរមុនExpire 6ខែ"],
  ["Aveeno", "១ឆ្នាំឡើង", "មិនប្តូរ"],
  ["Little me", "12 ខែឡើង", "មិនប្តូរ"],
  ["OC Naturals", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Breeze", "១ឆ្នាំឡើង", "មិនប្តូរ"],
  ["Bebesup", "2.5 ខែឡើង", "ប្តូរមុនExpire 1ខែ"],
  ["Carrie Junior", "12 ខែឡើង", "មិិនប្តូរ"],
  ["Eucerin", "១ឆ្នាំឡើង", "មិនប្តូរ"],
  ["Malizia", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Soybebe", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Ecowell", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Aishodo", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Apatheia", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Camcake", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["CICA", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Deonatulle", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Deve", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Este Quality", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["For Back", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Grace One", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Hatomugi", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Honey", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["i-SAMU", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["KUMANO", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["KAO", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["KOSE", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["KRACE", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["MASS MOLLY", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Matomage", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Meishoku", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Pelican", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["PH Care", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["p's", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Salon link", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Sana", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Senka", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Shiseido", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["StemCell", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Toami", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Tofu", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Triple", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["TSUBAKI", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Unicharm", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["YANAGIYA", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Shower Mate", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Ma Lo", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ"],
  ["Bippi", "7.5ឆ្នាំឡើង", "ប្តូរមុនExpire ៦ខែ", "alert"],
  ["យក្សា", "7.5 ខែឡើង", "ប្តូរមុនExpire ៦ខែ", "alert"],
  ["Palmolive", "៤.៥ខែឡើង", "ប្តូរមុនExpire 3ខែ"]
];
const companyShampooNoBrandRule = [
  "ទំនិញក្នុង Category ខាងលើដែលមិនមាន Brand",
  "១ឆ្នាំឡើង",
  "មិនប្តូរ"
];
const companyShampooGroups = [
  ...companyShampooCategoryRows.map(([category, type, brand, expiry, condition, highlight]) => ({
    category,
    key: "shampoo-lotion",
    type,
    rows: [[brand, expiry, condition, highlight]]
  })),
  { category: "Skin care", key: "shampoo-lotion", type: "", rows: companyShampooSkinCareRows },
  { category: "", key: "shampoo-unassigned", type: "", rows: companyShampooOtherRows }
];
const companySanitaryPadGroups = [
  {
    category: "Sanitary Pad",
    key: "sanitary-pad",
    rows: [
      ["BC Product", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
      ["UUcare", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
      ["កញ្ញា", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ", "alert"],
      ["Mera", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
      ["Libress", "៤.៥ខែឡើង", "ប្តូរមុន Expire 3ខែ (ថ្ងៃផុតកំណត់គឺ 4ឆ្នាំបន្ទាប់ពីថ្ងៃផលិត)"],
      ["Sofy", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
      ["Fify", "១ឆ្នាំឡើង", "ប្តូរមុន Expire 12ខែ"],
      ["Halen", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
      ["JUJU & PONY", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
      ["Lady Flo", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
      ["ABENA", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
      ["Cindi", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
      ["Winlon", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"]
    ]
  },
  {
    category: "Baby Pad",
    key: "baby-pad",
    rows: [
      ["BC Product", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
      ["Certainty", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
      ["Moby", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
      ["Baby Pad", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
      ["Little One", "១ឆ្នាំឡើង", "មិនប្តូរ"],
      ["Softex", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"]
    ]
  }
];
const companyDrinkConditions = [
  ["BEBE FOOD KOREA", "៦ខែឡើង", "មិនប្តូរ", "warning"],
  ["BELL", "១០ខែឡើង", "មិនប្តូរ", "warning"],
  ["GERBER", "៦ខែឡើង", "មិនប្តូរ", "warning"],
  ["USA Product New", "៦ខែឡើង", "មិនប្តូរ", "warning"],
  ["Ryohin", "៣ខែឡើង", "មិនប្តូរ", "warning"],
  ["Pigeon Product Japan", "៣ខែឡើង", "មិនប្តូរ", "warning"],
  ["Hong Soon", "7.5ខែឡើង", "ប្តូរមុន 6ខែ"],
  ["Cocomong", "៣.៥ខែឡើង", "ប្តូរមុន Expire 2ខែ"],
  ["Olle Colle", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Capri-Sun", "១ឆ្នាំឡើង", "ប្តូរមុន Expire 9ខែ"],
  ["Calpis", "៦ខែឡើង", "ប្តូរមុន 3ខែ"],
  ["Perfect Earth", "៦ខែឡើង", "ប្តូរមុន 3ខែ"],
  ["Freshy Yogurt", "7.5ខែឡើង", "ប្តូរមុន 6ខែ"],
  ["Wakodo (Local)", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Jin Soon", "7.5ខែឡើង", "ប្តូរមុន 6ខែ"],
  ["Jele Beautie", "៦ខែឡើង", "មិនប្តូរ", "warning"],
  ["Konoji", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Saint Amand", "៦ខែឡើង", "ប្តូរមុន 3ខែ"],
  ["Japan Product", "៣ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Pororo", "1.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Martinelli's", "៦ខែឡើង", "ប្តូរមុន 3ខែ"],
  ["Lotte", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["NAMYANG", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["ivenet Bebe", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["TT7", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Tipco (UNT)", "៦ខែឡើង", "មិនប្តូរ", "warning"],
  ["Olive 1629", "7.5ខែឡើង", "ប្តូរមុន 6ខែ", "alert"],
  ["Measty", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ", "alert"],
  ["Ribon", "៦ខែឡើង", "មិនប្តូរ", "warning"],
  ["Tipco (Thai)", "៦ខែឡើង", "មិនប្តូរ", "warning"]
];
const companyFeedingBottleGroups = [
  {
    category: "",
    key: "feeding-bottle-unassigned",
    rows: [
      ["ROVCO", "5ឆ្នាំឡើង", "មិនប្តូរ", "alert"],
      ["GROWNSY", "19.5ខែឡើង", "ប្តូរមុន Expire 18ខែ", "alert"]
    ]
  },
  {
    category: "គ្រប់មុខទាំងអស់លើកលែងប្រភេទសាប៊ូ",
    key: "feeding-bottle-premature",
    rows: [
      ["Avent", "4ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
      ["Pigeon", "7.5ខែឡើង", "ប្តូរមុន 6ខែ"],
      ["Simba", "4ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
      ["Natur", "2ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
      ["Lucky Baby", "7.5ខែឡើង", "ប្តូរមុន 6ខែ"],
      ["Hibee", "១ឆ្នាំឡើង", "មិនប្តូរ"],
      ["Smart Angel", "១ឆ្នាំឡើង", "មិនប្តូរ"],
      ["Mam", "2ឆ្នាំឡើង", "ប្តូរមុន 6ខែ"]
    ]
  },
  {
    category: "ប្រភេទទ្រាប់ទឹកដោះ",
    key: "feeding-bottle-starter",
    rows: [
      ["Moby", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
      ["Avent", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
      ["Little One", "១ឆ្នាំឡើង", "មិនប្តូរ"],
      ["Smart Angel", "១ឆ្នាំឡើង", "មិនប្តូរ"],
      ["Pigeon", "7.5ខែឡើង", "ប្តូរមុន 6ខែ"]
    ]
  }
];
const companyWaterConditions = [
  ["Cristaline", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Provida", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ", "alert"],
  ["Evian", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Kulen", "១២ខែឡើង", "មិនប្តូរ"],
  ["Minere", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Nestle", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Lyyon", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Mont Calm", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Mont Fleur", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Mont Clar", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["O2 Water", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Onsensui", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Oxygenizer Water", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["SaintAmand", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["SanBenedetto", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Fiji Water", "៤.៥ខែឡើង", "ប្តូរមុន Expire ៣ខែ"],
  ["V-Active", "៤.៥ខែឡើង", "ប្តូរមុន Expire ៣ខែ"],
  ["Elan", "៤.៥ខែឡើង", "ប្តូរមុន Expire ៣ខែ"],
  ["Kaiia", "៤.៥ខែឡើង", "ប្តូរមុន Expire ៣ខែ"],
  ["Vital", "៤.៥ខែឡើង", "ប្តូរមុន Expire ៣ខែ"],
  ["Vittel", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Volvic", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Volvic (កេស)", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Wakodo Water (កូដ155795)", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Wakodo Water (កូដ141750)", "២.៥ខែឡើង", "ប្តូរមុន Expire ១ខែ"],
  ["Water Love", "១២ខែឡើង", "មិនប្តូរ", "warning"],
  ["Pure Water", "៧.៥ខែឡើង", "ប្តូរមុន Expire ៦ខែ"],
  ["Pierval", "១២ខែឡើង", "មិនប្តូរ", "warning"]
];
const companyDentalHealthConditions = [
  ["SAKS", "7.5ខែឡើង", "ប្តូរមុន Expire ៦ខែ", "alert"],
  ["CleanS", "7.5ខែឡើង", "ប្តូរមុន Expire ៦ខែ", "alert"],
  ["Aquafresh", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Baybee", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["BC Product", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Close Up", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Colgate (Product Local)", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Colgate (Product USA)", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Chicco", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["CREST", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Darlie", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Dentiste", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Desensin", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Dr.Brown's", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Japan Product", "១០ខែឡើង", "មិនប្តូរ", "warning"],
  ["Kangaroo Mommy", "13.5ខែឡើង", "ប្តូរមុន Expire 12ខែ"],
  ["Pigeon Product Japan", "១០ខែឡើង", "មិនប្តូរ", "warning"],
  ["Pigeon (Company: T Depot)", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Kindee", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Kodomo", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Lamoon", "16ខែឡើង", "មិនប្តូរ"],
  ["Listerine", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Raiya", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["GOONGBE", "20ខែឡើង", "ប្តូរមុន Expire 18ខែ"],
  ["Himalaya", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["red seal", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Zettoc", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Kao", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Oras2", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["SENSODYNE", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Signal", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["The Twelve", "៦ខែឡើង", "មិនប្តូរ", "warning"],
  ["Trisa", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["VITIS", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["USA Product New", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Smart Angel", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Lion", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Super Mario", "១ឆ្នាំឡើង", "មិនប្តូរ"],
  ["Earth", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Tsubu", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["2008", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["ecostore", "១ឆ្នាំឡើង", "មិនប្តូរ"],
  ["Jordan", "១ឆ្នាំឡើង", "មិនប្តូរ", "alert"],
  ["Zymafluor", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["PORORO", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["ថ្នាំដុសធ្មេញផ្កាឈូកពីរ", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"]
];
const companyBabyFeverReliefConditions = [
  ["Klean & Kare", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["GROWNSY", "19.5ខែឡើង", "ប្តូរមុន Expire 18ខែ", "alert"],
  ["NASCLEAN", "១ឆ្នាំឡើង", "មិនប្តូរ"],
  ["Nasic Cleanse", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Physiodose", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Pigeon Product Japan", "១០ខែឡើង", "មិនប្តូរ", "warning"],
  ["Physiologica", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Aquamaris", "14ខែឡើង", "មិនប្តូរ", "warning"]
];
const companyBabyFeverReliefCoolingConditions = [
  ["naga balm", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
  ["ICY PAD", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Cool-Kid", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Cool Skin Gel", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"]
];
const companyVitaminConditions = [
  ["APPETON", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Coosea Koma", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["MK Gummy", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Aojiru Jelly", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["NAT C", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["Ivenet", "2.5ខែឡើង", "ប្តូរមុន Expire 1ខែ"],
  ["Sakkin Water", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["PEDIAKIDS", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"]
];
const companyBalmConditions = [
  ["D'TECH", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
  ["naga balm", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ", "alert"],
  ["Aktive Balm", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Alcool De Menthe", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Double Dragon", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Hysan", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Kwang Long", "16ខែឡើង", "មិនប្តូរ", "warning"],
  ["Monkey Balm", "16ខែឡើង", "មិនប្តូរ", "warning"],
  ["PO Sum", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Sing Pure", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Tiffy Rub", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Tiger Balm", "3.5ខែឡើង", "មិនប្តូរ", "warning"],
  ["Vicks", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Fromom", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"],
  ["Rukkhak", "7.5ខែឡើង", "ប្តូរមុន Expire 6ខែ"],
  ["Bear", "16.5ខែឡើង", "ប្តូរមុន Expire 18ខែ"],
  ["SdachRikReay", "4.5ខែឡើង", "ប្តូរមុន Expire 3ខែ"],
  ["ecostore", "១ឆ្នាំឡើង", "មិនប្តូរ", "alert"],
  ["Zam-Buk", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"]
];
const companyFirstAidConditions = [
  ["ទំនិញក្នុង Category First ទាំងអស់ប្រសិនជាមាន Expire ចាប់ពី១ឆ្នាំឡើងទើបទទួលយកលក់បាន", "១ឆ្នាំឡើង", "មិនប្តូរ", "warning"]
];
const wheelColors = ["#0f8790", "#5267b8", "#d18225", "#6b55a5", "#208b72", "#c64b4b"];
const originalPrice = document.getElementById("originalPrice");
const discountRate = document.getElementById("discountRate");
const discountedPrice = document.getElementById("discountedPrice");
const discountDetail = document.getElementById("discountDetail");
const discountCalculation = document.getElementById("discountCalculation");
const salesTarget = document.getElementById("salesTarget");
const actualSales = document.getElementById("actualSales");
const targetPercent = document.getElementById("targetPercent");
const targetProgress = document.getElementById("targetProgress");
const progressTrack = document.querySelector(".progress-track");
const targetDetail = document.getElementById("targetDetail");
const targetCalculation = document.getElementById("targetCalculation");
const purchasePrice = document.getElementById("purchasePrice");
const salePrice = document.getElementById("salePrice");
const profitDiscountRate = document.getElementById("profitDiscountRate");
const profitDiscountAmount = document.getElementById("profitDiscountAmount");
const profitPercentField = document.getElementById("profitPercentField");
const profitAmountField = document.getElementById("profitAmountField");
const profitDiscountModes = document.querySelectorAll('input[name="profitDiscountType"]');
const profitLossResult = document.getElementById("profitLossResult");
const profitSalePrice = document.getElementById("profitSalePrice");
const profitCalculation = document.getElementById("profitCalculation");

const moneyFormat = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2
});
const percentFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2
});

const translations = {
  km: {
    pageTitle: "Dragon Calculator | កម្មវិធីគណនាតម្លៃ និងការលក់",
    creatorName: "មួយនាទីក៏មានតម្លៃ",
    welcome: "ស្វាគមន៍",
    welcomeMessage: "សូមស្វាគមន៍មកកាន់ Dragon Calculator!",
    introCredit: "Dragon Calculator · ចលនាទន្សាយដោយ Brian Karungani · LottieFiles",
    skipIntro: "ចូលប្រើម៉ាស៊ីនគិតលេខ",
    mainLabel: "កម្មវិធីគណនាតម្លៃ និងការលក់",
    copyrightNotice: "© 2026 តោះ · Dragon Calculator",
    websiteVersionLabel: "កំណែគេហទំព័រ",
    brandTagline: "ភាពអាចទៅរួច",
    languageSelect: "ជ្រើសរើសភាសា",
    aboutButton: "អំពីកម្មវិធី",
    feedbackButton: "មតិទៅកាន់អ្នកគ្រប់គ្រង",
    feedbackTitle: "មតិត្រឡប់ និងសំណើ",
    feedbackDescription: "ចែករំលែកមតិយោបល់ ឬសំណើបានដោយមិនចាំបាច់ចូលគណនី។",
    feedbackNameLabel: "ឈ្មោះ",
    feedbackGuestHelp: "មិនចាំបាច់មានអ៊ីមែល ឬពាក្យសម្ងាត់ទេ។",
    feedbackMessageLabel: "សារលម្អិត",
    feedbackSend: "បញ្ជូនមតិ",
    feedbackSending: "កំពុងបញ្ជូនមតិ...",
    feedbackSuccess: "បានបញ្ជូនមតិរបស់អ្នកដោយជោគជ័យ។ សូមអរគុណ!",
    feedbackError: "មិនអាចបញ្ជូនមតិបានទេ។ សូមព្យាយាមម្ដងទៀត។",
    feedbackRateLimited: "បានបញ្ជូនសំណើច្រើនពេក។ សូមព្យាយាមម្ដងទៀតនៅពេលក្រោយ។",
    feedbackUnavailable: "មិនអាចភ្ជាប់ទៅសេវាមតិត្រឡប់បានទេ។",
    feedbackSignOut: "ចាកចេញ",
    feedbackNewTab: "ផ្ញើមតិថ្មី",
    feedbackHistoryTab: "មតិរបស់ខ្ញុំ",
    feedbackSections: "ផ្នែកមតិត្រឡប់",
    feedbackSubjectLabel: "ប្រធានបទ",
    feedbackRequiredText: "សូមបំពេញប្រអប់នេះ។",
    feedbackCategoryLabel: "ប្រភេទ",
    feedbackSelectOption: "ជ្រើសរើស",
    feedbackCategoryBug: "រាយការណ៍បញ្ហា",
    feedbackCategorySuggestion: "សំណើ",
    feedbackCategoryImprovement: "ការកែលម្អ",
    feedbackCategoryOther: "ផ្សេងៗ",
    feedbackPriorityLabel: "អាទិភាព",
    feedbackPriorityLow: "ទាប",
    feedbackPriorityMedium: "មធ្យម",
    feedbackPriorityHigh: "ខ្ពស់",
    feedbackPriorityUrgent: "បន្ទាន់",
    feedbackScreenshotLabel: "រូបថតអេក្រង់ (ជាជម្រើស)",
    feedbackScreenshotHint: "PNG, JPG ឬ WEBP · រហូតដល់ 5 MB",
    feedbackScreenshotTypeError: "សូមជ្រើសរើសរូបភាព PNG, JPG ឬ WEBP។",
    feedbackScreenshotSizeError: "រូបភាពត្រូវមានទំហំមិនលើស 5 MB។",
    feedbackSearchLabel: "ស្វែងរក",
    feedbackSearchPlaceholder: "ស្វែងរកតាមប្រធានបទ ឬសារ",
    feedbackFilterAllCategories: "គ្រប់ប្រភេទ",
    feedbackStatusLabel: "ស្ថានភាព",
    feedbackFilterAllStatuses: "គ្រប់ស្ថានភាព",
    feedbackStatusPending: "កំពុងរង់ចាំ",
    feedbackStatusReviewing: "កំពុងពិនិត្យ",
    feedbackStatusResolved: "បានដោះស្រាយ",
    feedbackStatusRejected: "បានបដិសេធ",
    feedbackHistoryLoading: "កំពុងផ្ទុកប្រវត្តិមតិ...",
    feedbackHistoryError: "មិនអាចផ្ទុកប្រវត្តិមតិបានទេ។ សូមព្យាយាមម្ដងទៀត។",
    feedbackHistoryEmpty: "អ្នកមិនទាន់មានមតិត្រឡប់នៅឡើយទេ។",
    feedbackHistoryNoResults: "រកមិនឃើញមតិដែលត្រូវនឹងការស្វែងរកទេ។",
    feedbackDateLabel: "បានបញ្ជូន",
    feedbackReplyLabel: "ការឆ្លើយតបពី Admin",
    feedbackReplyDateLabel: "បានឆ្លើយតប",
    feedbackNoReply: "មិនទាន់មានការឆ្លើយតបទេ។",
    feedbackNotifications: "ការជូនដំណឹង",
    feedbackNotificationMarkAll: "សម្គាល់ថាបានអានទាំងអស់",
    feedbackNotificationMarkRead: "សម្គាល់ថាបានអាន",
    feedbackNotificationLoading: "កំពុងផ្ទុកការជូនដំណឹង...",
    feedbackNotificationError: "មិនអាចផ្ទុកការជូនដំណឹងបានទេ។ សូមព្យាយាមម្ដងទៀត។",
    feedbackNotificationEmpty: "មិនទាន់មានការជូនដំណឹងទេ។",
    feedbackNotificationReplyTitle: "Admin បានឆ្លើយតបមតិរបស់អ្នក",
    feedbackNotificationOpenFeedback: "បើកមតិត្រឡប់",
    feedbackNotificationReadError: "មិនអាចធ្វើបច្ចុប្បន្នភាពការជូនដំណឹងបានទេ។",
    feedbackBackToHistory: "ត្រឡប់ទៅមតិរបស់ខ្ញុំ",
    feedbackAttachmentOpen: "មើលរូបភាព",
    feedbackAttachmentLoading: "កំពុងបើករូបភាព...",
    feedbackAttachmentError: "មិនអាចបើករូបភាពបានទេ។",
    feedbackEmailWarning: "មតិត្រូវបានរក្សាទុក ប៉ុន្តែមិនអាចផ្ញើសារជូនដំណឹងទៅ Admin បានទេ។",
    feedbackSubmitLoading: "កំពុងបញ្ជូន...",
    settingsButton: "ការកំណត់",
    settingsEyebrow: "ការកំណត់",
    settingsTitle: "ការកំណត់",
    themeSettingLabel: "រូបរាង",
    themeSettingDescription: "ជ្រើសរើសរបៀបភ្លឺ ឬរបៀបងងឹត។",
    themeOptionsLabel: "ជ្រើសរើសរូបរាង",
    languageSettingLabel: "ភាសា",
    languageSettingDescription: "ជ្រើសរើសភាសាដែលប្រើក្នុងកម្មវិធី",
    darkMode: "របៀបងងឹត",
    lightMode: "របៀបភ្លឺ",
    natureMode: "រូបរាងធម្មជាតិ",
    khmerTheme: "រូបរាងខ្មែរ",
    galaxyTheme: "រូបរាងកាឡាក់ស៊ី",
    enableDarkMode: "បើករបៀបងងឹត",
    enableLightMode: "បើករបៀបភ្លឺ",
    enableNatureMode: "បើករូបរាងធម្មជាតិ",
    enableKhmerTheme: "បើករូបរាងខ្មែរ",
    enableGalaxyTheme: "បើករូបរាងកាឡាក់ស៊ី",
    openMenu: "បើកម៉ឺនុយ",
    closeMenu: "បិទម៉ឺនុយ",
    mobileNavLabel: "រុករកកម្មវិធី",
    mobileNavHome: "ទំព័រដើម",
    mobileNavScan: "ស្កេន",
    mobileNavInventory: "ឥវ៉ាន់",
    mobileNavReports: "របាយការណ៍",
    mobileNavProfile: "គណនី",
    mobileHomeEyebrow: "DRAGON · BUSINESS TOOLS",
    mobileHomeTitle: "គ្រប់គ្រងការលក់ និងឥវ៉ាន់",
    mobileHomeDescription: "គណនា ស្វែងរកកូដ និងតាមដានរបាយការណ៍ឥវ៉ាន់ពីកន្លែងតែមួយ។",
    mobileHomeQuickActions: "ចូលប្រើរហ័ស",
    mobileHomeScanAction: "ស្កេន Barcode",
    mobileHomeInventoryAction: "ស្វែងរកឥវ៉ាន់",
    mobileHomeReportsAction: "របាយការណ៍",
    mobileHomeCalculatorAction: "ម៉ាស៊ីនគណនា",
    hideMenu: "លាក់ម៉ឺនុយ",
    showMenu: "បង្ហាញម៉ឺនុយ",
    normalUserLabel: "Normal User",
    adminUserLabel: "Super Admin",
    normalUserDetails: "Read Only",
    adminUserDetails: "Full Access",
    adminPasswordChangeButton: "ប្តូរពាក្យសម្ងាត់",
    adminPasswordChangeTitle: "ប្តូរពាក្យសម្ងាត់",
    adminCurrentPasswordLabel: "ពាក្យសម្ងាត់បច្ចុប្បន្ន",
    adminPasswordChangeCancel: "បោះបង់",
    adminPasswordChangeSave: "រក្សាទុកពាក្យសម្ងាត់",
    adminPasswordChangeSaving: "កំពុងប្តូរពាក្យសម្ងាត់...",
    adminPasswordChangeSuccess: "បានប្តូរពាក្យសម្ងាត់ដោយជោគជ័យ។",
    adminPasswordChangeMismatch: "ពាក្យសម្ងាត់ថ្មីទាំងពីរមិនដូចគ្នាទេ។",
    adminPasswordChangeFailed: "មិនអាចប្តូរពាក្យសម្ងាត់បានទេ។ សូមពិនិត្យពាក្យសម្ងាត់បច្ចុប្បន្ន និងការតភ្ជាប់។",
    adminPasswordChangeNotAuthorized: "សូមចូលជា Admin ម្តងទៀត មុនពេលប្តូរពាក្យសម្ងាត់។",
    adminFeedbackNav: "គ្រប់គ្រងមតិត្រឡប់",
    adminStorageNav: "ទំហំផ្ទុក",
    adminStorageTitle: "ការប្រើប្រាស់ទំហំផ្ទុក",
    adminStorageDescription: "តាមដានទំហំឯកសារក្នុង Supabase Storage និងកូតាគម្រោង។",
    adminStorageUsed: "បានប្រើ",
    adminStorageQuota: "កូតាផ្ទុក",
    adminStorageRemaining: "នៅសល់",
    adminStoragePercent: "{percent}% បានប្រើ",
    adminStorageProgressLabel: "ភាគរយនៃទំហំផ្ទុកដែលបានប្រើ",
    adminStorageWarning: "ការប្រើប្រាស់ដល់ {percent}% ហើយ។ សូមពិនិត្យកូតាផ្ទុករបស់គម្រោង។",
    adminStorageBuckets: "ការប្រើប្រាស់តាម Bucket",
    adminStorageBucketsDescription: "ទំហំសរុបនៃឯកសារក្នុង Bucket នីមួយៗ។",
    adminStorageNoBuckets: "មិនទាន់មានឯកសារក្នុង Storage ទេ។",
    adminStorageLoading: "កំពុងផ្ទុកទិន្នន័យទំហំផ្ទុក...",
    adminStorageError: "មិនអាចផ្ទុកទំហំផ្ទុកបានទេ។ សូមពិនិត្យ Edge Function និងកូតា Storage ដែលបានកំណត់ រួចព្យាយាមម្ដងទៀត។",
    adminStorageUpdated: "បានធ្វើបច្ចុប្បន្នភាព: {date}",
    adminFeedbackBrand: "Feedback Admin",
    adminFeedbackSubtitle: "មជ្ឈមណ្ឌលគ្រប់គ្រងមតិ",
    adminFeedbackNavLabel: "ម៉ឺនុយគ្រប់គ្រងមតិត្រឡប់",
    adminFeedbackOverview: "ទិដ្ឋភាពទូទៅ",
    adminFeedbackQueue: "បញ្ជីមតិ",
    adminFeedbackReturn: "ត្រឡប់ទៅកម្មវិធី",
    adminFeedbackStatsLabel: "ស្ថិតិមតិត្រឡប់",
    adminFeedbackTotal: "សរុបមតិ",
    adminFeedbackUrgent: "មតិបន្ទាន់",
    adminFeedbackRecentActivity: "សកម្មភាព Admin ថ្មីៗ",
    adminFeedbackActivityDescription: "កំណត់ត្រាស្ថានភាព និងការឆ្លើយតប",
    adminFeedbackViewQueue: "មើលបញ្ជីមតិ",
    adminFeedbackQueueDescription: "ស្វែងរក និងគ្រប់គ្រងមតិពីអ្នកប្រើ",
    adminFeedbackRefresh: "ផ្ទុកឡើងវិញ",
    adminFeedbackSearchPlaceholder: "ស្វែងរកតាមប្រធានបទ ឬសារ",
    adminFeedbackAllPriorities: "គ្រប់អាទិភាព",
    adminFeedbackAllStatuses: "គ្រប់ស្ថានភាព",
    adminFeedbackSort: "តម្រៀប",
    adminFeedbackNewest: "ថ្មីបំផុតមុន",
    adminFeedbackOldest: "ចាស់បំផុតមុន",
    adminFeedbackPaginationLabel: "ទំព័របញ្ជីមតិត្រឡប់",
    adminFeedbackPrevious: "មុន",
    adminFeedbackNext: "បន្ទាប់",
    adminFeedbackPageStatus: "ទំព័រ {page}/{pages}",
    adminFeedbackLoading: "កំពុងផ្ទុកទិន្នន័យមតិត្រឡប់...",
    adminFeedbackError: "មិនអាចផ្ទុកមតិត្រឡប់បានទេ។ សូមព្យាយាមម្ដងទៀត។",
    adminFeedbackDenied: "សម័យ Admin មិនត្រឹមត្រូវ ឬគ្មានសិទ្ធិចូលប្រើ។",
    adminFeedbackEmpty: "មិនទាន់មានមតិត្រឡប់ទេ។",
    adminFeedbackNoResults: "រកមិនឃើញមតិដែលត្រូវនឹងលក្ខខណ្ឌស្វែងរកទេ។",
    adminFeedbackNoActivity: "មិនទាន់មានសកម្មភាព Admin ទេ។",
    adminFeedbackActivityLoading: "កំពុងផ្ទុកសកម្មភាព...",
    adminFeedbackActivityError: "មិនអាចផ្ទុកកំណត់ត្រាសកម្មភាពបានទេ។",
    adminFeedbackActivityStatusChanged: "បានប្តូរស្ថានភាព",
    adminFeedbackActivityReplyChanged: "បានផ្ញើ ឬកែប្រែចម្លើយ",
    adminFeedbackActivityBothChanged: "បានប្តូរស្ថានភាព និងចម្លើយ",
    adminFeedbackActivityStatus: "ស្ថានភាព: {status}",
    adminFeedbackActivityReply: "ចម្លើយ Admin ត្រូវបានកែប្រែ",
    adminFeedbackOpen: "មើលព័ត៌មានលម្អិត",
    adminFeedbackBackToQueue: "ត្រឡប់ទៅបញ្ជីមតិ",
    adminFeedbackDetails: "ព័ត៌មានមតិត្រឡប់",
    adminFeedbackSubmitter: "អ្នកផ្ញើ",
    adminFeedbackEmailUnavailable: "មិនមានឈ្មោះអ្នកផ្ញើ",
    adminFeedbackCurrentReply: "ចម្លើយ Admin បច្ចុប្បន្ន",
    adminFeedbackNoReply: "មិនទាន់មានចម្លើយទេ។",
    adminFeedbackChangeStatus: "ប្តូរស្ថានភាព",
    adminFeedbackSaveStatus: "រក្សាទុកស្ថានភាព",
    adminFeedbackReplyHeading: "ឆ្លើយតបអ្នកប្រើ",
    adminFeedbackReplyPlaceholder: "សរសេរចម្លើយរបស់ Admin...",
    adminFeedbackReplyStatusLabel: "ស្ថានភាពបន្ទាប់ពីឆ្លើយតប",
    adminFeedbackReplyHistory: "ប្រវត្តិការឆ្លើយតប",
    adminFeedbackReplyHistoryLoading: "កំពុងផ្ទុកប្រវត្តិការឆ្លើយតប...",
    adminFeedbackReplyHistoryError: "មិនអាចផ្ទុកប្រវត្តិការឆ្លើយតបបានទេ។",
    adminFeedbackReplyHistoryEmpty: "មិនទាន់មានប្រវត្តិការឆ្លើយតបទេ។",
    adminFeedbackSendReply: "ផ្ញើចម្លើយ",
    adminFeedbackStatusSaved: "បានធ្វើបច្ចុប្បន្នភាពស្ថានភាព។",
    adminFeedbackReplySaved: "បានរក្សាទុកចម្លើយ ហើយកត់ត្រាសកម្មភាព។",
    adminFeedbackActionError: "មិនអាចរក្សាទុកការផ្លាស់ប្តូរបានទេ។ សូមព្យាយាមម្ដងទៀត។",
    adminFeedbackConfirmTitle: "បញ្ជាក់សកម្មភាព",
    adminFeedbackConfirmMessage: "តើអ្នកប្រាកដថាចង់អនុវត្តសកម្មភាពនេះទេ?",
    adminFeedbackConfirmStatus: "តើអ្នកចង់ប្តូរស្ថានភាពទៅជា {status} មែនទេ?",
    adminFeedbackConfirmReply: "តើអ្នកចង់ផ្ញើចម្លើយនេះទៅអ្នកប្រើមែនទេ?",
    adminFeedbackConfirmReplyWithStatus: "តើអ្នកចង់ផ្ញើចម្លើយ និងប្តូរស្ថានភាពទៅជា {status} មែនទេ?",
    adminFeedbackCancel: "បោះបង់",
    userProfileMenuLabel: "ទម្រង់អ្នកប្រើ",
    userProfileButtonLabel: "ទម្រង់ {role}",
    toolTabList: "ប្រភេទមុខងារ",
    calculateTab: "គណនា",
    calculateTabNote: "មុខងារគណនា",
    calculateHeading: "មុខងារគណនា",
    calculateDescription: "មុខងារគណនាទាំងអស់ស្ថិតនៅទីនេះ",
    homeClockKicker: "PHNOM PENH · GMT+7",
    homeClockTitle: "នាឡិកាមិនដែលឈប់ដើរ ហេតុអ្វីយើងត្រូវឈប់",
    homeClockLive: "ម៉ោងបច្ចុប្បន្ន",
    homeClockTimezone: "ម៉ោងនៅភ្នំពេញ · GMT+7",
    homeClockAnalogLabel: "នាឡិកាទ្រនិច",
    homeClockModeLabel: "ទម្រង់នាឡិកា",
    homeClockBoth: "ទាំងពីរ",
    homeClockAnalog: "ទ្រនិច",
    homeClockDigital: "ឌីជីថល",
    homeClockFormat: "ទម្រង់ម៉ោង",
    homeClock12Hour: "12 ម៉ោង",
    homeClock24Hour: "24 ម៉ោង",
    homeClockSeconds: "វិនាទី",
    homeClockShowSeconds: "បង្ហាញ",
    homeClockHideSeconds: "លាក់",
    homeClockAM: "ព្រឹក",
    homeClockPM: "ល្ងាច",
    calculatorPrompt: "សូមជ្រើសរើសមុខងារគណនាដែលអ្នកចង់ប្រើ",
    chooseCalculator: "ជ្រើសរើសមុខងារ",
    chooseDifferentCalculator: "ប្តូរមុខងារគណនា",
    calculatorChooserTitle: "ជ្រើសរើសមុខងារគណនា",
    calculatorChooserDescription: "ចុចលើមុខងារមួយដើម្បីបើក",
    expDescription: "បញ្ចូលថ្ងៃផលិត EXP និងរយៈពេលដើម្បីរកថ្ងៃផុតកំណត់",
    calculateExpButton: "គណនា",
    appsTab: "កម្មវិធីផ្សេងៗ",
    appsTabNote: "ឧបករណ៍បន្ថែម",
    appsHeading: "កម្មវិធីផ្សេងៗ",
    appsDescription: "ជ្រើសរើសកម្មវិធីដែលអ្នកចង់ប្រើ",
    gamesNavTitle: "ហ្គេម",
    klaKloukTitle: "ខ្លាឃ្លោកខ្មែរ",
    klaKloukDescription: "លេងខ្លាឃ្លោកជាមួយអ្នកលេង AI ដោយប្រើប្រាក់និម្មិត។",
    enterGameFullscreen: "ពេញអេក្រង់",
    exitGameFullscreen: "ចាកចេញពីពេញអេក្រង់",
    gameFullscreenUnavailable: "មិនអាចបើកផ្ទាំងហ្គេមពេញអេក្រង់បានទេ។",
    gameLoadFailed: "មិនអាចបើកហ្គេមបានទេ។ សូមត្រឡប់ក្រោយ ហើយសាកល្បងម្ដងទៀត។",
    typingGameTitle: "ហ្គេមវាយអក្សរ ខ្មែរ-អង់គ្លេស",
    typingGameLoading: "កំពុងផ្ទុកហ្គេម…",
    typingGameLoadFailed: "មិនអាចបើកហ្គេមវាយអក្សរបានទេ។ សូមត្រឡប់ក្រោយ ហើយសាកល្បងម្ដងទៀត។",
    backToApps: "ត្រឡប់ទៅជម្រើសមុខងារ",
    artworkStudioNav: "ស្ទូឌីយោរចនា Artwork",
    babyStudioTitle: "Baby Artwork Studio",
    babyStudioSubtitle: "បង្កើតរូបផ្សព្វផ្សាយផលិតផលទារក ជាមួយប្លង់ និងពណ៌ទន់ៗ។",
    babyStudioActions: "សកម្មភាព Studio",
    babyStudioUndo: "ត្រឡប់ក្រោយ",
    babyStudioRedo: "ធ្វើឡើងវិញ",
    babyStudioPreview: "មើលជាមុន",
    babyStudioDownload: "ទាញយក Artwork",
    babyStudioTemplates: "បណ្ណាល័យ Template",
    babyStudioTemplatesDescription: "ជ្រើសរើសរចនាប្លង់សម្រាប់ចាប់ផ្ដើម",
    babyStudioSearchLabel: "ស្វែងរក Template",
    babyStudioSearchPlaceholder: "ស្វែងរកតាមឈ្មោះ ឬប្រភេទ",
    babyStudioCategoryAll: "ទាំងអស់",
    babyStudioCategoryDiscount: "បញ្ចុះតម្លៃ",
    babyStudioCategoryBogo: "ទិញ ២ ថែម ១",
    babyStudioCategoryPrice: "តម្លៃទំនិញ",
    babyStudioCategorySpecialOffer: "ការផ្តល់ជូនពិសេស",
    babyStudioCategoryNewArrival: "ទំនិញថ្មី",
    babyStudioCategoryClearance: "បញ្ចុះតម្លៃស្តុកចុងក្រោយ",
    babyStudioCategoryFlash: "ប្រូម៉ូសិនរយៈពេលខ្លី",
    babyStudioCategoryBundle: "ឈុតផលិតផលពិសេស",
    babyStudioCategoryBranding: "អត្តសញ្ញាណម៉ាក",
    babyStudioTools: "ឧបករណ៍ Studio",
    babyStudioTabTemplates: "Templates",
    babyStudioTabElements: "Elements",
    babyStudioTabText: "អត្ថបទ",
    babyStudioTabUploads: "បង្ហោះ",
    babyStudioTabTools: "ឧបករណ៍",
    babyStudioTabApps: "កម្មវិធី",
    babyStudioElementsDescription: "ជ្រើសរើស និងរៀបចំ Element លើផ្ទាំង",
    babyStudioTextDescription: "បន្ថែមអត្ថបទថ្មី ឬកែអត្ថបទក្នុង Template",
    babyStudioUploadsDescription: "បន្ថែម ឬជ្រើសរើសរូបភាពផលិតផល",
    babyStudioToolsDescription: "ទំហំ និងពណ៌ផ្ទាំងរចនា",
    babyStudioAppsDescription: "មើលជាមុន និងនាំចេញការរចនា",
    babyStudioAppsHelp: "ទាញយកជា PNG, JPG ឬ PDF បាន។",
    babyStudioNoTemplates: "រកមិនឃើញ Template ដែលត្រូវគ្នាទេ។",
    babyStudioUseTemplate: "ប្រើ Template នេះ",
    babyStudioTemplateApplied: "បានបើក Template សម្រាប់កែសម្រួល។",
    babyStudioCategories: "ប្រភេទ Template",
    babyStudioCategoryFeatured: "ពេញនិយម",
    babyStudioCategoryNewborn: "ទារកទើបកើត",
    babyStudioCategoryMilestones: "ព្រឹត្តិការណ៍សំខាន់ៗ",
    babyStudioCategoryPromotions: "ប្រូម៉ូសិន",
    babyStudioTemplateOne: "Baby Care Week",
    babyStudioTemplateTwo: "Little One Arrival",
    babyStudioTemplateThree: "Tiny Treasures",
    babyStudioTemplateSelected: "បានជ្រើសរើស",
    babyStudioTemplateNew: "ទើបបន្ថែមថ្មី",
    babyStudioTemplateCategory: "ប្រូម៉ូសិនផលិតផល",
    babyStudioWorkspace: "ផ្ទាំងរចនា",
    babyStudioCanvasLabel: "មើលជាមុនលើផ្ទាំង Canvas",
    babyStudioPosterAccessible: "រូបផ្សព្វផ្សាយប្រូម៉ូសិន Baby Care Week",
    babyStudioPosterEyebrow: "BABY CARE WEEK",
    babyStudioPosterTitle: "Little bundles. Big smiles.",
    babyStudioPosterDescription: "របស់ចាំបាច់សម្រាប់កូនតូចរបស់អ្នក",
    babyStudioPosterOffer: "BUY 1 · GET 1",
    babyStudioPosterFooter: "រីករាយជាមួយពេលវេលាតូចៗ",
    babyStudioProperties: "ការកំណត់រចនា",
    babyStudioPropertiesDescription: "ព័ត៌មានសម្រាប់ Template បច្ចុប្បន្ន",
    babyStudioTemplateSetting: "Template",
    babyStudioCanvasSetting: "ទំហំផ្ទាំង",
    babyStudioPortrait: "បញ្ឈរ",
    babyStudioSquare: "ការ៉េ",
    babyStudioStory: "Story",
    babyStudioLandscape: "ផ្ដេក",
    babyStudioBackgroundSetting: "ផ្ទៃខាងក្រោយ",
    babyStudioPalette: "ក្ដារពណ៌ផ្ទៃខាងក្រោយ",
    babyStudioBlue: "ខៀវទារក",
    babyStudioPink: "ផ្កាឈូកស្រាល",
    babyStudioCream: "ពណ៌ក្រែម",
    babyStudioWhite: "ស",
    babyStudioTextSetting: "អត្ថបទ",
    babyStudioEyebrowLabel: "ស្លាកខាងលើ",
    babyStudioHeadlineLabel: "ចំណងជើង",
    babyStudioDescriptionLabel: "អត្ថបទពិពណ៌នា",
    babyStudioHeadlineValue: "Little bundles...",
    babyStudioOfferLabel: "ប្រូម៉ូសិន",
    babyStudioFooterLabel: "អត្ថបទខាងក្រោម",
    babyStudioDesignSetting: "រចនាប័ទ្ម",
    babyStudioAccentSetting: "ពណ៌សម្គាល់",
    babyStudioTextColorSetting: "ពណ៌អត្ថបទ",
    babyStudioProductImageLabel: "រូបផលិតផលគំរូ",
    babyStudioProductBottle: "ដបថែទាំទារក",
    babyStudioProductWipes: "កញ្ចប់កន្សែងសើម",
    babyStudioProductToy: "ប្រដាប់លេងទន់",
    babyStudioProductSet: "ឈុតថែទាំទារក",
    babyStudioHeadlineSizeLabel: "ទំហំចំណងជើង",
    babyStudioDecorationsLabel: "បង្ហាញគ្រឿងតុបតែង",
    babyStudioLayers: "ស្រទាប់រូបភាព",
    babyStudioLayerBackground: "ផ្ទៃខាងក្រោយ",
    babyStudioLayerTitle: "ចំណងជើង",
    babyStudioLayerOffer: "ស្លាកប្រូម៉ូសិន",
    babyStudioActionsComingSoon: "អាចបន្ថែម និងរៀបចំរាងវ៉ិចទ័រ រក្សាទុក Project និងនាំចេញជា SVG បាន។",
    stockWithdrawalsEyebrow: "ស្តុក",
    stockWithdrawalsTitle: "កំណត់ត្រាដកឥវ៉ាន់",
    stockWithdrawalsMenuTitle: "កត់ត្រាដកឥវ៉ាន់",
    stockWithdrawalsDescription: "User ធម្មតាអាចបន្ថែមកំណត់ត្រា ហើយ Admin អាចដាក់ស្ថានភាពត្រួតពិនិត្យ។ កំណត់ត្រានេះមិនកែចំនួនស្តុកស្វ័យប្រវត្តិទេ។",
    stockWithdrawalTypeLabel: "មូលហេតុដកឥវ៉ាន់",
    stockWithdrawalTypePlaceholder: "ជ្រើសរើសមូលហេតុ",
    stockWithdrawalDamaged: "ឥវ៉ាន់ខូច",
    stockWithdrawalExpired: "ផុតកំណត់ EXP",
    stockWithdrawalPromotion: "Promotion / Overseas",
    stockWithdrawalOther: "មូលហេតុផ្សេងទៀត",
    stockWithdrawalQuantityLabel: "ចំនួនដក",
    stockWithdrawalNoteLabel: "ចំណាំបន្ថែម",
    stockWithdrawalSave: "រក្សាទុកកំណត់ត្រា",
    stockWithdrawalReviewLabel: "ស្ថានភាពត្រួតពិនិត្យ",
    stockWithdrawalPending: "មិនទាន់បានត្រួតពិនិត្យ",
    stockWithdrawalReviewed: "បានត្រួតពិនិត្យរួច",
    stockWithdrawalReviewSaving: "កំពុងរក្សាទុកស្ថានភាពត្រួតពិនិត្យ...",
    stockWithdrawalReviewSaved: "បានធ្វើបច្ចុប្បន្នភាពស្ថានភាពត្រួតពិនិត្យ។",
    stockWithdrawalReviewSaveError: "មិនអាចធ្វើបច្ចុប្បន្នភាពស្ថានភាពត្រួតពិនិត្យបានទេ។",
    stockWithdrawalSearchLabel: "ស្វែងរក Barcode ឬ Description",
    stockWithdrawalSearchPlaceholder: "បញ្ចូល Barcode ឬឈ្មោះផលិតផល",
    stockWithdrawalFilterLabel: "ត្រងតាមប្រភេទ",
    stockWithdrawalAllTypes: "គ្រប់ប្រភេទ",
    stockWithdrawalRecordMeta: "Barcode {barcode} · ចំនួន {quantity} · កត់ត្រា {date}",
    stockWithdrawalsLoading: "កំពុងផ្ទុកកំណត់ត្រាដកឥវ៉ាន់...",
    stockWithdrawalsLoadError: "មិនអាចផ្ទុកកំណត់ត្រាបានទេ។ សូមព្យាយាមម្ដងទៀត។",
    stockWithdrawalsMigrationRequired: "មិនទាន់បង្កើតតារាងកំណត់ត្រាដកឥវ៉ាន់ទេ។ សូម Admin ដំណើរការ migration ថ្មី។",
    stockWithdrawalsConfigMissing: "មិនទាន់កំណត់ការភ្ជាប់ Supabase សម្រាប់កំណត់ត្រាដកឥវ៉ាន់ទេ។",
    stockWithdrawalsNoRecords: "មិនទាន់មានកំណត់ត្រាដកឥវ៉ាន់ទេ។",
    stockWithdrawalsNoMatches: "រកមិនឃើញកំណត់ត្រាដែលត្រូវនឹងការស្វែងរកទេ។",
    stockWithdrawalsSummary: "កំណត់ត្រា {count}",
    stockWithdrawalLoading: "កំពុងរក្សាទុកកំណត់ត្រា...",
    stockWithdrawalSaved: "បានរក្សាទុកកំណត់ត្រាដកឥវ៉ាន់។",
    stockWithdrawalSaveError: "មិនអាចរក្សាទុកកំណត់ត្រាបានទេ។ សូមព្យាយាមម្ដងទៀត។",
    stockWithdrawalInvalid: "សូមពិនិត្យ Barcode, Description, ប្រភេទ និងចំនួន។",
    stockWithdrawalUpdate: "រក្សាទុកការកែប្រែ",
    stockWithdrawalCancelEdit: "បោះបង់ការកែ",
    stockWithdrawalEdit: "កែ",
    stockWithdrawalDelete: "លុប",
    stockWithdrawalUpdating: "កំពុងរក្សាទុកការកែប្រែ...",
    stockWithdrawalUpdated: "បានកែប្រែកំណត់ត្រា។",
    stockWithdrawalUpdateError: "មិនអាចកែប្រែកំណត់ត្រាបានទេ។ សូមព្យាយាមម្ដងទៀត។",
    stockWithdrawalDeleting: "កំពុងលុបកំណត់ត្រា...",
    stockWithdrawalDeleted: "បានលុបកំណត់ត្រា។",
    stockWithdrawalDeleteError: "មិនអាចលុបកំណត់ត្រាបានទេ។ សូមព្យាយាមម្ដងទៀត។",
    stockWithdrawalDeleteConfirm: "តើប្រាកដថាចង់លុបកំណត់ត្រារបស់ {name} (Barcode {barcode}) ឬទេ?",
    stockAlertsEyebrow: "ស្តុក",
    stockAlertsTitle: "ការព្រមានស្តុក",
    stockAlertsMenuTitle: "កត់ត្រាដកឥវ៉ាន់",
    stockAlertsDescription: "ពិនិត្យស្តុកទាប និងទំនិញជិតផុតកំណត់។",
    stockAlertsRefresh: "ធ្វើបច្ចុប្បន្នភាព",
    stockAlertsLoading: "កំពុងផ្ទុកទិន្នន័យស្តុក...",
    stockAlertsLoadError: "មិនអាចផ្ទុកទិន្នន័យស្តុកបានទេ។ សូមព្យាយាមម្ដងទៀត។",
    stockAlertsMigrationRequired: "មិនទាន់បង្កើតតារាងស្តុកក្នុង Supabase ទេ។ សូម Admin ដំណើរការ migration ស្តុកជាមុន។",
    stockAlertsConfigMissing: "មិនទាន់កំណត់ការភ្ជាប់ Supabase សម្រាប់ទិន្នន័យស្តុកទេ។",
    stockAlertsNoData: "មិនទាន់មានទិន្នន័យផលិតផលស្តុកទេ។",
    stockAlertsNoAlerts: "មិនមានស្តុកទាប ឬទំនិញជិតផុតកំណត់ទេ។",
    stockAlertsSummary: "ស្តុកទាប {lowCount} មុខ · ជិត/ផុតកំណត់ {expiryCount} lot",
    stockAlertsLowStock: "ស្តុកទាប",
    stockAlertsExpiring: "ជិតផុតកំណត់",
    stockAlertsLowStockItem: "{name} ({barcode}) — ស្តុកអាចលក់បាន {quantity}, កម្រិតអប្បបរមា {minimum}។",
    stockAlertsExpiringItem: "{name} ({barcode}) — lot ចំនួន {quantity}, ផុតកំណត់ {date}: {status}។",
    stockAlertsExpired: "ផុតកំណត់ហើយ",
    stockAlertsToday: "ផុតកំណត់ថ្ងៃនេះ",
    stockAlertsDaysLeft: "នៅសល់ {days} ថ្ងៃ",
    stockExpiryNoticeLabel: "ជូនដំណឹងមុនផុតកំណត់ (ថ្ងៃ)",
    stockExpiryNoticeHelp: "ការកំណត់នេះត្រូវបានរក្សាទុកក្នុងឧបករណ៍នេះ។",
    stockExpiryNoticeSaved: "បានរក្សាទុកថ្ងៃជូនដំណឹងមុនផុតកំណត់។",
    stockExpiryNoticeInvalid: "សូមបញ្ចូលចំនួនថ្ងៃពី 0 ដល់ 365។",
    stockExpiryNoticeStorageError: "មិនអាចរក្សាទុកការកំណត់ក្នុងឧបករណ៍នេះបានទេ។",
    stockDuplicateProductBarcode: "Barcode នេះមានក្នុងបញ្ជីរួចហើយ។ សូមជ្រើសរើសផលិតផលនោះពីបញ្ជី។",
    stockAdminEyebrow: "Admin",
    stockAdminTitle: "គ្រប់គ្រងទិន្នន័យស្តុក",
    stockAdminDescription: "បញ្ចូលផលិតផល ចំនួនស្តុក និងថ្ងៃផុតកំណត់តាម lot។",
    stockAdminLoading: "កំពុងរក្សាទុកទិន្នន័យស្តុក...",
    stockAdminSaveSuccess: "បានរក្សាទុកទិន្នន័យស្តុក។",
    stockAdminSaveError: "មិនអាចរក្សាទុកទិន្នន័យស្តុកបានទេ។ សូមព្យាយាមម្ដងទៀត។",
    stockAdminDeleteSuccess: "បានលុប lot ចេញពីទិន្នន័យស្តុក។",
    stockAdminDeleteError: "មិនអាចលុប lot បានទេ។ សូមព្យាយាមម្ដងទៀត។",
    stockProductSelectLabel: "ជ្រើសរើសផលិតផល",
    stockNewProductOption: "ផលិតផលថ្មី",
    stockBarcodeLabel: "Barcode",
    stockProductNameLabel: "ឈ្មោះផលិតផល",
    stockProductCategoryLabel: "ប្រភេទ",
    stockProductBrandLabel: "Brand",
    stockMinimumQuantityLabel: "កម្រិតស្តុកអប្បបរមា",
    stockBatchQuantityLabel: "ចំនួនក្នុង lot នេះ",
    stockExpiryDateLabel: "ថ្ងៃផុតកំណត់",
    stockAddBatch: "រក្សាទុក lot",
    stockUpdateBatch: "រក្សាទុកការកែប្រែ",
    stockCancelEdit: "បោះបង់ការកែ",
    stockAdminNoBatches: "មិនទាន់មានផលិតផល ឬ lot ក្នុងបញ្ជីស្តុកទេ។",
    stockAdminBatchMeta: "ចំនួន {quantity} · ផុតកំណត់ {date}",
    stockEditBatch: "កែ lot",
    stockDeleteBatch: "លុប lot",
    stockDeleteConfirm: "តើអ្នកប្រាកដថាចង់លុប lot របស់ {name} ដែលផុតកំណត់ {date} មែនទេ?",
    inventoryNavTitle: "ព័ត៌មានឥវ៉ាន់",
    inventoryTitle: "មតិត្រឡប់ឥវ៉ាន់",
    inventoryEyebrow: "បញ្ជីរួម",
    inventoryDescription: "ស្កេន Barcode ដើម្បីបំពេញព័ត៌មានផលិតផល រួចរក្សាទុកមតិត្រឡប់ក្នុងបញ្ជីរួម។",
    inventoryCatalogTitle: "ស្វែងរកកូតឥវ៉ាន់",
    inventoryCatalogDescription: "ស្វែងរកកូតក្នុង Catalog និងមើល Description, Category និង Brand។",
    giftSetSlowMoveMenuTitle: "Gift Set for Product Slow Move -AP",
    giftSetSlowMoveSubmenuTitle: "របាយការណ៍ Gift Set",
    giftSetSlowMoveEyebrow: "របាយការណ៍លក់ AP",
    giftSetSlowMoveTitle: "Gift Set for Product Slow Move -AP",
    giftSetSlowMoveDescription: "បង្កើតរបាយការណ៍ Gift Set សម្រាប់ផលិតផល Slow Move និង Export ជា PDF។",
    giftSetReportDate: "កាលបរិច្ឆេទ",
    giftSetReportBranch: "សាខា / តំបន់",
    giftSetReportPreparedBy: "អ្នករៀបចំរបាយការណ៍",
    giftSetReportNote: "កំណត់ចំណាំ",
    giftSetItemsTitle: "ផលិតផល Gift Set / Slow Move",
    giftSetAddItem: "បន្ថែមផលិតផល",
    giftSetSlowMoveReason: "មូលហេតុ Slow Move",
    giftSetAction: "សកម្មភាព/ដំណោះស្រាយ",
    giftSetExportPdf: "Export PDF",
    giftSetClear: "សម្អាត",
    giftSetPdfHint: "ជ្រើស Save as PDF ក្នុងផ្ទាំងបោះពុម្ព។",
    giftSetDraftSaveError: "មិនអាចរក្សាទុកទិន្នន័យរបាយការណ៍បានទេ។ សូមពិនិត្យការអនុញ្ញាត ឬទំហំផ្ទុក។",
    inventoryCatalogSearchLabel: "ស្វែងរកកូត, Description, Category ឬ Brand",
    inventoryCatalogSearchPlaceholder: "បញ្ចូលកូត ឬឈ្មោះផលិតផល",
    inventoryCatalogExactMatch: "លទ្ធផលកូតត្រឹមត្រូវ",
    inventoryCatalogCatalogReady: "ស្វែងរកបានលឿនក្នុង Catalog ទាំងមូល",
    inventoryCatalogCatalogReadyHint: "ស្វែងរកតាមកូត, Description, Category ឬ Brand។",
    inventoryCatalogTotalProducts: "ចំនួនទំនិញសរុប",
    inventoryCatalogTotalCategories: "ប្រភេទសរុប",
    inventoryCatalogTotalBrands: "ម៉ាកសរុប",
    inventoryCatalogAllCategories: "ប្រភេទទាំងអស់",
    inventoryCatalogAllBrands: "ម៉ាកទាំងអស់",
    inventoryCatalogCost: "តម្លៃដើម",
    inventoryCatalogPrice: "តម្លៃលក់",
    inventoryCatalogCode: "កូត / Barcode",
    inventoryCatalogLoading: "កំពុងផ្ទុកកូតក្នុង Catalog...",
    inventoryCatalogLoadError: "មិនអាចផ្ទុក Catalog បានទេ។ សូមពិនិត្យការភ្ជាប់ ហើយព្យាយាមម្ដងទៀត។",
    inventoryCatalogCount: "បង្ហាញ {start}–{end} ក្នុងចំណោម {count} លទ្ធផល ({total} កូតក្នុង Catalog)។",
    inventoryCatalogNoResults: "រកមិនឃើញកូតដែលត្រូវគ្នាទេ។",
    inventoryCatalogPaginationLabel: "ទំព័របញ្ជីកូត",
    inventoryCatalogPageStatus: "ទំព័រ {page}/{pages}",
    inventoryCatalogPrevious: "មុន",
    inventoryCatalogNext: "បន្ទាប់",
    inventoryCatalogAdd: "បន្ថែមកូតថ្មី",
    inventoryCatalogActions: "សកម្មភាព",
    inventoryCatalogEdit: "កែប្រែ",
    inventoryCatalogDelete: "លុបកូត",
    inventoryCatalogDescriptionField: "Description",
    inventoryCatalogSave: "រក្សាទុក",
    inventoryCatalogCancel: "បោះបង់",
    inventoryCatalogSaveSuccess: "បានរក្សាទុកព័ត៌មានកូតដោយជោគជ័យ។",
    inventoryCatalogSaveError: "មិនអាចរក្សាទុកបានទេ។ សូមពិនិត្យសិទ្ធិ Admin និងការភ្ជាប់ Supabase។",
    inventoryCatalogSyncError: "មិនអាចផ្ទុកការកែប្រែ Catalog បានទេ។ សូមពិនិត្យ migration និងការភ្ជាប់ Supabase។",
    inventoryCatalogMigrationRequired: "Supabase មិនទាន់មានតារាង Catalog ទេ។ សូមដំណើរការ supabase/migrations/20261205023000_admin_product_catalog_edits.sql ក្នុង SQL Editor រួចផ្ទុកទំព័រឡើងវិញ។",
    inventoryCatalogDuplicate: "កូតនេះមានក្នុង Catalog រួចហើយ។",
    inventoryCatalogDeleteConfirm: "តើអ្នកប្រាកដថាចង់លុបកូត {code} ចេញពី Catalog មែនទេ?",
    inventoryCatalogDeleteSuccess: "បានលុបកូតចេញពី Catalog ហើយ។",
    inventoryCatalogDeleteError: "មិនអាចលុបកូតបានទេ។ សូមព្យាយាមម្ដងទៀត។",
    inventoryCatalogDeleteMigrationRequired: "សូមដំណើរការ supabase/migrations/20261205030500_admin_product_catalog_soft_delete.sql ក្នុង Supabase SQL Editor រួចផ្ទុកទំព័រឡើងវិញ ដើម្បីបើកមុខងារលុបកូត។",
    inventoryBarcode: "Barcode",
    inventoryProductDescription: "Description",
    inventoryCategory: "Category",
    inventoryBrand: "Brand",
    inventoryQuantity: "QTY",
    inventoryReason: "មូលហេតុ",
    inventorySolution: "ដំណោះស្រាយ",
    inventoryScanHelp: "ស្កេន Barcode ឬបញ្ចូលកូដ រួចចុច Enter។",
    inventoryCodeSuggestionsLabel: "កូដផលិតផលដែលត្រូវគ្នា",
    inventoryCodeSuggestionCode: "Barcode: {code}",
    inventoryCodeSuggestionPrompt: "សូមជ្រើសរើសផលិតផល ដើម្បីផ្ទៀងផ្ទាត់ Barcode ពេញលេញ។",
    inventoryLookupDoneWithCode: "បានរកឃើញព័ត៌មានផលិតផល។ Barcode ពេញលេញ៖ {code}។",
    inventoryScanCamera: "ស្កេនតាមកាមេរ៉ា",
    inventoryScannerTitle: "ស្កេន Barcode",
    inventoryScannerDescription: "ដាក់ Barcode ឬកូដក្នុងស៊ុមកាមេរ៉ា។ គាំទ្រ EAN-13, EAN-8, UPC-A, UPC-E, ITF, Code 128 និង Code 39។",
    inventoryScannerView: "ទិដ្ឋភាពកាមេរ៉ាស្កេន Barcode",
    inventoryScannerStarting: "កំពុងបើកកាមេរ៉ា...",
    inventoryScannerReady: "កាមេរ៉ារួចរាល់។ ដាក់ Barcode ក្នុងស៊ុម។",
    inventoryScannerUnavailable: "មិនអាចដំណើរការ Scanner បានទេ។ សូម Refresh ទំព័រ ឬបញ្ចូល Barcode ដោយដៃ។",
    inventoryScannerPermission: "សូមអនុញ្ញាត Camera នៅក្នុងកម្មវិធីរុករក រួចព្យាយាមម្ដងទៀត។",
    inventoryScannerNoCamera: "មិនឃើញកាមេរ៉ាទេ។ សូមពិនិត្យឧបករណ៍ ឬបញ្ចូល Barcode ដោយដៃ។",
    inventoryScannerError: "មិនអាចបើកកាមេរ៉ាបានទេ។ សូមប្រើ HTTPS និងពិនិត្យសិទ្ធិ Camera។",
    inventoryScannerInvalid: "កូដស្កេនត្រូវមានពី 1 ដល់ 50 តួអក្សរ។",
    inventoryScannerStopError: "មានបញ្ហាក្នុងការបិទកាមេរ៉ា។ សូមពិនិត្យថាកាមេរ៉ាបានបិទហើយ។",
    inventoryLookup: "ស្វែងរក",
    inventorySave: "រក្សាទុកព័ត៌មាន",
    inventoryExport: "Export CSV",
    inventoryRefresh: "ធ្វើបច្ចុប្បន្នភាព",
    inventoryListTitle: "បញ្ជីមតិត្រឡប់ឥវ៉ាន់",
    inventorySearch: "ស្វែងរកក្នុងបញ្ជី",
    inventoryCreatedAt: "ថ្ងៃរក្សាទុក",
    inventoryActions: "សកម្មភាព",
    inventoryEdit: "កែប្រែ",
    inventoryDelete: "លុប",
    inventoryUpdate: "រក្សាទុកការកែប្រែ",
    inventoryCancelEdit: "បោះបង់ការកែ",
    inventoryEditing: "កំពុងកែប្រែរបាយការណ៍។",
    inventoryDeleting: "កំពុងលុបរបាយការណ៍...",
    inventoryAdminPermissionError: "Supabase បដិសេធសិទ្ធិ Admin។ សូមចូលជាអ្នក Admin ហើយដំណើរការ migration 20261205033000_admin_inventory_reports_edits.sql។",
    inventoryUpdated: "បានកែប្រែរបាយការណ៍ដោយជោគជ័យ។",
    inventoryUpdateError: "មិនអាចកែប្រែរបាយការណ៍បានទេ។ សូមពិនិត្យសិទ្ធិ Admin និងការភ្ជាប់។",
    inventoryUpdatedRefreshError: "បានកែប្រែរួច ប៉ុន្តែមិនអាចធ្វើបច្ចុប្បន្នភាពបញ្ជីបានទេ។",
    inventoryDeleteConfirm: "តើអ្នកប្រាកដថាចង់លុបរបាយការណ៍របស់ {description} (Barcode {barcode}) មែនទេ?",
    inventoryDeleted: "បានលុបរបាយការណ៍ចេញពីបញ្ជីហើយ។",
    inventoryDeleteError: "មិនអាចលុបរបាយការណ៍បានទេ។ សូមពិនិត្យសិទ្ធិ Admin និងព្យាយាមម្ដងទៀត។",
    inventoryNoReports: "មិនទាន់មានទិន្នន័យក្នុងបញ្ជីទេ។",
    inventoryNoSearchResults: "រកមិនឃើញលទ្ធផលដែលត្រូវគ្នាទេ។",
    inventoryConfigMissing: "មិនទាន់ភ្ជាប់ Supabase ទេ។ សូមកំណត់ Project URL និង publishable key តាមការណែនាំក្នុង README។",
    inventoryLoading: "កំពុងទាញយកបញ្ជីរួម...",
    inventoryLoaded: "បានបង្ហាញព័ត៌មាន {count} កំណត់ត្រា។",
    inventoryLoadError: "មិនអាចទាញយកបញ្ជីបានទេ។ សូមពិនិត្យការភ្ជាប់ និងចុចធ្វើបច្ចុប្បន្នភាពម្ដងទៀត។",
    inventorySaving: "កំពុងរក្សាទុក...",
    inventorySaved: "បានរក្សាទុកព័ត៌មានក្នុងបញ្ជីរួមរួចហើយ។",
    inventorySavedRefreshError: "បានរក្សាទុករួច ប៉ុន្តែមិនអាចធ្វើបច្ចុប្បន្នភាពបញ្ជីបានទេ។ សូមចុចធ្វើបច្ចុប្បន្នភាព។",
    inventorySaveError: "មិនអាចរក្សាទុកបានទេ។ សូមពិនិត្យការភ្ជាប់ ហើយព្យាយាមម្ដងទៀត។",
    inventoryLookingUp: "កំពុងស្វែងរក Barcode...",
    inventoryLookupDone: "បានបំពេញព័ត៌មានផលិតផល។ អ្នកអាចកែប្រែព័ត៌មានមុនរក្សាទុកបាន។",
    inventoryLookupSample: "បានបំពេញព័ត៌មាន Physiolac Step1 400g (1x12)។",
    inventoryLookupNotFound: "រកមិនឃើញព័ត៌មាន Barcode នេះទេ។ សូមបញ្ចូល Description, Category និង Brand ដោយដៃ។",
    inventoryLookupError: "មិនអាចស្វែងរក Barcode បានទេ។ សូមបញ្ចូលព័ត៌មានផលិតផលដោយដៃ។",
    inventoryNothingToExport: "មិនមានកំណត់ត្រាសម្រាប់ Export ទេ។",
    inventoryExported: "បាន Export បញ្ជីជា CSV រួចហើយ។",
    expGuideTitle: "របៀបយកថ្ងៃ EXP",
    expGuideDescription: "របៀបរាប់ខែសម្រាប់កត់ត្រា EXP ប្រចាំខែ",
    expGuideEdit: "កែសម្រួល",
    expGuideEditorTitle: "កែសម្រួលមាតិការ EXP",
    expGuideAddBlock: "បន្ថែមមាតិកា",
    expGuideRemoveBlock: "លុបមាតិកានេះ",
    expGuideBlockType: "ប្រភេទមាតិកា",
    expGuideBlockLead: "អត្ថបទសំខាន់",
    expGuideBlockParagraph: "ការពិពណ៌នា",
    expGuideBlockHeading: "ចំណងជើង",
    expGuideBlockList: "បញ្ជី",
    expGuideBlockSummary: "សេចក្តីសង្ខេបលក្ខខណ្ឌ",
    expSummaryHeading: "សេចក្តីសង្ខេបលក្ខខណ្ឌប្តូរមុនថ្ងៃផុតកំណត់",
    expSummaryCategory: "ប្រភេទ",
    expSummaryExpiry: "ប្តូរមុន",
    expSummaryCondition: "លក្ខខណ្ឌផ្សេងៗ",
    expGuideBlockText: "អត្ថបទ (បើជាបញ្ជី សូមសរសេរមួយបន្ទាត់ក្នុងមួយចំណុច)",
    expSummaryEditorFormat: "មួយជួរ៖ ប្រភេទ|ប្តូរមុន។ បន្ទាប់ជាបញ្ជី ដោយសរសេរ «- » និង Brand ដាក់ «  - »",
    expGuideInvalidContent: "សូមបញ្ចូលមាតិកាត្រឹមត្រូវយ៉ាងហោចណាស់មួយ។",
    expGuideLoadError: "មិនអាចផ្ទុកមាតិកា EXP រួមបានទេ។ កំពុងបង្ហាញមាតិកាលំនាំដើម។",
    expGuideSave: "រក្សាទុក",
    expGuideCancel: "បោះបង់",
    expGuideSaving: "កំពុងរក្សាទុក...",
    expGuideSaveSuccess: "បានរក្សាទុកមគ្គុទ្ទេសក៍ EXP រួចហើយ។",
    expGuideSaveError: "មិនអាចរក្សាទុកមគ្គុទ្ទេសក៍ EXP បានទេ។ សូមពិនិត្យសិទ្ធិ Admin និងការភ្ជាប់ Supabase។",
    wheelEyebrow: "ហ្គេមសំណាង",
    wheelTitle: "កងបង្វិលសំណាង",
    wheelDescription: "បញ្ចូលឈ្មោះអ្នកចូលរួមរហូតដល់ 30 នាក់។ អ្នកឈ្នះនឹងត្រូវដកចេញពីកងបង្វិល។",
    wheelNamesLabel: "បញ្ជីឈ្មោះ (មួយឈ្មោះក្នុងមួយបន្ទាត់)",
    wheelNamesHelp: "អាចបញ្ចូលបានរហូតដល់ 30 ឈ្មោះ។ ឈ្មោះដែលឈ្នះរួច មិនអាចបញ្ចូលវិញបានទេ។",
    wheelSaveNames: "រក្សាទុកបញ្ជីឈ្មោះ",
    wheelReset: "ចាប់ផ្ដើមជុំថ្មី",
    wheelSpin: "បង្វិលឥឡូវនេះ",
    wheelRemaining: "នៅសល់ {count} / {max} នាក់",
    wheelWinnersHeading: "ឈ្មោះអ្នកឈ្នះ",
    wheelNoWinners: "មិនទាន់មានអ្នកឈ្នះ",
    wheelReady: "បញ្ជីឈ្មោះត្រូវបានរក្សាទុករួច។ អាចចាប់ផ្ដើមបង្វិលបាន។",
    wheelNamesSaved: "បានរក្សាទុកឈ្មោះ {count} នាក់។",
    wheelSpinning: "កំពុងបង្វិល...",
    wheelWinner: "{name} ឈ្នះហើយ! ឈ្មោះត្រូវបានដកចេញពីបញ្ជី។",
    wheelTooMany: "អាចបញ្ចូលឈ្មោះបានត្រឹមតែ 30 នាក់ប៉ុណ្ណោះ។",
    wheelDuplicateNames: "មានឈ្មោះស្ទួនក្នុងបញ្ជី។ សូមពិនិត្យម្ដងទៀត។",
    wheelAlreadyWon: "ឈ្មោះ {name} ឈ្នះរួចហើយ ហើយមិនអាចបញ្ចូលមកបង្វិលវិញបានទេ។",
    wheelResetConfirm: "ចាប់ផ្ដើមជុំថ្មី? ឈ្មោះអ្នកឈ្នះនឹងត្រូវបានសម្អាត ហើយឈ្មោះទាំងអស់នឹងត្រឡប់មកកងវិញ។",
    wheelResetDone: "ជុំថ្មីបានចាប់ផ្ដើម។",
    wheelEmpty: "សូមបញ្ចូលឈ្មោះ និងរក្សាទុកបញ្ជីសិន។",
    wheelCanvasLabel: "កងបង្វិលសំណាង មានឈ្មោះ {count} នាក់",
    wheelStorageError: "មិនអាចអានទិន្នន័យចាស់បានទេ។ សូមរក្សាទុកបញ្ជីថ្មី ឬចាប់ផ្ដើមជុំថ្មី។",
    wheelSaveStorageError: "មិនអាចរក្សាទុកទិន្នន័យជុំបានទេ។ សូមពិនិត្យការអនុញ្ញាត ឬទំហំផ្ទុក។",
    stockSupervisorEyebrow: "ព័ត៌មាន",
    stockSupervisorTitle: "លក្ខ័ណ ប្តូក្រុមហ៊ុន",
    stockSupervisorDescription: "បង្ហាញតារាង Brand និងលក្ខ័ណប្តូក្រុមហ៊ុន។",
    monthlyExpTitle: "គណនាថ្ងៃផុតកំណត់ EXP",
    expReadyStatus: "ត្រៀមប្រើ",
    manufactureDateLabel: "ថ្ងៃផលិត EXP",
    expYearLabel: "ចំនួនឆ្នាំ",
    expMonthLabel: "ចំនួនខែ",
    expResultLabel: "ថ្ងៃផុតកំណត់ EXP",
    incomingExpTitle: "លក្ខ័ណ ប្តូក្រុមហ៊ុន",
    companyConditionsCaption: "បញ្ជីលក្ខ័ណប្តូក្រុមហ៊ុន",
    companySearchLabel: "ស្វែងរក Brand ឬប្រភេទ",
    companySearchPlaceholder: "បញ្ចូលឈ្មោះ Brand ឬប្រភេទ",
    companySearchResultCount: "រកឃើញ {count} លទ្ធផល",
    companySearchNoResults: "រកមិនឃើញលទ្ធផល",
    companyCategoryColumn: "Category",
    companyTypeColumn: "ប្រភេទ",
    companyBrandColumn: "Brand",
    companyExpireColumn: "Expire ដែលសាខាត្រូវទទួល",
    companyConditionColumn: "លក្ខខ័ណ្ឌប្តូរ Expire",
    companyCategorySelect: "ជ្រើសរើសប្រភេទ",
    companyCategoryDialogTitle: "ជ្រើសរើសប្រភេទផលិតផល",
    companyCategoryGroup: "ប្រភេទផលិតផល",
    companyCategoryAll: "គ្រប់ Brand និង Category ទាំងអស់",
    companyCategoryNoData: "មិនទាន់មានទិន្នន័យសម្រាប់ប្រភេទនេះទេ។",
    roleDialogTitle: "ជ្រើសរើសប្រភេទអ្នកប្រើ",
    roleDialogDescription: "ជ្រើសរើសសិទ្ធិដែលត្រូវប្រើលើគេហទំព័រ",
    regularUserChoice: "អ្នកប្រើធម្មតា",
    adminUserChoice: "អ្នកគ្រប់គ្រងកំពូល",
    adminUsernameLabel: "លេខទូរស័ព្ទ / ឈ្មោះអ្នកប្រើ",
    adminPasswordLabel: "ពាក្យសម្ងាត់",
    showPassword: "បង្ហាញពាក្យសម្ងាត់",
    hidePassword: "លាក់ពាក្យសម្ងាត់",
    adminLogin: "ចូលជា Super Admin",
    normalNameLabel: "ឈ្មោះអ្នកប្រើ",
    normalPasswordLabel: "ពាក្យសម្ងាត់",
    normalLogin: "ចូលជា Normal User",
    normalLoginRequest: "បង្កើតគណនី និងស្នើសុំចូលប្រើ",
    normalLoginChecking: "កំពុងផ្ទៀងផ្ទាត់គណនី...",
    normalLoginFailed: "មិនអាចចូលបានទេ។ សូមពិនិត្យឈ្មោះ និងពាក្យសម្ងាត់។",
    normalLoginNotFound: "រកមិនឃើញគណនីនេះទេ។ សូមចុច «បង្កើតគណនី និងស្នើសុំចូលប្រើ» ខាងក្រោម។",
    normalLoginNotAuthorized: "គណនីនេះមិនមានសិទ្ធិ Normal User ទេ។",
    normalLoginRequestSending: "កំពុងស្នើសុំចូលប្រើ...",
    normalLoginRequestSent: "បានស្នើសុំចូលប្រើ។ សូមរង់ចាំ Super Admin អនុញ្ញាត។",
    normalLoginRequestDenied: "Super Admin បានបដិសេធសំណើចូលប្រើនេះ។",
    normalLoginRequestError: "មិនអាចស្នើសុំចូលប្រើបានទេ។",
    normalLoginRequestExists: "ឈ្មោះអ្នកប្រើនេះមានរួចហើយ។ សូមចូលដោយប្រើឈ្មោះ និងពាក្យសម្ងាត់នេះ។",
    normalLoginRequestInvalid: "សូមដាក់ឈ្មោះអ្នកប្រើមិនលើស ៨០ តួ និងពាក្យសម្ងាត់ពី ១ ដល់ ១២៨ តួអក្សរ។",
    normalLoginRequestUnavailable: "ប្រព័ន្ធចុះឈ្មោះមិនទាន់បានធ្វើបច្ចុប្បន្នភាពទេ។ សូមឱ្យ Admin deploy user-management Edge Function រួចសាកម្ដងទៀត។",
    normalLoginApprovalPending: "សំណើនេះកំពុងរង់ចាំ Admin អនុញ្ញាត។",
    normalLogout: "ចាកចេញពី Normal User",
    normalLogoutError: "បានចាកចេញក្នុងឧបករណ៍នេះ ប៉ុន្តែមិនអាចបញ្ចប់ Session លើ Server បានទេ។",
    userManagementButton: "គ្រប់គ្រងអ្នកប្រើ",
    userManagementTitle: "គ្រប់គ្រងអ្នកប្រើ",
    userManagementDescription: "បង្កើតអ្នកប្រើថ្មី និងកំណត់សិទ្ធិប្រើប្រាស់",
    newUserNameLabel: "ឈ្មោះ",
    newUserPasswordLabel: "ពាក្យសម្ងាត់",
    newUserRoleLabel: "សិទ្ធិ",
    normalUserRoleOption: "Normal User · Read Only",
    superAdminRoleOption: "Super Admin · Full Access",
    createUserButton: "បង្កើតអ្នកប្រើ",
    userActiveLabel: "គណនីសកម្ម",
    saveUserButton: "រក្សាទុក",
    deleteUserButton: "លុប",
    userManagementLoading: "កំពុងដំណើរការអ្នកប្រើ...",
    userManagementSaving: "កំពុងរក្សាទុក...",
    userManagementCreating: "កំពុងបង្កើតអ្នកប្រើ...",
    userManagementSaved: "បានរក្សាទុកសិទ្ធិដោយជោគជ័យ។",
    userManagementDeleting: "កំពុងលុបអ្នកប្រើ...",
    userManagementDeleted: "បានលុបអ្នកប្រើដោយជោគជ័យ។",
    userManagementCreated: "បានបង្កើតអ្នកប្រើថ្មីដោយជោគជ័យ។",
    userManagementEmpty: "មិនទាន់មានអ្នកប្រើទេ។",
    userManagementLoadError: "មិនអាចទាញអ្នកប្រើបានទេ។",
    userManagementUpdateError: "មិនអាចកែប្រែអ្នកប្រើបានទេ។",
    userManagementDeleteError: "មិនអាចលុបអ្នកប្រើបានទេ។",
    deleteUserConfirm: "តើអ្នកប្រាកដជាចង់លុប User \"{name}\" មែនទេ?",
    userManagementCreateError: "មិនអាចបង្កើតអ្នកប្រើបានទេ។",
    userLastSignIn: "ចូលចុងក្រោយ",
    userNeverSignedIn: "មិនទាន់ចូលប្រើ",
    userLastSignInUnknown: "មិនស្គាល់ពេលចូលចុងក្រោយ",
    resetUserPassword: "កំណត់ Password ថ្មី",
    resetUserPasswordInvalid: "Password ត្រូវមានពី ១ ដល់ ១២៨ តួអក្សរ។",
    resetUserPasswordTitle: "កំណត់ Password ថ្មី",
    resetUserPasswordDescription: "Password ចាស់មិនអាចមើលបានទេ។ កំណត់ Password ថ្មី ហើយចែករំលែកវាដោយសុវត្ថិភាពជាមួយអ្នកប្រើ។",
    resetUserPasswordLabel: "Password ថ្មី",
    resetUserPasswordConfirmLabel: "បញ្ជាក់ Password ថ្មី",
    resetUserPasswordMismatch: "Password ទាំងពីរមិនដូចគ្នាទេ។",
    resetUserPasswordSubmit: "រក្សាទុក Password ថ្មី",
    resetUserPasswordCancel: "បោះបង់",
    resetUserPasswordSaving: "កំពុងកំណត់ Password ថ្មី...",
    resetUserPasswordSaved: "បានកំណត់ Password ថ្មីដោយជោគជ័យ។",
    resetUserPasswordError: "មិនអាចកំណត់ Password ថ្មីបានទេ។",
    loginRequestsTitle: "សំណើចូលប្រើ",
    loginRequestsLoading: "កំពុងដំណើរការសំណើ...",
    loginRequestsSaving: "កំពុងរក្សាទុក...",
    loginRequestsSaved: "បានពិនិត្យសំណើដោយជោគជ័យ។",
    loginRequestsError: "មិនអាចដំណើរការសំណើចូលប្រើបានទេ។",
    loginRequestsEmpty: "មិនមានសំណើចូលប្រើទេ។",
    loginRequestPending: "រង់ចាំពិនិត្យ",
    loginRequestApproved: "បានអនុញ្ញាត",
    loginRequestDenied: "បានបដិសេធ",
    approveLoginRequest: "អនុញ្ញាត",
    denyLoginRequest: "បដិសេធ",
    roleBack: "ត្រឡប់ក្រោយ",
    adminLoginChecking: "កំពុងផ្ទៀងផ្ទាត់គណនី...",
    adminLoginFailed: "មិនអាចចូលបានទេ។ សូមពិនិត្យឈ្មោះ និងពាក្យសម្ងាត់។",
    adminLoginNotAuthorized: "គណនីនេះមិនមានសិទ្ធិអ្នកគ្រប់គ្រងទេ។",
    adminPasswordSetupTitle: "កំណត់ពាក្យសម្ងាត់ Admin",
    adminPasswordSetupDescription: "កំណត់ពាក្យសម្ងាត់ថ្មី ដើម្បីបញ្ចប់ការរៀបចំគណនី។",
    adminNewPasswordLabel: "ពាក្យសម្ងាត់ថ្មី",
    adminConfirmPasswordLabel: "បញ្ជាក់ពាក្យសម្ងាត់ថ្មី",
    adminPasswordMismatch: "ពាក្យសម្ងាត់ទាំងពីរមិនដូចគ្នាទេ។",
    adminPasswordSetupLinkInvalid: "តំណកំណត់ពាក្យសម្ងាត់មិនត្រឹមត្រូវ ឬផុតកំណត់។ សូមស្នើតំណថ្មី។",
    adminPasswordSetupSaving: "កំពុងរក្សាទុកពាក្យសម្ងាត់...",
    adminPasswordSetupFailed: "មិនអាចរក្សាទុកពាក្យសម្ងាត់បានទេ។ សូមស្នើតំណថ្មី ឬពិនិត្យការភ្ជាប់។",
    adminPasswordSave: "រក្សាទុកពាក្យសម្ងាត់",
    adminLogoutError: "បានចាកចេញក្នុងឧបករណ៍នេះ ប៉ុន្តែមិនអាចបញ្ចប់ Session លើ Server បានទេ។",
    adminLogout: "ចាកចេញពី Super Admin",
    companyAddRow: "បន្ថែមព័ត៌មាន",
    companyActionsColumn: "កែប្រែ",
    companyEditorTitle: "កែព័ត៌មានក្នុងតារាង",
    companyEditorCancel: "បោះបង់",
    companyEditorSave: "រក្សាទុក",
    companyEditorGroup: "ក្រុម Category",
    companyEditorNote: "កំណត់សម្គាល់ (បើមាន)",
    companyEditorHighlight: "ពណ៌សម្គាល់",
    companyEditRow: "កែ",
    companyDeleteRow: "លុប",
    companyHighlightNone: "គ្មាន",
    companyHighlightWarning: "ព្រមាន",
    companyHighlightAlert: "សំខាន់",
    companyHighlightSuccess: "បៃតង",
    companyHighlightInfo: "ព័ត៌មាន",
    companyAdminLoading: "កំពុងទាញយកទិន្នន័យតារាង...",
    companyAdminLoadError: "មិនអាចទាញទិន្នន័យរួមបានទេ។ កំពុងបង្ហាញទិន្នន័យដើម។",
    companyAdminSaveSuccess: "បានរក្សាទុកទិន្នន័យរួមរួចរាល់។",
    companyAdminSaveError: "មិនអាចរក្សាទុកបានទេ។ សូមពិនិត្យ Supabase និងសិទ្ធិ Admin។",
    companyDeleteConfirm: "តើអ្នកប្រាកដថាចង់លុបព័ត៌មាននេះមែនទេ?",
    companyMilkPowderNote: "Note: សម្រាប់ទឹកដោះគោម្សៅ Brand BTL ទាំងអស់គឺប្តូរមុន 10ខែ មាន En-lac PRONUBEN Primavita",
    discountHeading: "គណនាតម្លៃក្រោយបញ្ចុះ",
    discountDescription: "បញ្ចូលតម្លៃដើម និងភាគរយបញ្ចុះតម្លៃ",
    originalPrice: "តម្លៃដើម ($)",
    discountRate: "បញ្ចុះតម្លៃ (%)",
    discountResultLabel: "តម្លៃក្រោយបញ្ចុះ",
    calculationLabel: "របៀបគណនា",
    targetHeading: "គណនាភាគរយសម្រេចគោលដៅលក់",
    targetDescription: "ប្រៀបធៀបការលក់ជាក់ស្តែងជាមួយគោលដៅ",
    salesTarget: "គោលដៅលក់ ($)",
    actualSales: "លក់បាន ($)",
    targetResultLabel: "សម្រេចបាន",
    progressLabel: "សម្រេចគោលដៅ",
    profitHeading: "គណនាចំណេញ ឬខាតក្រោយបញ្ចុះ",
    profitDescription: "ប្រៀបធៀបតម្លៃលក់ក្រោយបញ្ចុះនឹងតម្លៃទិញចូល",
    purchasePrice: "តម្លៃទិញចូល ($)",
    salePrice: "តម្លៃលក់ចេញ ($)",
    discountMode: "ជ្រើសរើសរបៀបបញ្ចុះ",
    percentMode: "ភាគរយ",
    percentModeExample: "ឧ. បញ្ចុះ 50%",
    amountMode: "ចំនួនដុល្លារ",
    amountModeExample: "ឧ. បញ្ចុះ $30",
    profitPercentLabel: "បញ្ចុះតម្លៃ (%)",
    profitAmountLabel: "បញ្ចុះតម្លៃ ($)",
    profitResultLabel: "លទ្ធផលក្រោយបញ្ចុះ",
    aboutEyebrow: "អំពីខ្ញុំ",
    aboutTitle: "អំពីខ្ញុំ និងគោលបំណងនៃការបង្កើតគេហទំព័រនេះ",
    close: "បិទ",
    aboutGreetingPrefix: "សួស្តី! ខ្ញុំបាទឈ្មោះ",
    aboutGreetingName: "វ៉ន ដារ៉ា (Vorn Dara)",
    aboutGreetingSuffix: "។",
    aboutParagraph1: "ខ្ញុំមិនមែនជាអ្នកជំនាញផ្នែក IT ឬជាអ្នកអភិវឌ្ឍន៍គេហទំព័រអាជីពនោះទេ។ គេហទំព័រតូចមួយនេះ ត្រូវបានបង្កើតឡើងដោយផ្អែកលើចំណង់ចំណូលចិត្ត ការចង់ចេះចង់ដឹង និងបំណងប្រាថ្នាចង់ស្វែងយល់អ្វីថ្មីៗរបស់ខ្ញុំប៉ុណ្ណោះ។",
    aboutParagraph2: "ខ្ញុំជឿថា ការរៀនសូត្រមិនចាំបាច់ចាប់ផ្ដើមពីភាពជាអ្នកជំនាញនោះទេ ប៉ុន្តែអាចចាប់ផ្ដើមពីការចង់ដឹង ការហ៊ានសាកល្បង និងការមិនបោះបង់នៅពេលជួបបញ្ហា។",
    aboutParagraph3: "ខ្ញុំមិនខ្លាចក្នុងការចាប់ផ្ដើមពីចំណុចសូន្យនោះទេ ព្រោះខ្ញុំជឿថា អ្នកជំនាញគ្រប់រូបក៏ធ្លាប់ជាអ្នកចាប់ផ្ដើមដំបូងដូចគ្នា។ អ្វីដែលសំខាន់ គឺការបន្តរៀន បន្តអភិវឌ្ឍ និងធ្វើឱ្យខ្លួនឯងកាន់តែប្រសើរឡើងជារៀងរាល់ថ្ងៃ។",
    aboutPurposeHeading: "គោលបំណងនៃគេហទំព័រនេះ",
    aboutPurpose1: "គេហទំព័រនេះមិនមែនបង្កើតឡើងដើម្បីបង្ហាញថាខ្ញុំចេះអ្វីៗគ្រប់យ៉ាងនោះទេ ប៉ុន្តែវាជាកន្លែងសម្រាប់សាកល្បង បង្កើត ស្វែងយល់ និងប្រមូលបទពិសោធន៍ថ្មីៗ។",
    aboutPurpose2: "ខ្ញុំមានបំណងប្រើប្រាស់ចំណេះដឹងដែលបានរៀន ដើម្បីបង្កើតឧបករណ៍តូចៗ កម្មវិធី និងគេហទំព័រផ្សេងៗ ដែលអាចជួយសម្រួលដល់ការងារ និងជីវិតប្រចាំថ្ងៃ។",
    aboutPurpose3: "ទោះបីជាគេហទំព័រនេះមិនទាន់ល្អឥតខ្ចោះក៏ដោយ ក៏វាជាស្នាដៃតូចមួយដែលកើតចេញពីការខិតខំប្រឹងប្រែង ការសាកល្បង និងការរៀនសូត្ររបស់ខ្ញុំផ្ទាល់។",
    aboutJourneyHeading: "ដំណើរនៃការរៀនសូត្រ (My Journey)",
    aboutJourney1: "ខ្ញុំសង្ឃឹមថា នៅថ្ងៃអនាគត គេហទំព័រនេះនឹងក្លាយជាកន្លែងមួយដែលអាចបង្ហាញពីការរីកចម្រើនរបស់ខ្ញុំ តាមរយៈស្នាដៃថ្មីៗ និងបទពិសោធន៍ដែលខ្ញុំទទួលបាន។",
    aboutJourney2: "រាល់កំហុសគឺជាមេរៀន រាល់បញ្ហាគឺជាបទពិសោធន៍ ហើយរាល់ការចាប់ផ្ដើមថ្មី គឺជាឱកាសមួយសម្រាប់ការរីកចម្រើន។",
    aboutBeliefsHeading: "ពាក្យដែលខ្ញុំតែងតែជឿជាក់",
    aboutQuote: "«កុំរង់ចាំរហូតដល់ខ្លួនឯងពូកែ ទើបចាប់ផ្ដើមធ្វើអ្វីមួយ។ ចូរហ៊ានចាប់ផ្ដើមពីអ្វីដែលអ្នកមាន ហើយរៀនឱ្យកាន់តែពូកែតាមរយៈអ្វីដែលអ្នកបានធ្វើ»។",
    aboutBelief: "ខ្ញុំជឿថា យើងមិនចាំបាច់ប្រកួតប្រជែងជាមួយអ្នកដទៃគ្រប់ពេលនោះទេ។ គ្រាន់តែធ្វើឱ្យខ្លួនឯងនៅថ្ងៃនេះ ប្រសើរជាងខ្លួនឯងកាលពីម្សិលមិញ ក៏ជាការរីកចម្រើនដ៏មានតម្លៃមួយដែរ។",
    aboutThanks: "ជាចុងក្រោយ ខ្ញុំសូមអរគុណយ៉ាងជ្រាលជ្រៅចំពោះអ្នកដែលបានចំណាយពេលចូលមកទស្សនា និងគាំទ្រស្នាដៃតូចមួយនេះ។ ការចូលទស្សនារបស់អ្នក គឺជាកម្លាំងចិត្តមួយដែលជំរុញឱ្យខ្ញុំបន្តរៀនសូត្រ និងបង្កើតអ្វីថ្មីៗបន្ថែមទៀត។",
    aboutThanksEmphasis: "សូមអរគុណពីចិត្ត!",
    aboutSignatureClosing: "ដោយក្តីគោរព និងអរគុណពីខ្ញុំបាទ",
    aboutSignatureName: "វ៉ន ដារ៉ា (Vorn Dara)",
    contactHeading: "ទំនាក់ទំនង",
    invalidDiscount: "បញ្ចូលតម្លៃ និងភាគរយ 0–100% ឱ្យបានត្រឹមត្រូវ",
    discountSavings: "បញ្ចុះតម្លៃបាន {amount}",
    discountSuffix: "បញ្ចុះ",
    invalidTarget: "បញ្ចូលគោលដៅ និងចំនួនលក់ឱ្យបានត្រឹមត្រូវ",
    targetRemaining: "នៅសល់ {amount} ដើម្បីដល់គោលដៅ",
    targetAbove: "លើសគោលដៅ {amount}",
    targetMet: "សម្រេចបានគោលដៅពេញលេញ",
    invalidProfit: "បញ្ចូលតម្លៃឱ្យបានត្រឹមត្រូវ",
    amountExceedsSale: "ចំនួនបញ្ចុះមិនអាចលើសតម្លៃលក់បានទេ",
    saleAfterDiscount: "តម្លៃលក់ក្រោយបញ្ចុះ៖ {amount}",
    loss: "ខាត {amount}",
    profit: "ចំណេញ {amount}",
    breakEven: "ស្មើដើម $0"
  },
  en: {
    pageTitle: "Dragon Calculator | Sales & Discount Calculator | មួយនាទីក៏មានតម្លៃ",
    creatorName: "មួយនាទីក៏មានតម្លៃ",
    welcome: "Welcome",
    welcomeMessage: "Welcome to Dragon Calculator!",
    introCredit: "Created by មួយនាទីក៏មានតម្លៃ · Dragon Calculator · Bunny by Brian Karungani · LottieFiles",
    skipIntro: "Open the calculator",
    mainLabel: "Sales and discount calculator",
    copyrightNotice: "© 2026 តោះ · Dragon Calculator",
    websiteVersionLabel: "Website version",
    brandTagline: "Possibility",
    languageSelect: "Select language",
    aboutButton: "About",
    feedbackButton: "Send feedback",
    feedbackTitle: "Feedback & Suggestions",
    feedbackDescription: "Share your feedback or ideas without signing in.",
    feedbackNameLabel: "Name",
    feedbackGuestHelp: "No email address or password is needed.",
    feedbackMessageLabel: "Message",
    feedbackSend: "Submit feedback",
    feedbackSending: "Submitting feedback...",
    feedbackSuccess: "Your feedback was submitted successfully. Thank you!",
    feedbackError: "Could not submit feedback. Please try again.",
    feedbackRateLimited: "Too many requests. Please try again later.",
    feedbackUnavailable: "Could not connect to the feedback service.",
    feedbackSignOut: "Sign out",
    feedbackNewTab: "New feedback",
    feedbackHistoryTab: "My feedback",
    feedbackSections: "Feedback sections",
    feedbackSubjectLabel: "Subject",
    feedbackRequiredText: "Please fill out this field.",
    feedbackCategoryLabel: "Category",
    feedbackSelectOption: "Select",
    feedbackCategoryBug: "Bug Report",
    feedbackCategorySuggestion: "Suggestion",
    feedbackCategoryImprovement: "Improvement",
    feedbackCategoryOther: "Other",
    feedbackPriorityLabel: "Priority",
    feedbackPriorityLow: "Low",
    feedbackPriorityMedium: "Medium",
    feedbackPriorityHigh: "High",
    feedbackPriorityUrgent: "Urgent",
    feedbackScreenshotLabel: "Screenshot (optional)",
    feedbackScreenshotHint: "PNG, JPG, or WEBP · Up to 5 MB",
    feedbackScreenshotTypeError: "Choose a PNG, JPG, or WEBP image.",
    feedbackScreenshotSizeError: "The image must be 5 MB or smaller.",
    feedbackSearchLabel: "Search",
    feedbackSearchPlaceholder: "Search subject or message",
    feedbackFilterAllCategories: "All categories",
    feedbackStatusLabel: "Status",
    feedbackFilterAllStatuses: "All statuses",
    feedbackStatusPending: "Pending",
    feedbackStatusReviewing: "Reviewing",
    feedbackStatusResolved: "Resolved",
    feedbackStatusRejected: "Rejected",
    feedbackHistoryLoading: "Loading feedback history...",
    feedbackHistoryError: "Could not load feedback history. Please try again.",
    feedbackHistoryEmpty: "You have not submitted any feedback yet.",
    feedbackHistoryNoResults: "No feedback matches your search.",
    feedbackDateLabel: "Submitted",
    feedbackReplyLabel: "Administrator reply",
    feedbackReplyDateLabel: "Replied",
    feedbackNoReply: "No reply yet.",
    feedbackNotifications: "Notifications",
    feedbackNotificationMarkAll: "Mark all as read",
    feedbackNotificationMarkRead: "Mark as read",
    feedbackNotificationLoading: "Loading notifications...",
    feedbackNotificationError: "Could not load notifications. Please try again.",
    feedbackNotificationEmpty: "You don't have any notifications yet.",
    feedbackNotificationReplyTitle: "An administrator replied to your feedback",
    feedbackNotificationOpenFeedback: "Open feedback",
    feedbackNotificationReadError: "Could not update the notification.",
    feedbackBackToHistory: "Back to my feedback",
    feedbackAttachmentOpen: "View screenshot",
    feedbackAttachmentLoading: "Opening screenshot...",
    feedbackAttachmentError: "Could not open the screenshot.",
    feedbackEmailWarning: "Your feedback was saved, but the administrator email notification could not be sent.",
    feedbackSubmitLoading: "Submitting...",
    settingsButton: "Settings",
    settingsEyebrow: "PREFERENCES",
    settingsTitle: "Settings",
    themeSettingLabel: "Appearance",
    themeSettingDescription: "Choose between light and dark appearance.",
    themeOptionsLabel: "Choose an appearance",
    languageSettingLabel: "Language",
    languageSettingDescription: "Choose the language used in the app.",
    darkMode: "Dark mode",
    lightMode: "Light mode",
    natureMode: "Nature theme",
    khmerTheme: "Khmer style",
    galaxyTheme: "Galaxy theme",
    enableDarkMode: "Enable dark mode",
    enableLightMode: "Enable light mode",
    enableNatureMode: "Enable Nature theme",
    enableKhmerTheme: "Enable Khmer style",
    enableGalaxyTheme: "Enable Galaxy theme",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mobileNavLabel: "App navigation",
    mobileNavHome: "Home",
    mobileNavScan: "Scan",
    mobileNavInventory: "Inventory",
    mobileNavReports: "Reports",
    mobileNavProfile: "Profile",
    mobileHomeEyebrow: "DRAGON · BUSINESS TOOLS",
    mobileHomeTitle: "Manage sales and inventory",
    mobileHomeDescription: "Calculate, look up items, and review inventory reports in one place.",
    mobileHomeQuickActions: "Quick access",
    mobileHomeScanAction: "Scan barcode",
    mobileHomeInventoryAction: "Find an item",
    mobileHomeReportsAction: "Reports",
    mobileHomeCalculatorAction: "Calculators",
    hideMenu: "Hide menu",
    showMenu: "Show menu",
    normalUserLabel: "Normal User",
    adminUserLabel: "Super Admin",
    normalUserDetails: "Read Only",
    adminUserDetails: "Full Access",
    adminPasswordChangeButton: "Change Password",
    adminPasswordChangeTitle: "Change Password",
    adminCurrentPasswordLabel: "Current Password",
    adminPasswordChangeCancel: "Cancel",
    adminPasswordChangeSave: "Save Password",
    adminPasswordChangeSaving: "Changing password...",
    adminPasswordChangeSuccess: "Password changed successfully.",
    adminPasswordChangeMismatch: "The new passwords do not match.",
    adminPasswordChangeFailed: "Could not change the password. Check your current password and connection.",
    adminPasswordChangeNotAuthorized: "Sign in as Admin again before changing the password.",
    adminFeedbackNav: "Manage feedback",
    adminStorageNav: "Storage",
    adminStorageTitle: "Storage usage",
    adminStorageDescription: "Track file usage in Supabase Storage against the project quota.",
    adminStorageUsed: "Used",
    adminStorageQuota: "Storage quota",
    adminStorageRemaining: "Remaining",
    adminStoragePercent: "{percent}% used",
    adminStorageProgressLabel: "Percentage of storage used",
    adminStorageWarning: "Storage usage has reached {percent}%. Review the project's storage quota.",
    adminStorageBuckets: "Usage by bucket",
    adminStorageBucketsDescription: "Total file size stored in each bucket.",
    adminStorageNoBuckets: "There are no files in Storage yet.",
    adminStorageLoading: "Loading storage usage...",
    adminStorageError: "Could not load storage usage. Check that the Edge Function and storage quota are configured, then try again.",
    adminStorageUpdated: "Updated: {date}",
    adminFeedbackBrand: "Feedback Admin",
    adminFeedbackSubtitle: "Feedback management center",
    adminFeedbackNavLabel: "Feedback management navigation",
    adminFeedbackOverview: "Overview",
    adminFeedbackQueue: "Feedback",
    adminFeedbackReturn: "Return to calculator",
    adminFeedbackStatsLabel: "Feedback statistics",
    adminFeedbackTotal: "Total feedback",
    adminFeedbackUrgent: "Urgent feedback",
    adminFeedbackRecentActivity: "Recent admin activity",
    adminFeedbackActivityDescription: "Status and reply audit trail",
    adminFeedbackViewQueue: "View feedback",
    adminFeedbackQueueDescription: "Search and manage user feedback",
    adminFeedbackRefresh: "Refresh",
    adminFeedbackSearchPlaceholder: "Search subject or message",
    adminFeedbackAllPriorities: "All priorities",
    adminFeedbackAllStatuses: "All statuses",
    adminFeedbackSort: "Sort",
    adminFeedbackNewest: "Newest first",
    adminFeedbackOldest: "Oldest first",
    adminFeedbackPaginationLabel: "Feedback pages",
    adminFeedbackPrevious: "Previous",
    adminFeedbackNext: "Next",
    adminFeedbackPageStatus: "Page {page}/{pages}",
    adminFeedbackLoading: "Loading feedback...",
    adminFeedbackError: "Could not load feedback. Please try again.",
    adminFeedbackDenied: "Your administrator session is invalid or unauthorized.",
    adminFeedbackEmpty: "There is no feedback yet.",
    adminFeedbackNoResults: "No feedback matches these filters.",
    adminFeedbackNoActivity: "There is no administrator activity yet.",
    adminFeedbackActivityLoading: "Loading activity...",
    adminFeedbackActivityError: "Could not load the activity log.",
    adminFeedbackActivityStatusChanged: "Status changed",
    adminFeedbackActivityReplyChanged: "Reply sent or updated",
    adminFeedbackActivityBothChanged: "Status and reply updated",
    adminFeedbackActivityStatus: "Status: {status}",
    adminFeedbackActivityReply: "Administrator reply updated",
    adminFeedbackOpen: "View details",
    adminFeedbackBackToQueue: "Back to feedback",
    adminFeedbackDetails: "Feedback details",
    adminFeedbackSubmitter: "Submitted by",
    adminFeedbackEmailUnavailable: "Name unavailable",
    adminFeedbackCurrentReply: "Current administrator reply",
    adminFeedbackNoReply: "No reply yet.",
    adminFeedbackChangeStatus: "Change status",
    adminFeedbackSaveStatus: "Save status",
    adminFeedbackReplyHeading: "Reply to user",
    adminFeedbackReplyPlaceholder: "Write an administrator reply...",
    adminFeedbackReplyStatusLabel: "Status after replying",
    adminFeedbackReplyHistory: "Reply history",
    adminFeedbackReplyHistoryLoading: "Loading reply history...",
    adminFeedbackReplyHistoryError: "Could not load reply history.",
    adminFeedbackReplyHistoryEmpty: "There is no reply history yet.",
    adminFeedbackSendReply: "Send reply",
    adminFeedbackStatusSaved: "Feedback status updated.",
    adminFeedbackReplySaved: "Reply saved and action recorded.",
    adminFeedbackActionError: "Could not save this change. Please try again.",
    adminFeedbackConfirmTitle: "Confirm action",
    adminFeedbackConfirmMessage: "Are you sure you want to continue?",
    adminFeedbackConfirmStatus: "Change the status to {status}?",
    adminFeedbackConfirmReply: "Send this reply to the user?",
    adminFeedbackConfirmReplyWithStatus: "Send this reply and change the status to {status}?",
    adminFeedbackCancel: "Cancel",
    userProfileMenuLabel: "User profile",
    userProfileButtonLabel: "{role} profile",
    toolTabList: "Calculator functions",
    calculateTab: "Calculate",
    calculateTabNote: "Calculator tools",
    calculateHeading: "Calculator tools",
    calculateDescription: "All calculator functions are available here.",
    homeClockKicker: "PHNOM PENH · GMT+7",
    homeClockTitle: "Modern Khmer clock",
    homeClockLive: "Current time",
    homeClockTimezone: "Phnom Penh time · GMT+7",
    homeClockAnalogLabel: "Analog clock",
    homeClockModeLabel: "Clock display",
    homeClockBoth: "Both",
    homeClockAnalog: "Analog",
    homeClockDigital: "Digital",
    homeClockFormat: "Time format",
    homeClock12Hour: "12-hour",
    homeClock24Hour: "24-hour",
    homeClockSeconds: "Seconds",
    homeClockShowSeconds: "Show",
    homeClockHideSeconds: "Hide",
    homeClockAM: "AM",
    homeClockPM: "PM",
    calculatorPrompt: "Choose the calculator you want to use.",
    chooseCalculator: "Choose a calculator",
    chooseDifferentCalculator: "Choose another calculator",
    calculatorChooserTitle: "Choose a calculator",
    calculatorChooserDescription: "Select a function to open it.",
    expDescription: "Enter the manufacture date and duration to find the expiration date.",
    calculateExpButton: "Calculate",
    appsTab: "Other apps",
    appsTabNote: "More tools",
    appsHeading: "Other apps",
    appsDescription: "Choose an app to use.",
    gamesNavTitle: "Games",
    klaKloukTitle: "Khmer Kla Klouk",
    klaKloukDescription: "Play Kla Klouk with AI players using virtual money.",
    enterGameFullscreen: "Full screen",
    exitGameFullscreen: "Exit full screen",
    gameFullscreenUnavailable: "Could not open the game in full screen.",
    gameLoadFailed: "The game could not load. Go back and try opening it again.",
    typingGameTitle: "Khmer & English Typing Master",
    typingGameLoading: "Loading game…",
    typingGameLoadFailed: "The typing game could not load. Go back and try opening it again.",
    backToApps: "Back to app choices",
    artworkStudioNav: "Artwork Studio",
    babyStudioTitle: "Baby Artwork Studio",
    babyStudioSubtitle: "Create baby product promotions with soft, ready-made designs.",
    babyStudioActions: "Studio actions",
    babyStudioUndo: "Undo",
    babyStudioRedo: "Redo",
    babyStudioPreview: "Preview",
    babyStudioDownload: "Download Artwork",
    babyStudioTemplates: "Template library",
    babyStudioTemplatesDescription: "Choose a layout to start with",
    babyStudioSearchLabel: "Search templates",
    babyStudioSearchPlaceholder: "Search by template name or category",
    babyStudioCategoryAll: "All",
    babyStudioCategoryDiscount: "Discount Sale",
    babyStudioCategoryBogo: "Buy 2 Get 1",
    babyStudioCategoryPrice: "Price",
    babyStudioCategorySpecialOffer: "Special Offer",
    babyStudioCategoryNewArrival: "New Arrival",
    babyStudioCategoryClearance: "Clearance Sale",
    babyStudioCategoryFlash: "Flash Sale",
    babyStudioCategoryBundle: "Special Bundle",
    babyStudioCategoryBranding: "Brand identity",
    babyStudioTools: "Studio tools",
    babyStudioTabTemplates: "Templates",
    babyStudioTabElements: "Elements",
    babyStudioTabText: "Text",
    babyStudioTabUploads: "Uploads",
    babyStudioTabTools: "Tools",
    babyStudioTabApps: "Apps",
    babyStudioElementsDescription: "Select and manage canvas elements",
    babyStudioTextDescription: "Add new text or edit the current template text",
    babyStudioUploadsDescription: "Add or choose a product image",
    babyStudioToolsDescription: "Canvas size and colors",
    babyStudioAppsDescription: "Preview and export your design",
    babyStudioAppsHelp: "Export your artwork as PNG, JPG, or PDF.",
    babyStudioNoTemplates: "No templates match your search.",
    babyStudioUseTemplate: "Use This Template",
    babyStudioTemplateApplied: "Template loaded into the editor.",
    babyStudioCategories: "Template categories",
    babyStudioCategoryFeatured: "Featured",
    babyStudioCategoryNewborn: "Newborn",
    babyStudioCategoryMilestones: "Milestones",
    babyStudioCategoryPromotions: "Promotions",
    babyStudioTemplateOne: "Baby Care Week",
    babyStudioTemplateTwo: "Little One Arrival",
    babyStudioTemplateThree: "Tiny Treasures",
    babyStudioTemplateSelected: "Selected",
    babyStudioTemplateNew: "New",
    babyStudioTemplateCategory: "Product promotion",
    babyStudioWorkspace: "Design canvas",
    babyStudioCanvasLabel: "Artwork preview",
    babyStudioPosterAccessible: "Baby Care Week promotional artwork",
    babyStudioPosterEyebrow: "BABY CARE WEEK",
    babyStudioPosterTitle: "Little bundles. Big smiles.",
    babyStudioPosterDescription: "Everyday essentials for your little one",
    babyStudioPosterOffer: "BUY 1 · GET 1",
    babyStudioPosterFooter: "Celebrate the little moments",
    babyStudioProperties: "Design properties",
    babyStudioPropertiesDescription: "Settings for the current template",
    babyStudioTemplateSetting: "Template",
    babyStudioCanvasSetting: "Canvas size",
    babyStudioPortrait: "Portrait",
    babyStudioSquare: "Square",
    babyStudioStory: "Story",
    babyStudioLandscape: "Landscape",
    babyStudioBackgroundSetting: "Background",
    babyStudioPalette: "Background color palette",
    babyStudioBlue: "Baby blue",
    babyStudioPink: "Pastel pink",
    babyStudioCream: "Cream",
    babyStudioWhite: "White",
    babyStudioTextSetting: "Text",
    babyStudioEyebrowLabel: "Top label",
    babyStudioHeadlineLabel: "Headline",
    babyStudioDescriptionLabel: "Description",
    babyStudioHeadlineValue: "Little bundles...",
    babyStudioOfferLabel: "Promotion",
    babyStudioFooterLabel: "Footer text",
    babyStudioDesignSetting: "Design",
    babyStudioAccentSetting: "Accent color",
    babyStudioTextColorSetting: "Text color",
    babyStudioProductImageLabel: "Sample product image",
    babyStudioProductBottle: "Baby care bottle",
    babyStudioProductWipes: "Baby wipes pack",
    babyStudioProductToy: "Soft toy",
    babyStudioProductSet: "Baby care gift set",
    babyStudioHeadlineSizeLabel: "Headline size",
    babyStudioDecorationsLabel: "Show decorations",
    babyStudioLayers: "Layers",
    babyStudioLayerBackground: "Background",
    babyStudioLayerTitle: "Headline",
    babyStudioLayerOffer: "Promotion badge",
    babyStudioActionsComingSoon: "Add and arrange vector shapes, save projects, and export SVG artwork.",
    stockWithdrawalsEyebrow: "INVENTORY",
    stockWithdrawalsTitle: "Stock withdrawal log",
    stockWithdrawalsMenuTitle: "Stock withdrawal log",
    stockWithdrawalsDescription: "Regular users can add records; admins can set their review status. This log does not change stock quantities.",
    stockWithdrawalTypeLabel: "Reason for withdrawal",
    stockWithdrawalTypePlaceholder: "Select a reason",
    stockWithdrawalDamaged: "Damaged goods",
    stockWithdrawalExpired: "Expired",
    stockWithdrawalPromotion: "Promotion / Overseas",
    stockWithdrawalOther: "Other reason",
    stockWithdrawalQuantityLabel: "Quantity removed",
    stockWithdrawalNoteLabel: "Additional note",
    stockWithdrawalSave: "Save record",
    stockWithdrawalReviewLabel: "Review status",
    stockWithdrawalPending: "Not reviewed",
    stockWithdrawalReviewed: "Reviewed",
    stockWithdrawalReviewSaving: "Saving review status...",
    stockWithdrawalReviewSaved: "Review status updated.",
    stockWithdrawalReviewSaveError: "Could not update the review status.",
    stockWithdrawalSearchLabel: "Search barcode or description",
    stockWithdrawalSearchPlaceholder: "Enter barcode or product name",
    stockWithdrawalFilterLabel: "Filter by type",
    stockWithdrawalAllTypes: "All types",
    stockWithdrawalRecordMeta: "Barcode {barcode} · Quantity {quantity} · Recorded {date}",
    stockWithdrawalsLoading: "Loading withdrawal records...",
    stockWithdrawalsLoadError: "Could not load withdrawal records. Please try again.",
    stockWithdrawalsMigrationRequired: "The withdrawal log table is missing. Ask an admin to apply the new migration.",
    stockWithdrawalsConfigMissing: "Supabase withdrawal records are not configured.",
    stockWithdrawalsNoRecords: "There are no withdrawal records yet.",
    stockWithdrawalsNoMatches: "No records match your search.",
    stockWithdrawalsSummary: "{count} records",
    stockWithdrawalLoading: "Saving withdrawal record...",
    stockWithdrawalSaved: "Withdrawal record saved.",
    stockWithdrawalSaveError: "Could not save the withdrawal record. Please try again.",
    stockWithdrawalInvalid: "Check the barcode, description, type, and quantity.",
    stockWithdrawalUpdate: "Save changes",
    stockWithdrawalCancelEdit: "Cancel edit",
    stockWithdrawalEdit: "Edit",
    stockWithdrawalDelete: "Delete",
    stockWithdrawalUpdating: "Saving changes...",
    stockWithdrawalUpdated: "Withdrawal record updated.",
    stockWithdrawalUpdateError: "Could not update the withdrawal record. Please try again.",
    stockWithdrawalDeleting: "Deleting withdrawal record...",
    stockWithdrawalDeleted: "Withdrawal record deleted.",
    stockWithdrawalDeleteError: "Could not delete the withdrawal record. Please try again.",
    stockWithdrawalDeleteConfirm: "Delete the withdrawal record for {name} (barcode {barcode})?",
    stockAlertsEyebrow: "INVENTORY",
    stockAlertsTitle: "Stock alerts",
    stockAlertsMenuTitle: "Stock withdrawal log",
    stockAlertsDescription: "Check low stock and products approaching their expiry dates.",
    stockAlertsRefresh: "Refresh",
    stockAlertsLoading: "Loading stock data...",
    stockAlertsLoadError: "Could not load stock data. Please try again.",
    stockAlertsMigrationRequired: "The stock table is missing in Supabase. Ask an admin to apply the stock migration.",
    stockAlertsConfigMissing: "Supabase stock data is not configured.",
    stockAlertsNoData: "No stock products have been entered yet.",
    stockAlertsNoAlerts: "There are no low-stock or upcoming-expiry alerts.",
    stockAlertsSummary: "{lowCount} low-stock products · {expiryCount} expiring/expired batches",
    stockAlertsLowStock: "Low stock",
    stockAlertsExpiring: "Expiring soon",
    stockAlertsLowStockItem: "{name} ({barcode}) — available {quantity}, minimum {minimum}.",
    stockAlertsExpiringItem: "{name} ({barcode}) — batch quantity {quantity}, expires {date}: {status}.",
    stockAlertsExpired: "already expired",
    stockAlertsToday: "expires today",
    stockAlertsDaysLeft: "{days} days left",
    stockExpiryNoticeLabel: "Notify before expiry (days)",
    stockExpiryNoticeHelp: "This setting is saved on this device.",
    stockExpiryNoticeSaved: "Expiry notice period saved.",
    stockExpiryNoticeInvalid: "Enter a number of days from 0 to 365.",
    stockExpiryNoticeStorageError: "Could not save this setting on the current device.",
    stockDuplicateProductBarcode: "This barcode already exists. Select that product from the list.",
    stockAdminEyebrow: "ADMIN",
    stockAdminTitle: "Manage stock data",
    stockAdminDescription: "Add products, stock quantities, and expiry dates by batch.",
    stockAdminLoading: "Saving stock data...",
    stockAdminSaveSuccess: "Stock data saved.",
    stockAdminSaveError: "Could not save stock data. Please try again.",
    stockAdminDeleteSuccess: "Stock batch deleted.",
    stockAdminDeleteError: "Could not delete the stock batch. Please try again.",
    stockProductSelectLabel: "Select a product",
    stockNewProductOption: "New product",
    stockBarcodeLabel: "Barcode",
    stockProductNameLabel: "Product name",
    stockProductCategoryLabel: "Category",
    stockProductBrandLabel: "Brand",
    stockMinimumQuantityLabel: "Minimum stock level",
    stockBatchQuantityLabel: "Quantity in this batch",
    stockExpiryDateLabel: "Expiry date",
    stockAddBatch: "Save batch",
    stockUpdateBatch: "Save changes",
    stockCancelEdit: "Cancel edit",
    stockAdminNoBatches: "No stock products or batches have been added.",
    stockAdminBatchMeta: "Quantity {quantity} · expires {date}",
    stockEditBatch: "Edit batch",
    stockDeleteBatch: "Delete batch",
    stockDeleteConfirm: "Delete the batch for {name} expiring on {date}?",
    inventoryNavTitle: "Inventory",
    inventoryTitle: "Item Feedback",
    inventoryEyebrow: "SHARED LIST",
    inventoryDescription: "Scan a barcode to fill in product details, then save feedback to the shared list.",
    inventoryCatalogTitle: "Search Product Codes",
    inventoryCatalogDescription: "Browse and search every catalog code with its description, category, and brand.",
    giftSetSlowMoveMenuTitle: "Gift Set for Product Slow Move -AP",
    giftSetSlowMoveSubmenuTitle: "Gift Set Report",
    giftSetSlowMoveEyebrow: "AP Sales Report",
    giftSetSlowMoveTitle: "Gift Set for Product Slow Move -AP",
    giftSetSlowMoveDescription: "Create a Gift Set report for slow-moving products and export it as PDF.",
    giftSetReportDate: "Report date",
    giftSetReportBranch: "Branch / Area",
    giftSetReportPreparedBy: "Prepared by",
    giftSetReportNote: "Notes",
    giftSetItemsTitle: "Gift Set / Slow-Move Products",
    giftSetAddItem: "Add product",
    giftSetSlowMoveReason: "Slow-Move Reason",
    giftSetAction: "Action / Solution",
    giftSetExportPdf: "Export PDF",
    giftSetClear: "Clear",
    giftSetPdfHint: "Choose Save as PDF in the print dialog.",
    giftSetDraftSaveError: "Could not save the report draft. Check browser storage permissions or available storage.",
    inventoryCatalogSearchLabel: "Search code, description, category, or brand",
    inventoryCatalogSearchPlaceholder: "Enter a code or product name",
    inventoryCatalogExactMatch: "Exact code match",
    inventoryCatalogCatalogReady: "Fast search across the complete catalog",
    inventoryCatalogCatalogReadyHint: "Search by code, description, category, or brand.",
    inventoryCatalogTotalProducts: "Total products",
    inventoryCatalogTotalCategories: "Total categories",
    inventoryCatalogTotalBrands: "Total brands",
    inventoryCatalogAllCategories: "All categories",
    inventoryCatalogAllBrands: "All brands",
    inventoryCatalogCost: "Cost",
    inventoryCatalogPrice: "Price",
    inventoryCatalogCode: "Code / Barcode",
    inventoryCatalogLoading: "Loading catalog codes...",
    inventoryCatalogLoadError: "Could not load the catalog. Check your connection and try again.",
    inventoryCatalogCount: "Showing {start}–{end} of {count} results ({total} catalog codes).",
    inventoryCatalogNoResults: "No matching catalog codes found.",
    inventoryCatalogPaginationLabel: "Catalog pages",
    inventoryCatalogPageStatus: "Page {page} of {pages}",
    inventoryCatalogPrevious: "Previous",
    inventoryCatalogNext: "Next",
    inventoryCatalogAdd: "Add product code",
    inventoryCatalogActions: "Actions",
    inventoryCatalogEdit: "Edit",
    inventoryCatalogDelete: "Delete code",
    inventoryCatalogDescriptionField: "Description",
    inventoryCatalogSave: "Save",
    inventoryCatalogCancel: "Cancel",
    inventoryCatalogSaveSuccess: "Product code saved successfully.",
    inventoryCatalogSaveError: "Could not save this code. Check administrator access and the Supabase connection.",
    inventoryCatalogSyncError: "Could not load catalog changes. Check the Supabase migration and connection.",
    inventoryCatalogMigrationRequired: "The Supabase catalog table is missing. Run supabase/migrations/20261205023000_admin_product_catalog_edits.sql in the SQL Editor, then reload the page.",
    inventoryCatalogDuplicate: "This code already exists in the catalog.",
    inventoryCatalogDeleteConfirm: "Are you sure you want to delete code {code} from the catalog?",
    inventoryCatalogDeleteSuccess: "Product code deleted from the catalog.",
    inventoryCatalogDeleteError: "Could not delete the product code. Please try again.",
    inventoryCatalogDeleteMigrationRequired: "Run supabase/migrations/20261205030500_admin_product_catalog_soft_delete.sql in the Supabase SQL Editor, then reload to enable code deletion.",
    inventoryBarcode: "Barcode",
    inventoryProductDescription: "Description",
    inventoryCategory: "Category",
    inventoryBrand: "Brand",
    inventoryQuantity: "QTY",
    inventoryReason: "Reason",
    inventorySolution: "Solution",
    inventoryScanHelp: "Scan a barcode or enter a code, then press Enter.",
    inventoryCodeSuggestionsLabel: "Matching product codes",
    inventoryCodeSuggestionCode: "Barcode: {code}",
    inventoryCodeSuggestionPrompt: "Choose a product to confirm its full barcode.",
    inventoryLookupDoneWithCode: "Product details found. Full barcode: {code}.",
    inventoryScanCamera: "Scan with camera",
    inventoryScannerTitle: "Scan barcode",
    inventoryScannerDescription: "Place a barcode or code inside the camera frame. EAN-13, EAN-8, UPC-A, UPC-E, ITF, Code 128, and Code 39 are supported.",
    inventoryScannerView: "Barcode scanner camera view",
    inventoryScannerStarting: "Starting camera...",
    inventoryScannerReady: "Camera ready. Place a barcode inside the frame.",
    inventoryScannerUnavailable: "The scanner is unavailable. Refresh the page or enter the barcode manually.",
    inventoryScannerPermission: "Allow camera access in your browser settings, then try again.",
    inventoryScannerNoCamera: "No camera was found. Check your device or enter the barcode manually.",
    inventoryScannerError: "Could not start the camera. Use HTTPS and check camera permissions.",
    inventoryScannerInvalid: "Scanned codes must be 1–50 characters long.",
    inventoryScannerStopError: "There was a problem stopping the camera. Check that it is no longer active.",
    inventoryLookup: "Look up",
    inventorySave: "Save report",
    inventoryExport: "Export CSV",
    inventoryRefresh: "Refresh",
    inventoryListTitle: "Item feedback list",
    inventorySearch: "Search the list",
    inventoryCreatedAt: "Saved at",
    inventoryActions: "Actions",
    inventoryEdit: "Edit",
    inventoryDelete: "Delete",
    inventoryUpdate: "Save changes",
    inventoryCancelEdit: "Cancel edit",
    inventoryEditing: "Editing report.",
    inventoryDeleting: "Deleting report...",
    inventoryAdminPermissionError: "Supabase denied Admin access. Sign in as Admin and apply migration 20261205033000_admin_inventory_reports_edits.sql.",
    inventoryUpdated: "Report updated successfully.",
    inventoryUpdateError: "Could not update the report. Check administrator access and the connection.",
    inventoryUpdatedRefreshError: "The report was updated, but the list could not be refreshed.",
    inventoryDeleteConfirm: "Are you sure you want to delete the report for {description} (Barcode {barcode})?",
    inventoryDeleted: "Report deleted from the list.",
    inventoryDeleteError: "Could not delete the report. Check administrator access and try again.",
    inventoryNoReports: "There are no reports in the list yet.",
    inventoryNoSearchResults: "No matching reports found.",
    inventoryConfigMissing: "Supabase is not connected. Set the Project URL and publishable key as described in README.",
    inventoryLoading: "Loading the shared list...",
    inventoryLoaded: "Showing {count} report(s).",
    inventoryLoadError: "Could not load the list. Check your connection and try refreshing.",
    inventorySaving: "Saving...",
    inventorySaved: "The report was saved to the shared list.",
    inventorySavedRefreshError: "The report was saved, but the list could not be refreshed. Please refresh.",
    inventorySaveError: "Could not save the report. Check your connection and try again.",
    inventoryLookingUp: "Looking up barcode...",
    inventoryLookupDone: "Product details filled in. You can edit them before saving.",
    inventoryLookupSample: "Physiolac Step1 400g (1x12) details filled in.",
    inventoryLookupNotFound: "No product details found for this barcode. Enter the description, category, and brand manually.",
    inventoryLookupError: "Could not look up this barcode. Enter the product details manually.",
    inventoryNothingToExport: "There are no reports to export.",
    inventoryExported: "The list was exported as CSV.",
    expGuideTitle: "How to Select EXP Dates",
    expGuideDescription: "How to count months when recording monthly EXP",
    expGuideEdit: "Edit guide",
    expGuideEditorTitle: "Edit EXP guide",
    expGuideAddBlock: "Add content",
    expGuideRemoveBlock: "Remove this content",
    expGuideBlockType: "Content type",
    expGuideBlockLead: "Emphasis",
    expGuideBlockParagraph: "Description",
    expGuideBlockHeading: "Heading",
    expGuideBlockList: "List",
    expGuideBlockSummary: "Conditions summary",
    expSummaryHeading: "Summary of return conditions before expiry",
    expSummaryCategory: "Category",
    expSummaryExpiry: "Return before",
    expSummaryCondition: "Other conditions",
    expGuideBlockText: "Text (for a list, enter one item per line)",
    expSummaryEditorFormat: "One row: Category|Return before. Then use '- ' for conditions and '  - ' for brands.",
    expGuideInvalidContent: "Enter at least one valid content block.",
    expGuideLoadError: "Could not load the shared EXP guide. Showing the default content.",
    expGuideSave: "Save",
    expGuideCancel: "Cancel",
    expGuideSaving: "Saving...",
    expGuideSaveSuccess: "The EXP guide was saved.",
    expGuideSaveError: "Could not save the EXP guide. Check administrator access and the Supabase connection.",
    wheelEyebrow: "LUCKY GAME",
    wheelTitle: "Lucky Spin Wheel",
    wheelDescription: "Enter up to 30 participant names. Each winner is removed from the wheel.",
    wheelNamesLabel: "Names (one per line)",
    wheelNamesHelp: "Enter up to 30 names. A winner cannot be added back to the same game.",
    wheelSaveNames: "Save participant list",
    wheelReset: "Start a new game",
    wheelSpin: "Spin the wheel",
    wheelRemaining: "{count} / {max} participants remaining",
    wheelWinnersHeading: "Winners",
    wheelNoWinners: "No winners yet.",
    wheelReady: "Your list is saved. The wheel is ready.",
    wheelNamesSaved: "Saved {count} participant names.",
    wheelSpinning: "Spinning...",
    wheelWinner: "{name} wins! Their name has been removed from the wheel.",
    wheelTooMany: "You can enter up to 30 names.",
    wheelDuplicateNames: "Duplicate names found. Please check the list.",
    wheelAlreadyWon: "{name} has already won and cannot be added back to the wheel.",
    wheelResetConfirm: "Start a new game? This clears the winner history and returns everyone to the wheel.",
    wheelResetDone: "A new game has started.",
    wheelEmpty: "Enter names and save the list before spinning.",
    wheelCanvasLabel: "Lucky wheel with {count} participant names",
    wheelStorageError: "The saved game data could not be read. Save a new list or start a new game.",
    wheelSaveStorageError: "Could not save the wheel game. Check browser storage permissions or available storage.",
    stockSupervisorEyebrow: "INFORMATION",
    stockSupervisorTitle: "Company Change Conditions",
    stockSupervisorDescription: "View the Brand and company change conditions table.",
    monthlyExpTitle: "Calculate EXP expiration date",
    expReadyStatus: "Ready",
    manufactureDateLabel: "EXP manufacture date",
    expYearLabel: "Years",
    expMonthLabel: "Months",
    expResultLabel: "EXP expiration date",
    incomingExpTitle: "Company Change Conditions",
    companyConditionsCaption: "Company change conditions",
    companySearchLabel: "Search brand or category",
    companySearchPlaceholder: "Enter a brand or category",
    companySearchResultCount: "Found {count} results",
    companySearchNoResults: "No results found",
    companyCategoryColumn: "Category",
    companyTypeColumn: "Type",
    companyBrandColumn: "Brand",
    companyExpireColumn: "Expiry received by branch",
    companyConditionColumn: "Expiry change condition",
    companyCategorySelect: "Choose category",
    companyCategoryDialogTitle: "Choose a product category",
    companyCategoryGroup: "Product categories",
    companyCategoryAll: "All Brands & Categories",
    companyCategoryNoData: "No data has been added for this category yet.",
    roleDialogTitle: "Choose your user type",
    roleDialogDescription: "Select how you want to use this website.",
    regularUserChoice: "Normal User",
    adminUserChoice: "Super Admin",
    adminUsernameLabel: "Phone number / username",
    adminPasswordLabel: "Password",
    showPassword: "Show password",
    hidePassword: "Hide password",
    adminLogin: "Sign in as Super Admin",
    normalNameLabel: "Username",
    normalPasswordLabel: "Password",
    normalLogin: "Sign in as Normal User",
    normalLoginRequest: "Create account & request access",
    normalLoginChecking: "Verifying account...",
    normalLoginFailed: "Could not sign in. Check the name and password.",
    normalLoginNotFound: "No account was found. Click “Create account & request access” below.",
    normalLoginNotAuthorized: "This account does not have Normal User access.",
    normalLoginRequestSending: "Sending login request...",
    normalLoginRequestSent: "Login request sent. Waiting for Super Admin approval.",
    normalLoginRequestDenied: "The Super Admin denied this login request.",
    normalLoginRequestError: "Could not send the login request.",
    normalLoginRequestExists: "That username already exists. Sign in with that username and password.",
    normalLoginRequestInvalid: "Use a username up to 80 characters and a password from 1 to 128 characters.",
    normalLoginRequestUnavailable: "Account registration is not enabled on the server yet. Ask an administrator to deploy the updated user-management Edge Function.",
    normalLoginApprovalPending: "This request is waiting for administrator approval.",
    normalLogout: "Sign out of Normal User",
    normalLogoutError: "Signed out on this device, but the server session could not be revoked.",
    userManagementButton: "Manage users",
    userManagementTitle: "User Management",
    userManagementDescription: "Create users and assign permissions",
    newUserNameLabel: "Name",
    newUserPasswordLabel: "Password",
    newUserRoleLabel: "Permission",
    normalUserRoleOption: "Normal User · Read Only",
    superAdminRoleOption: "Super Admin · Full Access",
    createUserButton: "Create user",
    userActiveLabel: "Active account",
    saveUserButton: "Save",
    deleteUserButton: "Delete",
    userManagementLoading: "Loading users...",
    userManagementSaving: "Saving...",
    userManagementCreating: "Creating user...",
    userManagementSaved: "Permissions saved successfully.",
    userManagementDeleting: "Deleting user...",
    userManagementDeleted: "User deleted successfully.",
    userManagementCreated: "User created successfully.",
    userManagementEmpty: "No users have been created yet.",
    userManagementLoadError: "Could not load users.",
    userManagementUpdateError: "Could not update the user.",
    userManagementDeleteError: "Could not delete the user.",
    deleteUserConfirm: "Are you sure you want to delete user \"{name}\"?",
    userManagementCreateError: "Could not create the user.",
    userLastSignIn: "Last sign-in",
    userNeverSignedIn: "Never signed in",
    userLastSignInUnknown: "Last sign-in time unavailable",
    resetUserPassword: "Set new password",
    resetUserPasswordInvalid: "Password must be 1–128 characters.",
    resetUserPasswordTitle: "Set a new password",
    resetUserPasswordDescription: "The existing password cannot be viewed. Set a new password and share it securely with the user.",
    resetUserPasswordLabel: "New password",
    resetUserPasswordConfirmLabel: "Confirm new password",
    resetUserPasswordMismatch: "The passwords do not match.",
    resetUserPasswordSubmit: "Save new password",
    resetUserPasswordCancel: "Cancel",
    resetUserPasswordSaving: "Setting new password...",
    resetUserPasswordSaved: "New password saved successfully.",
    resetUserPasswordError: "Could not set the new password.",
    loginRequestsTitle: "Login requests",
    loginRequestsLoading: "Loading login requests...",
    loginRequestsSaving: "Saving...",
    loginRequestsSaved: "Login request reviewed successfully.",
    loginRequestsError: "Could not process the login request.",
    loginRequestsEmpty: "There are no login requests.",
    loginRequestPending: "Pending",
    loginRequestApproved: "Approved",
    loginRequestDenied: "Denied",
    approveLoginRequest: "Approve",
    denyLoginRequest: "Deny",
    roleBack: "Back",
    adminLoginChecking: "Verifying account...",
    adminLoginFailed: "Could not sign in. Check the username and password.",
    adminLoginNotAuthorized: "This account does not have administrator access.",
    adminPasswordSetupTitle: "Set your Admin password",
    adminPasswordSetupDescription: "Choose a new password to finish setting up your account.",
    adminNewPasswordLabel: "New password",
    adminConfirmPasswordLabel: "Confirm new password",
    adminPasswordMismatch: "The passwords do not match.",
    adminPasswordSetupLinkInvalid: "This password setup link is invalid or expired. Request a new link.",
    adminPasswordSetupSaving: "Saving password...",
    adminPasswordSetupFailed: "Could not save the password. Request a new link or check your connection.",
    adminPasswordSave: "Save password",
    adminLogoutError: "Signed out on this device, but the server session could not be revoked.",
    adminLogout: "Sign out of Super Admin",
    companyAddRow: "Add information",
    companyActionsColumn: "Actions",
    companyEditorTitle: "Edit table information",
    companyEditorCancel: "Cancel",
    companyEditorSave: "Save",
    companyEditorGroup: "Category group",
    companyEditorNote: "Note (optional)",
    companyEditorHighlight: "Highlight",
    companyEditRow: "Edit",
    companyDeleteRow: "Delete",
    companyHighlightNone: "None",
    companyHighlightWarning: "Warning",
    companyHighlightAlert: "Important",
    companyHighlightSuccess: "Green",
    companyHighlightInfo: "Information",
    companyAdminLoading: "Loading shared table data...",
    companyAdminLoadError: "Could not load shared data. Showing the built-in data.",
    companyAdminSaveSuccess: "Shared table data saved.",
    companyAdminSaveError: "Could not save. Check Supabase and administrator permissions.",
    companyDeleteConfirm: "Are you sure you want to delete this information?",
    companyMilkPowderNote: "Note: All BTL milk powder brands should be changed before 10 months, including En-Lac, PRONUBEN, and Primavita.",
    discountHeading: "Discounted price",
    discountDescription: "Enter the original price and discount percentage.",
    originalPrice: "Original price ($)",
    discountRate: "Discount (%)",
    discountResultLabel: "Price after discount",
    calculationLabel: "How it's calculated",
    targetHeading: "Sales target completion",
    targetDescription: "Compare actual sales with your target.",
    salesTarget: "Sales target ($)",
    actualSales: "Actual sales ($)",
    targetResultLabel: "Target achieved",
    progressLabel: "Target progress",
    profitHeading: "Profit or loss after discount",
    profitDescription: "Compare the discounted selling price with your purchase cost.",
    purchasePrice: "Purchase cost ($)",
    salePrice: "Selling price ($)",
    discountMode: "Choose a discount type",
    percentMode: "Percentage",
    percentModeExample: "e.g. 50% off",
    amountMode: "Fixed amount",
    amountModeExample: "e.g. $30 off",
    profitPercentLabel: "Discount (%)",
    profitAmountLabel: "Discount amount ($)",
    profitResultLabel: "Result after discount",
    aboutEyebrow: "ABOUT ME",
    aboutTitle: "About Me and Why I Created This Website",
    close: "Close",
    aboutGreetingPrefix: "Hello! My name is",
    aboutGreetingName: "Vorn Dara",
    aboutGreetingSuffix: ".",
    aboutParagraph1: "I am not an IT expert or a professional web developer. I created this small website out of personal interest, curiosity, and a desire to explore new things.",
    aboutParagraph2: "I believe learning does not have to begin with being an expert. It can start with curiosity, the courage to try, and not giving up when challenges arise.",
    aboutParagraph3: "I am not afraid to start from zero, because every expert was once a beginner too. What matters is continuing to learn, grow, and become a little better every day.",
    aboutPurposeHeading: "Why I Created This Website",
    aboutPurpose1: "This website was not created to show that I know everything. It is a place to experiment, create, explore, and gain new experiences.",
    aboutPurpose2: "I hope to use what I learn to build small tools, apps, and websites that can make work and everyday life easier.",
    aboutPurpose3: "Although this website is not perfect yet, it is a small project made through my own effort, experiments, and learning.",
    aboutJourneyHeading: "My Learning Journey",
    aboutJourney1: "I hope that one day this website will show how I have grown through new projects and experiences.",
    aboutJourney2: "Every mistake is a lesson, every problem an experience, and every new beginning an opportunity to grow.",
    aboutBeliefsHeading: "A Quote I Believe In",
    aboutQuote: "“Don’t wait until you are skilled to start doing something. Dare to begin with what you have, and become better by learning from what you do.”",
    aboutBelief: "I believe we do not need to compete with others all the time. Becoming a better version of ourselves today than we were yesterday is meaningful progress.",
    aboutThanks: "Finally, I sincerely thank everyone who has taken the time to visit and support this small project. Your visit encourages me to keep learning and creating new things.",
    aboutThanksEmphasis: "Thank you from the bottom of my heart!",
    aboutSignatureClosing: "With respect and gratitude,",
    aboutSignatureName: "Vorn Dara",
    contactHeading: "Contact",
    invalidDiscount: "Enter a valid price and a discount from 0% to 100%.",
    discountSavings: "Discount amount: {amount}",
    discountSuffix: "discount",
    invalidTarget: "Enter a valid target and actual sales amount.",
    targetRemaining: "{amount} remaining to reach the target",
    targetAbove: "{amount} above target",
    targetMet: "Target achieved",
    invalidProfit: "Enter valid prices and a valid discount.",
    amountExceedsSale: "The discount cannot exceed the selling price.",
    saleAfterDiscount: "Selling price after discount: {amount}",
    loss: "Loss: {amount}",
    profit: "Profit: {amount}",
    breakEven: "Break-even: $0"
  },
  zh: {
    pageTitle: "Dragon Calculator | 销售与折扣计算器 | មួយនាទីក៏មានតម្លៃ",
    creatorName: "មួយនាទីក៏មានតម្លៃ",
    welcome: "欢迎",
    welcomeMessage: "欢迎来到龙计算器！",
    introCredit: "由 មួយនាទីក៏មានតម្លៃ 创建 · 龙计算器 · 动画：Brian Karungani · LottieFiles",
    skipIntro: "进入计算器",
    mainLabel: "销售与折扣计算器",
    copyrightNotice: "© 2026 មួយនាទីក៏មានតម្លៃ · 龙计算器",
    websiteVersionLabel: "网站版本",
    brandTagline: "无限可能",
    languageSelect: "选择语言",
    aboutButton: "关于应用",
    feedbackButton: "向管理员反馈",
    feedbackTitle: "反馈与建议",
    feedbackDescription: "无需登录即可与我们的团队分享反馈或建议。",
    feedbackNameLabel: "姓名",
    feedbackGuestHelp: "无需填写电子邮件或密码。",
    feedbackMessageLabel: "详细内容",
    feedbackSend: "提交反馈",
    feedbackSending: "正在提交反馈...",
    feedbackSuccess: "反馈提交成功，感谢您的意见！",
    feedbackError: "无法提交反馈，请重试。",
    feedbackRateLimited: "请求过多，请稍后重试。",
    feedbackUnavailable: "无法连接到反馈服务。",
    feedbackSignOut: "退出登录",
    feedbackNewTab: "提交新反馈",
    feedbackHistoryTab: "我的反馈",
    feedbackSections: "反馈栏目",
    feedbackSubjectLabel: "主题",
    feedbackRequiredText: "请填写此字段。",
    feedbackCategoryLabel: "类别",
    feedbackSelectOption: "请选择",
    feedbackCategoryBug: "问题报告",
    feedbackCategorySuggestion: "建议",
    feedbackCategoryImprovement: "改进",
    feedbackCategoryOther: "其他",
    feedbackPriorityLabel: "优先级",
    feedbackPriorityLow: "低",
    feedbackPriorityMedium: "中",
    feedbackPriorityHigh: "高",
    feedbackPriorityUrgent: "紧急",
    feedbackScreenshotLabel: "截图（可选）",
    feedbackScreenshotHint: "PNG、JPG 或 WEBP · 最大 5 MB",
    feedbackScreenshotTypeError: "请选择 PNG、JPG 或 WEBP 图片。",
    feedbackScreenshotSizeError: "图片大小不能超过 5 MB。",
    feedbackSearchLabel: "搜索",
    feedbackSearchPlaceholder: "搜索主题或内容",
    feedbackFilterAllCategories: "所有类别",
    feedbackStatusLabel: "状态",
    feedbackFilterAllStatuses: "所有状态",
    feedbackStatusPending: "待处理",
    feedbackStatusReviewing: "审核中",
    feedbackStatusResolved: "已解决",
    feedbackStatusRejected: "已拒绝",
    feedbackHistoryLoading: "正在加载反馈记录...",
    feedbackHistoryError: "无法加载反馈记录，请重试。",
    feedbackHistoryEmpty: "您还没有提交反馈。",
    feedbackHistoryNoResults: "没有符合搜索条件的反馈。",
    feedbackDateLabel: "提交时间",
    feedbackReplyLabel: "管理员回复",
    feedbackReplyDateLabel: "回复时间",
    feedbackNoReply: "尚无回复。",
    feedbackNotifications: "通知",
    feedbackNotificationMarkAll: "全部标记为已读",
    feedbackNotificationMarkRead: "标记为已读",
    feedbackNotificationLoading: "正在加载通知...",
    feedbackNotificationError: "无法加载通知，请重试。",
    feedbackNotificationEmpty: "目前还没有通知。",
    feedbackNotificationReplyTitle: "管理员回复了您的反馈",
    feedbackNotificationOpenFeedback: "打开反馈",
    feedbackNotificationReadError: "无法更新通知。",
    feedbackBackToHistory: "返回我的反馈",
    feedbackAttachmentOpen: "查看截图",
    feedbackAttachmentLoading: "正在打开截图...",
    feedbackAttachmentError: "无法打开截图。",
    feedbackEmailWarning: "反馈已保存，但无法发送管理员邮件通知。",
    feedbackSubmitLoading: "正在提交...",
    settingsButton: "设置",
    settingsEyebrow: "偏好设置",
    settingsTitle: "设置",
    themeSettingLabel: "外观",
    themeSettingDescription: "选择浅色或深色外观。",
    themeOptionsLabel: "选择外观",
    languageSettingLabel: "语言",
    languageSettingDescription: "选择应用使用的语言。",
    darkMode: "深色模式",
    lightMode: "浅色模式",
    natureMode: "自然主题",
    khmerTheme: "高棉风格",
    galaxyTheme: "星系主题",
    enableDarkMode: "启用深色模式",
    enableLightMode: "启用浅色模式",
    enableNatureMode: "启用自然主题",
    enableKhmerTheme: "启用高棉风格",
    enableGalaxyTheme: "启用星系主题",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    mobileNavLabel: "应用导航",
    mobileNavHome: "首页",
    mobileNavScan: "扫描",
    mobileNavInventory: "库存",
    mobileNavReports: "报表",
    mobileNavProfile: "账户",
    mobileHomeEyebrow: "DRAGON · BUSINESS TOOLS",
    mobileHomeTitle: "管理销售和库存",
    mobileHomeDescription: "在一个地方完成计算、商品查询和库存报表查看。",
    mobileHomeQuickActions: "快捷入口",
    mobileHomeScanAction: "扫描条码",
    mobileHomeInventoryAction: "查找商品",
    mobileHomeReportsAction: "报表",
    mobileHomeCalculatorAction: "计算器",
    hideMenu: "隐藏菜单",
    showMenu: "显示菜单",
    normalUserLabel: "普通用户",
    adminUserLabel: "超级管理员",
    normalUserDetails: "只读访问",
    adminUserDetails: "完全访问",
    adminPasswordChangeButton: "更改密码",
    adminPasswordChangeTitle: "更改密码",
    adminCurrentPasswordLabel: "当前密码",
    adminPasswordChangeCancel: "取消",
    adminPasswordChangeSave: "保存密码",
    adminPasswordChangeSaving: "正在更改密码……",
    adminPasswordChangeSuccess: "密码已成功更改。",
    adminPasswordChangeMismatch: "两次输入的新密码不一致。",
    adminPasswordChangeFailed: "无法更改密码。请检查当前密码和网络连接。",
    adminPasswordChangeNotAuthorized: "请重新以管理员身份登录后再更改密码。",
    adminFeedbackNav: "管理反馈",
    adminStorageNav: "存储空间",
    adminStorageTitle: "存储空间使用情况",
    adminStorageDescription: "查看 Supabase Storage 文件用量及项目存储配额。",
    adminStorageUsed: "已使用",
    adminStorageQuota: "存储配额",
    adminStorageRemaining: "剩余空间",
    adminStoragePercent: "已使用 {percent}%",
    adminStorageProgressLabel: "存储空间使用百分比",
    adminStorageWarning: "存储空间已使用 {percent}%。请检查项目存储配额。",
    adminStorageBuckets: "各存储桶用量",
    adminStorageBucketsDescription: "每个存储桶中已存储文件的总大小。",
    adminStorageNoBuckets: "Storage 中尚无文件。",
    adminStorageLoading: "正在加载存储使用情况...",
    adminStorageError: "无法加载存储用量。请检查 Edge Function 和存储配额配置后重试。",
    adminStorageUpdated: "更新时间：{date}",
    adminFeedbackBrand: "反馈管理",
    adminFeedbackSubtitle: "反馈管理中心",
    adminFeedbackNavLabel: "反馈管理导航",
    adminFeedbackOverview: "总览",
    adminFeedbackQueue: "反馈列表",
    adminFeedbackReturn: "返回计算器",
    adminFeedbackStatsLabel: "反馈统计",
    adminFeedbackTotal: "反馈总数",
    adminFeedbackUrgent: "紧急反馈",
    adminFeedbackRecentActivity: "近期管理员活动",
    adminFeedbackActivityDescription: "状态与回复审计记录",
    adminFeedbackViewQueue: "查看反馈",
    adminFeedbackQueueDescription: "搜索并管理用户反馈",
    adminFeedbackRefresh: "刷新",
    adminFeedbackSearchPlaceholder: "搜索主题或内容",
    adminFeedbackAllPriorities: "所有优先级",
    adminFeedbackAllStatuses: "所有状态",
    adminFeedbackSort: "排序",
    adminFeedbackNewest: "最新优先",
    adminFeedbackOldest: "最早优先",
    adminFeedbackPaginationLabel: "反馈分页",
    adminFeedbackPrevious: "上一页",
    adminFeedbackNext: "下一页",
    adminFeedbackPageStatus: "第 {page}/{pages} 页",
    adminFeedbackLoading: "正在加载反馈...",
    adminFeedbackError: "无法加载反馈，请重试。",
    adminFeedbackDenied: "管理员会话无效或无权访问。",
    adminFeedbackEmpty: "目前还没有反馈。",
    adminFeedbackNoResults: "没有符合这些筛选条件的反馈。",
    adminFeedbackNoActivity: "目前还没有管理员活动。",
    adminFeedbackActivityLoading: "正在加载活动记录...",
    adminFeedbackActivityError: "无法加载活动记录。",
    adminFeedbackActivityStatusChanged: "状态已更改",
    adminFeedbackActivityReplyChanged: "回复已发送或更新",
    adminFeedbackActivityBothChanged: "状态和回复已更新",
    adminFeedbackActivityStatus: "状态：{status}",
    adminFeedbackActivityReply: "管理员回复已更新",
    adminFeedbackOpen: "查看详情",
    adminFeedbackBackToQueue: "返回反馈列表",
    adminFeedbackDetails: "反馈详情",
    adminFeedbackSubmitter: "提交者",
    adminFeedbackEmailUnavailable: "未提供姓名",
    adminFeedbackCurrentReply: "当前管理员回复",
    adminFeedbackNoReply: "尚无回复。",
    adminFeedbackChangeStatus: "更改状态",
    adminFeedbackSaveStatus: "保存状态",
    adminFeedbackReplyHeading: "回复用户",
    adminFeedbackReplyPlaceholder: "输入管理员回复...",
    adminFeedbackReplyStatusLabel: "回复后的状态",
    adminFeedbackReplyHistory: "回复历史",
    adminFeedbackReplyHistoryLoading: "正在加载回复历史...",
    adminFeedbackReplyHistoryError: "无法加载回复历史。",
    adminFeedbackReplyHistoryEmpty: "目前还没有回复历史。",
    adminFeedbackSendReply: "发送回复",
    adminFeedbackStatusSaved: "反馈状态已更新。",
    adminFeedbackReplySaved: "回复已保存并记录操作。",
    adminFeedbackActionError: "无法保存更改，请重试。",
    adminFeedbackConfirmTitle: "确认操作",
    adminFeedbackConfirmMessage: "确定要继续吗？",
    adminFeedbackConfirmStatus: "要将状态更改为“{status}”吗？",
    adminFeedbackConfirmReply: "确定要向用户发送此回复吗？",
    adminFeedbackConfirmReplyWithStatus: "确定要发送此回复并将状态改为“{status}”吗？",
    adminFeedbackCancel: "取消",
    userProfileMenuLabel: "用户资料",
    userProfileButtonLabel: "{role}资料",
    toolTabList: "计算功能",
    calculateTab: "计算",
    calculateTabNote: "计算工具",
    calculateHeading: "计算工具",
    calculateDescription: "所有计算功能都在这里。",
    homeClockKicker: "金边 · GMT+7",
    homeClockTitle: "现代高棉时钟",
    homeClockLive: "当前时间",
    homeClockTimezone: "金边时间 · GMT+7",
    homeClockAnalogLabel: "指针时钟",
    homeClockModeLabel: "时钟显示方式",
    homeClockBoth: "两种",
    homeClockAnalog: "指针",
    homeClockDigital: "数字",
    homeClockFormat: "时间格式",
    homeClock12Hour: "12 小时制",
    homeClock24Hour: "24 小时制",
    homeClockSeconds: "秒",
    homeClockShowSeconds: "显示",
    homeClockHideSeconds: "隐藏",
    homeClockAM: "上午",
    homeClockPM: "下午",
    calculatorPrompt: "请选择您要使用的计算功能。",
    chooseCalculator: "选择计算功能",
    chooseDifferentCalculator: "更换计算功能",
    calculatorChooserTitle: "选择计算功能",
    calculatorChooserDescription: "选择一个功能以打开。",
    expDescription: "输入生产日期和有效期时长以计算到期日。",
    calculateExpButton: "计算",
    appsTab: "其他应用",
    appsTabNote: "更多工具",
    appsHeading: "其他应用",
    appsDescription: "选择要使用的应用。",
    gamesNavTitle: "游戏",
    klaKloukTitle: "柬埔寨骰子游戏",
    klaKloukDescription: "使用虚拟货币与 AI 玩家一起玩柬埔寨骰子游戏。",
    enterGameFullscreen: "全屏",
    exitGameFullscreen: "退出全屏",
    gameFullscreenUnavailable: "无法全屏显示游戏。",
    gameLoadFailed: "游戏加载失败。请返回后重试。",
    typingGameTitle: "高棉语与英语打字大师",
    typingGameLoading: "游戏加载中…",
    typingGameLoadFailed: "打字游戏加载失败。请返回后重试。",
    backToApps: "返回应用选项",
    artworkStudioNav: "Artwork Studio",
    babyStudioTitle: "Baby Artwork Studio",
    babyStudioSubtitle: "使用柔和配色和模板制作婴儿用品促销图片。",
    babyStudioActions: "工作室操作",
    babyStudioUndo: "撤销",
    babyStudioRedo: "重做",
    babyStudioPreview: "预览",
    babyStudioDownload: "下载作品",
    babyStudioTemplates: "模板库",
    babyStudioTemplatesDescription: "选择一个布局开始设计",
    babyStudioSearchLabel: "搜索模板",
    babyStudioSearchPlaceholder: "按模板名称或类别搜索",
    babyStudioCategoryAll: "全部",
    babyStudioCategoryDiscount: "折扣促销",
    babyStudioCategoryBogo: "买二送一",
    babyStudioCategoryPrice: "商品价格",
    babyStudioCategorySpecialOffer: "特别优惠",
    babyStudioCategoryNewArrival: "新品上市",
    babyStudioCategoryClearance: "清仓特卖",
    babyStudioCategoryFlash: "限时抢购",
    babyStudioCategoryBundle: "超值组合",
    babyStudioCategoryBranding: "品牌形象",
    babyStudioTools: "工作室工具",
    babyStudioTabTemplates: "模板",
    babyStudioTabElements: "元素",
    babyStudioTabText: "文字",
    babyStudioTabUploads: "上传",
    babyStudioTabTools: "工具",
    babyStudioTabApps: "应用",
    babyStudioElementsDescription: "选择并管理画布元素",
    babyStudioTextDescription: "添加新文字或编辑当前模板文字",
    babyStudioUploadsDescription: "添加或选择商品图片",
    babyStudioToolsDescription: "画布尺寸和颜色",
    babyStudioAppsDescription: "预览并导出设计",
    babyStudioAppsHelp: "可导出为 PNG、JPG 或 PDF。",
    babyStudioNoTemplates: "没有找到符合搜索条件的模板。",
    babyStudioUseTemplate: "使用此模板",
    babyStudioTemplateApplied: "模板已载入编辑器。",
    babyStudioCategories: "模板类别",
    babyStudioCategoryFeatured: "精选",
    babyStudioCategoryNewborn: "新生儿",
    babyStudioCategoryMilestones: "成长纪念",
    babyStudioCategoryPromotions: "促销",
    babyStudioTemplateOne: "Baby Care Week",
    babyStudioTemplateTwo: "Little One Arrival",
    babyStudioTemplateThree: "Tiny Treasures",
    babyStudioTemplateSelected: "已选择",
    babyStudioTemplateNew: "新增",
    babyStudioTemplateCategory: "商品促销",
    babyStudioWorkspace: "设计画布",
    babyStudioCanvasLabel: "作品预览",
    babyStudioPosterAccessible: "Baby Care Week 促销海报",
    babyStudioPosterEyebrow: "BABY CARE WEEK",
    babyStudioPosterTitle: "Little bundles. Big smiles.",
    babyStudioPosterDescription: "为您的小宝贝准备的日常用品",
    babyStudioPosterOffer: "买一送一",
    babyStudioPosterFooter: "珍藏每一个小小的时刻",
    babyStudioProperties: "设计属性",
    babyStudioPropertiesDescription: "当前模板的设置",
    babyStudioTemplateSetting: "模板",
    babyStudioCanvasSetting: "画布尺寸",
    babyStudioPortrait: "竖版",
    babyStudioSquare: "正方形",
    babyStudioStory: "限时动态",
    babyStudioLandscape: "横版",
    babyStudioBackgroundSetting: "背景",
    babyStudioPalette: "背景颜色",
    babyStudioBlue: "婴儿蓝",
    babyStudioPink: "淡粉色",
    babyStudioCream: "奶油色",
    babyStudioWhite: "白色",
    babyStudioTextSetting: "文字",
    babyStudioEyebrowLabel: "顶部标签",
    babyStudioHeadlineLabel: "标题",
    babyStudioDescriptionLabel: "说明文字",
    babyStudioHeadlineValue: "Little bundles...",
    babyStudioOfferLabel: "促销",
    babyStudioFooterLabel: "底部文字",
    babyStudioDesignSetting: "设计",
    babyStudioAccentSetting: "强调色",
    babyStudioTextColorSetting: "文字颜色",
    babyStudioProductImageLabel: "示例商品图片",
    babyStudioProductBottle: "婴儿护理瓶",
    babyStudioProductWipes: "婴儿湿巾包装",
    babyStudioProductToy: "毛绒玩具",
    babyStudioProductSet: "婴儿护理礼盒",
    babyStudioHeadlineSizeLabel: "标题大小",
    babyStudioDecorationsLabel: "显示装饰元素",
    babyStudioLayers: "图层",
    babyStudioLayerBackground: "背景",
    babyStudioLayerTitle: "标题",
    babyStudioLayerOffer: "促销标签",
    babyStudioActionsComingSoon: "可添加和排列矢量形状、保存项目并导出 SVG 作品。",
    stockWithdrawalsEyebrow: "库存",
    stockWithdrawalsTitle: "库存出库记录",
    stockWithdrawalsMenuTitle: "库存出库记录",
    stockWithdrawalsDescription: "普通用户可以添加记录，管理员可以设置检查状态。此记录不会自动更改库存数量。",
    stockWithdrawalTypeLabel: "出库原因",
    stockWithdrawalTypePlaceholder: "选择原因",
    stockWithdrawalDamaged: "商品损坏",
    stockWithdrawalExpired: "已过期",
    stockWithdrawalPromotion: "促销 / 海外推广",
    stockWithdrawalOther: "其他原因",
    stockWithdrawalQuantityLabel: "出库数量",
    stockWithdrawalNoteLabel: "补充备注",
    stockWithdrawalSave: "保存记录",
    stockWithdrawalReviewLabel: "检查状态",
    stockWithdrawalPending: "尚未检查",
    stockWithdrawalReviewed: "已检查",
    stockWithdrawalReviewSaving: "正在保存检查状态……",
    stockWithdrawalReviewSaved: "检查状态已更新。",
    stockWithdrawalReviewSaveError: "无法更新检查状态。",
    stockWithdrawalSearchLabel: "搜索条码或描述",
    stockWithdrawalSearchPlaceholder: "输入条码或商品名称",
    stockWithdrawalFilterLabel: "按类型筛选",
    stockWithdrawalAllTypes: "全部类型",
    stockWithdrawalRecordMeta: "条码 {barcode} · 数量 {quantity} · 记录时间 {date}",
    stockWithdrawalsLoading: "正在加载出库记录……",
    stockWithdrawalsLoadError: "无法加载出库记录，请重试。",
    stockWithdrawalsMigrationRequired: "缺少出库记录表，请管理员应用新的数据库迁移。",
    stockWithdrawalsConfigMissing: "尚未配置出库记录的 Supabase 连接。",
    stockWithdrawalsNoRecords: "尚无出库记录。",
    stockWithdrawalsNoMatches: "没有符合搜索条件的记录。",
    stockWithdrawalsSummary: "{count} 条记录",
    stockWithdrawalLoading: "正在保存出库记录……",
    stockWithdrawalSaved: "出库记录已保存。",
    stockWithdrawalSaveError: "无法保存出库记录，请重试。",
    stockWithdrawalInvalid: "请检查条码、描述、类型和数量。",
    stockWithdrawalUpdate: "保存更改",
    stockWithdrawalCancelEdit: "取消编辑",
    stockWithdrawalEdit: "编辑",
    stockWithdrawalDelete: "删除",
    stockWithdrawalUpdating: "正在保存更改……",
    stockWithdrawalUpdated: "出库记录已更新。",
    stockWithdrawalUpdateError: "无法更新出库记录，请重试。",
    stockWithdrawalDeleting: "正在删除出库记录……",
    stockWithdrawalDeleted: "出库记录已删除。",
    stockWithdrawalDeleteError: "无法删除出库记录，请重试。",
    stockWithdrawalDeleteConfirm: "确定删除 {name}（条码 {barcode}）的出库记录吗？",
    stockAlertsEyebrow: "库存",
    stockAlertsTitle: "库存提醒",
    stockAlertsMenuTitle: "库存出库记录",
    stockAlertsDescription: "查看库存不足和即将到期的商品。",
    stockAlertsRefresh: "刷新",
    stockAlertsLoading: "正在加载库存数据……",
    stockAlertsLoadError: "无法加载库存数据，请重试。",
    stockAlertsMigrationRequired: "Supabase 中缺少库存表，请让管理员先应用库存迁移。",
    stockAlertsConfigMissing: "尚未配置库存数据的 Supabase 连接。",
    stockAlertsNoData: "尚未录入库存商品。",
    stockAlertsNoAlerts: "目前没有库存不足或即将到期的提醒。",
    stockAlertsSummary: "库存不足 {lowCount} 种 · 即将/已经到期 {expiryCount} 批",
    stockAlertsLowStock: "库存不足",
    stockAlertsExpiring: "即将到期",
    stockAlertsLowStockItem: "{name}（{barcode}）— 可用库存 {quantity}，最低库存 {minimum}。",
    stockAlertsExpiringItem: "{name}（{barcode}）— 批次数量 {quantity}，到期日 {date}：{status}。",
    stockAlertsExpired: "已过期",
    stockAlertsToday: "今天到期",
    stockAlertsDaysLeft: "剩余 {days} 天",
    stockExpiryNoticeLabel: "到期前提醒（天）",
    stockExpiryNoticeHelp: "此设置保存在当前设备中。",
    stockExpiryNoticeSaved: "已保存到期提醒天数。",
    stockExpiryNoticeInvalid: "请输入 0 到 365 天。",
    stockExpiryNoticeStorageError: "无法在当前设备保存此设置。",
    stockDuplicateProductBarcode: "此条码已存在，请从列表中选择该商品。",
    stockAdminEyebrow: "管理员",
    stockAdminTitle: "管理库存数据",
    stockAdminDescription: "添加商品、库存数量以及每批次的到期日期。",
    stockAdminLoading: "正在保存库存数据……",
    stockAdminSaveSuccess: "库存数据已保存。",
    stockAdminSaveError: "无法保存库存数据，请重试。",
    stockAdminDeleteSuccess: "库存批次已删除。",
    stockAdminDeleteError: "无法删除库存批次，请重试。",
    stockProductSelectLabel: "选择商品",
    stockNewProductOption: "新商品",
    stockBarcodeLabel: "条码",
    stockProductNameLabel: "商品名称",
    stockProductCategoryLabel: "类别",
    stockProductBrandLabel: "品牌",
    stockMinimumQuantityLabel: "最低库存量",
    stockBatchQuantityLabel: "此批次数量",
    stockExpiryDateLabel: "到期日期",
    stockAddBatch: "保存批次",
    stockUpdateBatch: "保存更改",
    stockCancelEdit: "取消编辑",
    stockAdminNoBatches: "尚未添加库存商品或批次。",
    stockAdminBatchMeta: "数量 {quantity} · 到期日 {date}",
    stockEditBatch: "编辑批次",
    stockDeleteBatch: "删除批次",
    stockDeleteConfirm: "确定删除 {name} 于 {date} 到期的批次吗？",
    inventoryNavTitle: "商品信息",
    inventoryTitle: "商品反馈",
    inventoryEyebrow: "共享列表",
    inventoryDescription: "扫描条码以填写商品信息，然后将反馈保存到共享列表。",
    inventoryCatalogTitle: "搜索商品代码",
    inventoryCatalogDescription: "浏览和搜索 Catalog 中的所有代码及其描述、类别和品牌。",
    giftSetSlowMoveMenuTitle: "Gift Set for Product Slow Move -AP",
    giftSetSlowMoveSubmenuTitle: "Gift Set 报表",
    giftSetSlowMoveEyebrow: "AP 销售报表",
    giftSetSlowMoveTitle: "Gift Set for Product Slow Move -AP",
    giftSetSlowMoveDescription: "创建 Gift Set 滞销产品报表，并导出为 PDF。",
    giftSetReportDate: "报表日期",
    giftSetReportBranch: "分店 / 区域",
    giftSetReportPreparedBy: "制表人",
    giftSetReportNote: "备注",
    giftSetItemsTitle: "Gift Set / 滞销产品",
    giftSetAddItem: "添加产品",
    giftSetSlowMoveReason: "滞销原因",
    giftSetAction: "行动 / 解决方案",
    giftSetExportPdf: "导出 PDF",
    giftSetClear: "清除",
    giftSetPdfHint: "请在打印窗口中选择“另存为 PDF”。",
    giftSetDraftSaveError: "无法保存报表草稿。请检查浏览器存储权限或可用空间。",
    inventoryCatalogSearchLabel: "搜索代码、描述、类别或品牌",
    inventoryCatalogSearchPlaceholder: "输入代码或商品名称",
    inventoryCatalogExactMatch: "精确代码匹配",
    inventoryCatalogCatalogReady: "全量 Catalog 快速搜索",
    inventoryCatalogCatalogReadyHint: "可按代码、描述、类别或品牌搜索。",
    inventoryCatalogTotalProducts: "商品总数",
    inventoryCatalogTotalCategories: "类别总数",
    inventoryCatalogTotalBrands: "品牌总数",
    inventoryCatalogAllCategories: "全部类别",
    inventoryCatalogAllBrands: "全部品牌",
    inventoryCatalogCost: "成本",
    inventoryCatalogPrice: "售价",
    inventoryCatalogCode: "代码 / 条码",
    inventoryCatalogLoading: "正在加载 Catalog 代码……",
    inventoryCatalogLoadError: "无法加载 Catalog。请检查网络连接并重试。",
    inventoryCatalogCount: "显示第 {start}–{end} 项，共 {count} 个结果（Catalog 中共 {total} 个代码）。",
    inventoryCatalogNoResults: "没有找到匹配的 Catalog 代码。",
    inventoryCatalogPaginationLabel: "Catalog 分页",
    inventoryCatalogPageStatus: "第 {page} / {pages} 页",
    inventoryCatalogPrevious: "上一页",
    inventoryCatalogNext: "下一页",
    inventoryCatalogAdd: "添加商品代码",
    inventoryCatalogActions: "操作",
    inventoryCatalogEdit: "编辑",
    inventoryCatalogDelete: "删除代码",
    inventoryCatalogDescriptionField: "商品描述",
    inventoryCatalogSave: "保存",
    inventoryCatalogCancel: "取消",
    inventoryCatalogSaveSuccess: "商品代码已成功保存。",
    inventoryCatalogSaveError: "无法保存此代码。请检查管理员权限和 Supabase 连接。",
    inventoryCatalogSyncError: "无法加载 Catalog 更改。请检查 Supabase 迁移和连接。",
    inventoryCatalogMigrationRequired: "Supabase 中缺少 Catalog 表。请在 SQL Editor 中运行 supabase/migrations/20261205023000_admin_product_catalog_edits.sql，然后重新加载页面。",
    inventoryCatalogDuplicate: "Catalog 中已存在此代码。",
    inventoryCatalogDeleteConfirm: "确定要从 Catalog 中删除代码 {code} 吗？",
    inventoryCatalogDeleteSuccess: "商品代码已从 Catalog 中删除。",
    inventoryCatalogDeleteError: "无法删除商品代码，请重试。",
    inventoryCatalogDeleteMigrationRequired: "请在 Supabase SQL Editor 中运行 supabase/migrations/20261205030500_admin_product_catalog_soft_delete.sql，然后重新加载页面以启用删除代码。",
    inventoryBarcode: "条码",
    inventoryProductDescription: "商品描述",
    inventoryCategory: "类别",
    inventoryBrand: "品牌",
    inventoryQuantity: "数量",
    inventoryReason: "原因",
    inventorySolution: "解决方案",
    inventoryScanHelp: "扫描条码或输入代码，然后按 Enter。",
    inventoryCodeSuggestionsLabel: "匹配的商品代码",
    inventoryCodeSuggestionCode: "条码：{code}",
    inventoryCodeSuggestionPrompt: "请选择商品以确认完整条码。",
    inventoryLookupDoneWithCode: "已找到商品信息。完整条码：{code}。",
    inventoryScanCamera: "使用相机扫描",
    inventoryScannerTitle: "扫描条码",
    inventoryScannerDescription: "将条码或代码放入相机取景框。支持 EAN-13、EAN-8、UPC-A、UPC-E、ITF、Code 128 和 Code 39。",
    inventoryScannerView: "条码扫描相机画面",
    inventoryScannerStarting: "正在启动相机……",
    inventoryScannerReady: "相机已就绪。请将条码放入取景框。",
    inventoryScannerUnavailable: "扫描器不可用。请刷新页面或手动输入条码。",
    inventoryScannerPermission: "请在浏览器设置中允许相机访问，然后重试。",
    inventoryScannerNoCamera: "未找到相机。请检查设备或手动输入条码。",
    inventoryScannerError: "无法启动相机。请使用 HTTPS 并检查相机权限。",
    inventoryScannerInvalid: "扫描代码长度须为 1–50 个字符。",
    inventoryScannerStopError: "关闭相机时发生问题。请确认相机已停止。",
    inventoryLookup: "查询",
    inventorySave: "保存记录",
    inventoryExport: "导出 CSV",
    inventoryRefresh: "刷新",
    inventoryListTitle: "商品反馈列表",
    inventorySearch: "搜索列表",
    inventoryCreatedAt: "保存时间",
    inventoryActions: "操作",
    inventoryEdit: "编辑",
    inventoryDelete: "删除",
    inventoryUpdate: "保存更改",
    inventoryCancelEdit: "取消编辑",
    inventoryEditing: "正在编辑记录。",
    inventoryUpdated: "记录已成功更新。",
    inventoryUpdateError: "无法更新记录。请检查管理员权限和网络连接。",
    inventoryUpdatedRefreshError: "记录已更新，但无法刷新列表。",
    inventoryDeleteConfirm: "确定要删除 {description}（条码 {barcode}）的记录吗？",
    inventoryDeleted: "记录已从列表中删除。",
    inventoryDeleteError: "无法删除记录。请检查管理员权限后重试。",
    inventoryNoReports: "列表中还没有记录。",
    inventoryNoSearchResults: "没有找到匹配的记录。",
    inventoryConfigMissing: "尚未连接 Supabase。请按照 README 中的说明设置 Project URL 和 publishable key。",
    inventoryLoading: "正在加载共享列表……",
    inventoryLoaded: "正在显示 {count} 条记录。",
    inventoryLoadError: "无法加载列表。请检查网络连接并重试。",
    inventorySaving: "正在保存……",
    inventorySaved: "记录已保存到共享列表。",
    inventorySavedRefreshError: "记录已保存，但无法刷新列表。请手动刷新。",
    inventorySaveError: "无法保存记录。请检查网络连接并重试。",
    inventoryLookingUp: "正在查询条码……",
    inventoryLookupDone: "已填写商品信息。保存前可以进行修改。",
    inventoryLookupSample: "已填写 Physiolac Step1 400g (1x12) 信息。",
    inventoryLookupNotFound: "未找到此条码的商品信息。请手动填写描述、类别和品牌。",
    inventoryLookupError: "无法查询此条码。请手动填写商品信息。",
    inventoryNothingToExport: "没有可导出的记录。",
    inventoryExported: "列表已导出为 CSV。",
    expGuideTitle: "如何选择 EXP 日期",
    expGuideDescription: "记录每月 EXP 时的月份计算方法",
    expGuideEdit: "编辑指南",
    expGuideEditorTitle: "编辑 EXP 指南",
    expGuideAddBlock: "添加内容",
    expGuideRemoveBlock: "删除此内容",
    expGuideBlockType: "内容类型",
    expGuideBlockLead: "重点文字",
    expGuideBlockParagraph: "说明",
    expGuideBlockHeading: "标题",
    expGuideBlockList: "列表",
    expGuideBlockSummary: "条件摘要",
    expSummaryHeading: "到期前退换条件摘要",
    expSummaryCategory: "类别",
    expSummaryExpiry: "提前退换",
    expSummaryCondition: "其他条件",
    expGuideBlockText: "文本（列表请每行填写一项）",
    expSummaryEditorFormat: "一行格式：类别|提前退换。条件使用 '- '，品牌使用 '  - '。",
    expGuideInvalidContent: "请至少输入一条有效内容。",
    expGuideLoadError: "无法加载共享 EXP 指南，正在显示默认内容。",
    expGuideSave: "保存",
    expGuideCancel: "取消",
    expGuideSaving: "正在保存……",
    expGuideSaveSuccess: "EXP 指南已保存。",
    expGuideSaveError: "无法保存 EXP 指南。请检查管理员权限和 Supabase 连接。",
    wheelEyebrow: "幸运游戏",
    wheelTitle: "幸运转盘",
    wheelDescription: "最多输入 30 位参与者的姓名。每位获胜者都会从转盘中移除。",
    wheelNamesLabel: "姓名（每行一个）",
    wheelNamesHelp: "最多输入 30 个姓名。获胜者不能重新加入本轮游戏。",
    wheelSaveNames: "保存参与者名单",
    wheelReset: "开始新一轮",
    wheelSpin: "开始旋转",
    wheelRemaining: "剩余 {count} / {max} 人",
    wheelWinnersHeading: "获胜者",
    wheelNoWinners: "暂无获胜者。",
    wheelReady: "名单已保存，转盘已准备就绪。",
    wheelNamesSaved: "已保存 {count} 位参与者。",
    wheelSpinning: "转盘旋转中……",
    wheelWinner: "{name} 获胜！该姓名已从转盘中移除。",
    wheelTooMany: "最多只能输入 30 个姓名。",
    wheelDuplicateNames: "名单中有重复姓名，请检查后再试。",
    wheelAlreadyWon: "{name} 已经获胜，不能重新加入转盘。",
    wheelResetConfirm: "开始新一轮？这将清除获胜记录，并让所有人重新参加。",
    wheelResetDone: "新一轮已开始。",
    wheelEmpty: "请先输入姓名并保存名单。",
    wheelCanvasLabel: "幸运转盘，共有 {count} 位参与者",
    wheelStorageError: "无法读取已保存的游戏数据。请保存新名单或开始新一轮。",
    wheelSaveStorageError: "无法保存转盘游戏数据。请检查浏览器存储权限或可用空间。",
    stockSupervisorEyebrow: "信息",
    stockSupervisorTitle: "更换公司条件",
    stockSupervisorDescription: "查看品牌及更换公司条件表。",
    monthlyExpTitle: "计算 EXP 到期日",
    expReadyStatus: "可使用",
    manufactureDateLabel: "EXP 生产日期",
    expYearLabel: "年",
    expMonthLabel: "个月",
    expResultLabel: "EXP 到期日",
    incomingExpTitle: "更换公司条件",
    companyConditionsCaption: "更换公司条件列表",
    companySearchLabel: "搜索品牌或类别",
    companySearchPlaceholder: "输入品牌或类别名称",
    companySearchResultCount: "找到 {count} 条结果",
    companySearchNoResults: "没有找到结果",
    companyCategoryColumn: "类别",
    companyTypeColumn: "类型",
    companyBrandColumn: "Brand",
    companyExpireColumn: "分店需接收的到期商品",
    companyConditionColumn: "更改到期条件",
    companyCategorySelect: "选择类别",
    companyCategoryDialogTitle: "选择产品类别",
    companyCategoryGroup: "产品类别",
    companyCategoryAll: "所有品牌和类别",
    companyCategoryNoData: "此类别暂无数据。",
    roleDialogTitle: "选择用户类型",
    roleDialogDescription: "请选择您使用此网站的方式。",
    regularUserChoice: "普通用户",
    adminUserChoice: "超级管理员",
    adminUsernameLabel: "电话号码 / 用户名",
    adminPasswordLabel: "密码",
    showPassword: "显示密码",
    hidePassword: "隐藏密码",
    adminLogin: "以超级管理员身份登录",
    normalNameLabel: "用户名",
    normalPasswordLabel: "密码",
    normalLogin: "以普通用户身份登录",
    normalLoginRequest: "创建账户并申请访问",
    normalLoginChecking: "正在验证账户……",
    normalLoginFailed: "无法登录。请检查姓名和密码。",
    normalLoginNotFound: "未找到该账户。请点击下方的“创建账户并申请访问”。",
    normalLoginNotAuthorized: "此账户没有普通用户权限。",
    normalLoginRequestSending: "正在发送登录申请……",
    normalLoginRequestSent: "登录申请已发送，请等待超级管理员批准。",
    normalLoginRequestDenied: "超级管理员已拒绝此登录申请。",
    normalLoginRequestError: "无法发送登录申请。",
    normalLoginRequestExists: "该用户名已存在，请使用该用户名和密码登录。",
    normalLoginRequestInvalid: "用户名最多 80 个字符，密码为 1 到 128 个字符。",
    normalLoginRequestUnavailable: "服务器尚未启用账户注册。请管理员部署更新后的 user-management Edge Function。",
    normalLoginApprovalPending: "此申请正在等待管理员批准。",
    normalLogout: "退出普通用户",
    normalLogoutError: "已在此设备退出，但无法撤销服务器会话。",
    userManagementButton: "用户管理",
    userManagementTitle: "用户管理",
    userManagementDescription: "创建用户并分配权限",
    newUserNameLabel: "姓名",
    newUserPasswordLabel: "密码",
    newUserRoleLabel: "权限",
    normalUserRoleOption: "普通用户 · 只读",
    superAdminRoleOption: "超级管理员 · 完全访问",
    createUserButton: "创建用户",
    userActiveLabel: "账户已启用",
    saveUserButton: "保存",
    deleteUserButton: "删除",
    userManagementLoading: "正在加载用户……",
    userManagementSaving: "正在保存……",
    userManagementCreating: "正在创建用户……",
    userManagementSaved: "权限已成功保存。",
    userManagementDeleting: "正在删除用户……",
    userManagementDeleted: "用户已成功删除。",
    userManagementCreated: "用户已成功创建。",
    userManagementEmpty: "尚未创建用户。",
    userManagementLoadError: "无法加载用户。",
    userManagementUpdateError: "无法更新用户。",
    userManagementDeleteError: "无法删除用户。",
    deleteUserConfirm: "确定要删除用户“{name}”吗？",
    userManagementCreateError: "无法创建用户。",
    userLastSignIn: "最近登录",
    userNeverSignedIn: "从未登录",
    userLastSignInUnknown: "无法获取最近登录时间",
    resetUserPassword: "设置新密码",
    resetUserPasswordInvalid: "密码长度必须为 1–128 个字符。",
    resetUserPasswordTitle: "设置新密码",
    resetUserPasswordDescription: "无法查看原密码。请设置新密码，并安全地告知用户。",
    resetUserPasswordLabel: "新密码",
    resetUserPasswordConfirmLabel: "确认新密码",
    resetUserPasswordMismatch: "两次输入的密码不一致。",
    resetUserPasswordSubmit: "保存新密码",
    resetUserPasswordCancel: "取消",
    resetUserPasswordSaving: "正在设置新密码……",
    resetUserPasswordSaved: "新密码已成功设置。",
    resetUserPasswordError: "无法设置新密码。",
    loginRequestsTitle: "登录申请",
    loginRequestsLoading: "正在加载登录申请……",
    loginRequestsSaving: "正在保存……",
    loginRequestsSaved: "登录申请已成功处理。",
    loginRequestsError: "无法处理登录申请。",
    loginRequestsEmpty: "目前没有登录申请。",
    loginRequestPending: "等待审核",
    loginRequestApproved: "已批准",
    loginRequestDenied: "已拒绝",
    approveLoginRequest: "批准",
    denyLoginRequest: "拒绝",
    roleBack: "返回",
    adminLoginChecking: "正在验证账户……",
    adminLoginFailed: "无法登录。请检查用户名和密码。",
    adminLoginNotAuthorized: "此账户没有管理员权限。",
    adminPasswordSetupTitle: "设置管理员密码",
    adminPasswordSetupDescription: "设置新密码以完成账户配置。",
    adminNewPasswordLabel: "新密码",
    adminConfirmPasswordLabel: "确认新密码",
    adminPasswordMismatch: "两次输入的密码不一致。",
    adminPasswordSetupLinkInvalid: "密码设置链接无效或已过期，请重新申请链接。",
    adminPasswordSetupSaving: "正在保存密码……",
    adminPasswordSetupFailed: "无法保存密码。请重新申请链接或检查网络连接。",
    adminPasswordSave: "保存密码",
    adminLogoutError: "已在此设备退出，但无法撤销服务器会话。",
    adminLogout: "退出超级管理员",
    companyAddRow: "添加信息",
    companyActionsColumn: "操作",
    companyEditorTitle: "编辑表格信息",
    companyEditorCancel: "取消",
    companyEditorSave: "保存",
    companyEditorGroup: "类别分组",
    companyEditorNote: "备注（可选）",
    companyEditorHighlight: "标记颜色",
    companyEditRow: "编辑",
    companyDeleteRow: "删除",
    companyHighlightNone: "无",
    companyHighlightWarning: "警告",
    companyHighlightAlert: "重要",
    companyHighlightSuccess: "绿色",
    companyHighlightInfo: "信息",
    companyAdminLoading: "正在加载共享表格数据……",
    companyAdminLoadError: "无法加载共享数据。正在显示内置数据。",
    companyAdminSaveSuccess: "共享表格数据已保存。",
    companyAdminSaveError: "无法保存。请检查 Supabase 和管理员权限。",
    companyDeleteConfirm: "确定要删除此信息吗？",
    companyMilkPowderNote: "注意：所有 BTL 奶粉品牌都应在 10 个月前更换，包括 En-Lac、PRONUBEN 和 Primavita。",
    discountHeading: "计算折后价格",
    discountDescription: "输入原价和折扣百分比",
    originalPrice: "原价 ($)",
    discountRate: "折扣 (%)",
    discountResultLabel: "折后价格",
    calculationLabel: "计算方式",
    targetHeading: "销售目标完成比例",
    targetDescription: "比较实际销售额与目标",
    salesTarget: "销售目标 ($)",
    actualSales: "实际销售额 ($)",
    targetResultLabel: "目标完成率",
    progressLabel: "目标进度",
    profitHeading: "计算折后利润或亏损",
    profitDescription: "比较折后售价与进货成本",
    purchasePrice: "进货成本 ($)",
    salePrice: "售价 ($)",
    discountMode: "选择折扣方式",
    percentMode: "百分比",
    percentModeExample: "例如：优惠 50%",
    amountMode: "固定金额",
    amountModeExample: "例如：减 $30",
    profitPercentLabel: "折扣 (%)",
    profitAmountLabel: "折扣金额 ($)",
    profitResultLabel: "折后结果",
    aboutEyebrow: "关于我",
    aboutTitle: "关于我以及创建这个网站的初衷",
    close: "关闭",
    aboutGreetingPrefix: "大家好！我叫",
    aboutGreetingName: "Vorn Dara",
    aboutGreetingSuffix: "。",
    aboutParagraph1: "我不是 IT 专家，也不是专业的网站开发人员。这个小网站源于我的兴趣、好奇心，以及探索新事物的愿望。",
    aboutParagraph2: "我相信，学习不必从成为专家开始。它可以从好奇心、勇于尝试，以及遇到困难时不轻言放弃开始。",
    aboutParagraph3: "我不害怕从零开始，因为每一位专家也曾是初学者。重要的是持续学习、不断进步，并让自己每天都变得更好。",
    aboutPurposeHeading: "创建这个网站的目的",
    aboutPurpose1: "创建这个网站并不是为了证明我什么都会，而是为了提供一个尝试、创造、探索和积累新经验的地方。",
    aboutPurpose2: "我希望运用所学知识制作小工具、应用和网站，帮助简化工作与日常生活。",
    aboutPurpose3: "虽然这个网站还不完美，但这是我通过努力、尝试和学习完成的一个小项目。",
    aboutJourneyHeading: "我的学习历程",
    aboutJourney1: "我希望有一天，这个网站能够通过新的作品和经历展现我的成长。",
    aboutJourney2: "每个错误都是一堂课，每个问题都是一段经验，每个新的开始都是成长的机会。",
    aboutBeliefsHeading: "我一直相信的一句话",
    aboutQuote: "“不要等到自己足够优秀才开始做事。勇敢地从现有的一切开始，并在实践中不断学习进步。”",
    aboutBelief: "我相信，我们不必总是与他人竞争。只要今天的自己比昨天的自己更好，就是有价值的进步。",
    aboutThanks: "最后，衷心感谢每一位抽出时间访问并支持这个小项目的人。您的访问鼓励我继续学习并创造更多新事物。",
    aboutThanksEmphasis: "衷心感谢！",
    aboutSignatureClosing: "谨致敬意与谢意，",
    aboutSignatureName: "Vorn Dara",
    contactHeading: "联系方式",
    invalidDiscount: "请输入有效价格及 0% 至 100% 的折扣。",
    discountSavings: "优惠金额：{amount}",
    discountSuffix: "折扣",
    invalidTarget: "请输入有效的销售目标和实际销售额。",
    targetRemaining: "距离目标还差 {amount}",
    targetAbove: "超出目标 {amount}",
    targetMet: "已完成销售目标",
    invalidProfit: "请输入有效价格和折扣。",
    amountExceedsSale: "折扣金额不能超过售价。",
    saleAfterDiscount: "折后售价：{amount}",
    loss: "亏损：{amount}",
    profit: "利润：{amount}",
    breakEven: "收支平衡：$0"
  }
};

let currentLanguage = "km";
let selectedCalculatorCard = null;
let homeClockIs24Hour = false;
let homeClockShowsSeconds = true;
let homeClockMode = "both";
const homeClockKhmerDays = ["ថ្ងៃអាទិត្យ", "ថ្ងៃច័ន្ទ", "ថ្ងៃអង្គារ", "ថ្ងៃពុធ", "ថ្ងៃព្រហស្បតិ៍", "ថ្ងៃសុក្រ", "ថ្ងៃសៅរ៍"];
const homeClockKhmerMonths = ["មករា", "កុម្ភៈ", "មីនា", "មេសា", "ឧសភា", "មិថុនា", "កក្កដា", "សីហា", "កញ្ញា", "តុលា", "វិច្ឆិកា", "ធ្នូ"];
let selectedCompanyCategory = "milk-powder";

function translate(key, values) {
  let text = translations[currentLanguage][key];
  if (values) {
    Object.entries(values).forEach(([name, value]) => {
      text = text.split(`{${name}}`).join(value);
    });
  }
  return text;
}

function updateAdminPasswordToggle() {
  const isVisible = adminPassword.type === "text";
  const labelKey = isVisible ? "hidePassword" : "showPassword";
  adminPasswordToggle.textContent = translate(labelKey);
  adminPasswordToggle.setAttribute("aria-label", translate(labelKey));
  adminPasswordToggle.setAttribute("aria-pressed", String(isVisible));
}

function newCompanyConditionId() {
  return window.crypto && typeof window.crypto.randomUUID === "function"
    ? window.crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function appendCompanyConditionActions(row, id) {
  if (currentUserRole !== "admin" || !id) return;
  const actionsCell = row.insertCell();
  actionsCell.className = "company-condition-actions";
  actionsCell.dataset.label = translate("companyActionsColumn");
  [["edit", "companyEditRow"], ["delete", "companyDeleteRow"]].forEach(([action, key]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `company-condition-action company-condition-${action}`;
    button.dataset.conditionAction = action;
    button.dataset.conditionId = id;
    button.textContent = translate(key);
    actionsCell.appendChild(button);
  });
}

function renderCompanyConditions() {
  if (selectedCompanyCategory === "all") {
    renderAllCompanyConditions();
    return;
  }

  const tableBody = companyConditionsRows;
  const hasProductType = selectedCompanyCategory === "shampoo-lotion";
  companyTypeColumnHeader.hidden = !hasProductType;
  companyActionsColumnHeader.hidden = currentUserRole !== "admin";
  companyConditionsTableWrap.dataset.hasProductType = String(hasProductType);
  tableBody.textContent = "";
  let groups = selectedCompanyCategory === "milk-powder"
    ? [{
      category: companyCategoryHeading.textContent,
      key: selectedCompanyCategory,
      rows: companyConditions.map(([brand, months, receiveMonths, highlight]) => [
        brand,
        `${months}ខែឡើង`,
        receiveMonths === null ? "មិនប្តូរ" : `ដូរមុន Expire ${receiveMonths}ខែ`,
        highlight
      ])
    }]
    : selectedCompanyCategory === "fresh-milk"
      ? [{
        category: companyCategoryHeading.textContent,
        key: selectedCompanyCategory,
        rows: companyFreshMilkConditions
      }]
      : selectedCompanyCategory === "baby-diapers"
        ? [
          { category: "Baby Diapers", key: "baby-diapers", rows: companyBabyDiaperConditions },
          { category: "Adult Diaper", key: "adult-diaper", rows: companyAdultDiaperConditions }
        ]
        : selectedCompanyCategory === "baby-wipe"
          ? [{ category: "Baby Wipe", key: "baby-wipe", rows: companyBabyWipeConditions }]
        : selectedCompanyCategory === "tissue"
          ? [{ category: "Tissue", key: "tissue", rows: companyTissueConditions }]
        : selectedCompanyCategory === "food"
          ? [
            { category: "", key: "food-special", rows: companyFoodSpecialConditions },
            { category: "Yogurt (យ៉ាអួ)", key: "food-yogurt", rows: companyFoodYogurtConditions },
            { category: "Porridge (បបរកែវ និង បបរកញ្ចប់)", key: "food-porridge", rows: companyFoodPorridgeConditions },
            { category: "Cereal (ម្សៅបបរ)", key: "food-cereal", rows: companyFoodCerealConditions },
            { category: "Noodle (មី)", key: "food-noodle", rows: companyFoodNoodleConditions },
            { category: "Baby Food", key: "food-baby-food", rows: companyFoodBabyFoodConditions },
            { category: "Salt (អំបិល)", key: "food-salt", rows: companyFoodSaltConditions },
            { category: "Olive (ប្រេងអូលីវ)", key: "food-olive", rows: companyFoodOliveConditions },
            { category: "Food", key: "food-general", rows: companyFoodGeneralConditions }
          ]
        : selectedCompanyCategory === "water"
          ? [{ category: "Mineral Water", key: "water", rows: companyWaterConditions }]
        : selectedCompanyCategory === "dental-health"
          ? [{ category: "Dental Health", key: "dental-health", rows: companyDentalHealthConditions }]
        : selectedCompanyCategory === "baby-fever-relief"
          ? [
            { category: "Baby Fever Relief", key: "baby-fever-relief", rows: companyBabyFeverReliefConditions },
            { category: "Baby Fever Relief (បិទក្តៅ)", key: "baby-fever-relief-cooling", rows: companyBabyFeverReliefCoolingConditions },
            { category: "Vitamin", key: "vitamin", rows: companyVitaminConditions },
            { category: "Balm", key: "balm", rows: companyBalmConditions },
            { category: "First Aid", key: "first-aid", rows: companyFirstAidConditions }
          ]
        : selectedCompanyCategory === "snack"
          ? [
            { category: "Snack +Bite + Biscuit + Chips", key: "snack", rows: companySnackConditions },
            { category: "Candy ( ស្ករ )", key: "candy", rows: companyCandyConditions },
            { category: "Sugar", key: "sugar", rows: companySugarConditions }
          ]
        : selectedCompanyCategory === "insect-pest-control"
          ? [
            { category: "", key: "insect-special", rows: companyInsectSpecialConditions },
            { category: "Insect & Pest Control", key: "insect-pest-control", rows: companyInsectPestControlConditions },
            { category: "Spray", key: "spray", rows: companySprayConditions },
            { category: "Air Freshener", key: "air-freshener", rows: companyAirFreshenerConditions },
            { category: "Roll-On", key: "roll-on", rows: companyRollOnConditions }
          ]
        : selectedCompanyCategory === "shampoo-lotion"
          ? companyShampooGroups
        : selectedCompanyCategory === "sanitary-pad"
          ? companySanitaryPadGroups
        : selectedCompanyCategory === "drink"
          ? [{ category: "Drink", key: "drink", rows: companyDrinkConditions }]
        : selectedCompanyCategory === "feeding-bottle"
          ? companyFeedingBottleGroups
        : [];
  const savedCategory = companyConditionsDocument && companyConditionsDocument[selectedCompanyCategory];
  if (savedCategory) {
    groups = savedCategory.groups.map((group) => ({
      category: group.category,
      key: group.key,
      type: group.type,
      rows: group.rows.map((item) => [
        item.brand,
        item.expiry,
        item.condition,
        item.highlight,
        item.id,
        item.type
      ])
    }));
  }

  if (!groups.some(({ rows }) => rows.length > 0)) {
    const row = tableBody.insertRow();
    const cell = row.insertCell();
    cell.colSpan = hasProductType ? 5 : 4;
    if (currentUserRole === "admin") cell.colSpan += 1;
    cell.className = "company-conditions-empty";
    cell.textContent = translate("companyCategoryNoData");
    filterCompanyConditions();
    return;
  }

  groups.forEach(({ category, key, type, rows }) => {
    rows.forEach((data, index) => {
      const [brand, expiry, condition, highlight, conditionId, rowType] = data;
      const row = document.createElement("tr");
      if (conditionId) row.dataset.conditionId = conditionId;
      const categoryCell = document.createElement("th");
      categoryCell.scope = "row";
      categoryCell.className = "company-conditions-category";
      categoryCell.dataset.category = key;
      categoryCell.textContent = category;
      if (index > 0) categoryCell.classList.add("company-conditions-category-repeat");
      row.appendChild(categoryCell);
      if (hasProductType) {
        const typeCell = document.createElement("td");
        typeCell.className = "company-conditions-type";
        typeCell.dataset.category = key;
        typeCell.dataset.labelKey = "companyTypeColumn";
        typeCell.dataset.label = translate(typeCell.dataset.labelKey);
        typeCell.dataset.field = "type";
        typeCell.textContent = rowType || type || "";
        if (index > 0) typeCell.classList.add("company-conditions-type-repeat");
        row.appendChild(typeCell);
      }
      if (highlight === "alert") row.classList.add("company-condition-alert");
      if (highlight === "success") row.classList.add("company-condition-success");
      const fieldNames = ["brand", "expiry", "condition"];
      const labelKeys = ["companyBrandColumn", "companyExpireColumn", "companyConditionColumn"];
      [brand, expiry, condition].forEach((value, cellIndex) => {
        const cell = row.insertCell();
        cell.dataset.field = fieldNames[cellIndex];
        cell.dataset.labelKey = labelKeys[cellIndex];
        cell.dataset.label = translate(cell.dataset.labelKey);
        cell.textContent = value;
        if (highlight === "warning" && cellIndex === 2) {
          cell.classList.add("company-condition-warning");
        }
        if (highlight === "info" && cellIndex === 2) {
          cell.classList.add("company-condition-info");
        }
      });
      appendCompanyConditionActions(row, conditionId);
      row.dataset.searchText = [
        companyCategoryHeading.textContent,
        category,
        rowType || type || "",
        brand,
        expiry,
        condition
      ].join(" ").toLocaleLowerCase();
      tableBody.appendChild(row);
    });
  });

  if (savedCategory) {
    savedCategory.notes.forEach((note) => {
      const row = document.createElement("tr");
      row.dataset.conditionId = note.id;
      row.dataset.conditionKind = "note";
      const noteCell = row.insertCell();
      noteCell.colSpan = note.noteColSpan;
      if (note.noteClass === "company-condition-note") {
        noteCell.className = note.noteClass;
      } else if (note.highlight) {
        noteCell.classList.add(`company-condition-${note.highlight}`);
      }
      noteCell.textContent = note.note;
      const expiryCell = row.insertCell();
      expiryCell.dataset.field = "expiry";
      expiryCell.dataset.labelKey = "companyExpireColumn";
      expiryCell.dataset.label = translate(expiryCell.dataset.labelKey);
      expiryCell.textContent = note.expiry;
      const conditionCell = row.insertCell();
      conditionCell.dataset.field = "condition";
      conditionCell.dataset.labelKey = "companyConditionColumn";
      conditionCell.dataset.label = translate(conditionCell.dataset.labelKey);
      conditionCell.textContent = note.condition;
      if (note.highlight) conditionCell.classList.add(`company-condition-${note.highlight}`);
      appendCompanyConditionActions(row, note.id);
      row.dataset.searchText = [
        companyCategoryHeading.textContent,
        note.note,
        note.expiry,
        note.condition
      ].join(" ").toLocaleLowerCase();
      tableBody.appendChild(row);
    });
  } else if (selectedCompanyCategory === "snack") {
    companySnackNotes.forEach(([note, expiry, condition]) => {
      const row = document.createElement("tr");
      const noteCell = row.insertCell();
      noteCell.colSpan = 2;
      noteCell.textContent = note;
      noteCell.classList.add("company-condition-warning");
      const expiryCell = row.insertCell();
      expiryCell.dataset.field = "expiry";
      expiryCell.dataset.labelKey = "companyExpireColumn";
      expiryCell.dataset.label = translate(expiryCell.dataset.labelKey);
      expiryCell.textContent = expiry;
      const conditionCell = row.insertCell();
      conditionCell.dataset.field = "condition";
      conditionCell.dataset.labelKey = "companyConditionColumn";
      conditionCell.dataset.label = translate(conditionCell.dataset.labelKey);
      conditionCell.textContent = condition;
      conditionCell.classList.add("company-condition-warning");
      row.dataset.searchText = [
        companyCategoryHeading.textContent,
        note,
        expiry,
        condition
      ].join(" ").toLocaleLowerCase();
      tableBody.appendChild(row);
    });
  }

  if (!savedCategory && hasProductType) {
    const row = document.createElement("tr");
    const noteCell = row.insertCell();
    noteCell.colSpan = 3;
    noteCell.className = "company-condition-note";
    noteCell.textContent = companyShampooNoBrandRule[0];
    const expiryCell = row.insertCell();
    expiryCell.className = "company-condition-note";
    expiryCell.dataset.field = "expiry";
    expiryCell.dataset.labelKey = "companyExpireColumn";
    expiryCell.dataset.label = translate(expiryCell.dataset.labelKey);
    expiryCell.textContent = companyShampooNoBrandRule[1];
    const conditionCell = row.insertCell();
    conditionCell.className = "company-condition-warning";
    conditionCell.dataset.field = "condition";
    conditionCell.dataset.labelKey = "companyConditionColumn";
    conditionCell.dataset.label = translate(conditionCell.dataset.labelKey);
    conditionCell.textContent = companyShampooNoBrandRule[2];
    row.dataset.searchText = [
      companyCategoryHeading.textContent,
      companyShampooNoBrandRule.join(" ")
    ].join(" ").toLocaleLowerCase();
    tableBody.appendChild(row);
  }

  filterCompanyConditions();
}

function renderAllCompanyConditions() {
  const allRows = document.createDocumentFragment();
  const search = companyConditionSearch.value;
  const categories = Array.from(companyCategoryOptions).filter((option) =>
    option.dataset.companyCategory !== "all"
  );

  companyConditionSearch.value = "";
  categories.forEach((option) => {
    const categoryKey = option.dataset.companyCategory;
    const categoryTitle = option.dataset.companyCategoryTitle || option.textContent.trim();
    selectedCompanyCategory = categoryKey;
    companyCategoryHeading.textContent = categoryTitle;
    companyMilkPowderNote.hidden = true;
    renderCompanyConditions();

    Array.from(companyConditionsRows.querySelectorAll("tr")).forEach((row) => {
      if (row.querySelector(".company-conditions-empty")) return;

      const categoryCell = row.querySelector(".company-conditions-category");
      if (categoryCell) {
        const subcategory = categoryCell.textContent.trim();
        categoryCell.textContent = subcategory && subcategory !== categoryTitle
          ? `${categoryTitle} · ${subcategory}`
          : categoryTitle;
      } else {
        const noteCell = row.cells[0];
        if (noteCell) noteCell.textContent = `${categoryTitle} · ${noteCell.textContent}`;
      }

      row.querySelectorAll(".company-conditions-type, .company-condition-actions").forEach((cell) => cell.remove());
      if (row.cells[0] && row.cells[0].colSpan > 2) row.cells[0].colSpan -= 1;
      row.dataset.searchText = `${categoryTitle} ${row.dataset.searchText || row.textContent}`.toLocaleLowerCase();
      allRows.appendChild(row);
    });
  });

  selectedCompanyCategory = "all";
  companyCategoryHeading.textContent = translate("companyCategoryAll");
  companyMilkPowderNote.hidden = true;
  companyTypeColumnHeader.hidden = true;
  companyActionsColumnHeader.hidden = true;
  companyConditionsTableWrap.dataset.hasProductType = "false";
  companyConditionsRows.replaceChildren(allRows);
  companyConditionSearch.value = search;
  filterCompanyConditions();
}

function getCompanyConditionHighlight(row, noteCell, conditionCell) {
  if (row.classList.contains("company-condition-alert")) return "alert";
  if (row.classList.contains("company-condition-success")) return "success";
  if (noteCell && noteCell.classList.contains("company-condition-warning")) return "warning";
  if (conditionCell && conditionCell.classList.contains("company-condition-warning")) return "warning";
  if (conditionCell && conditionCell.classList.contains("company-condition-info")) return "info";
  return "";
}

function createDefaultCompanyConditionsDocument() {
  const documentData = {};
  const previousCategory = selectedCompanyCategory;
  const previousHeading = companyCategoryHeading.textContent;
  const previousSearch = companyConditionSearch.value;

  companyConditionSearch.value = "";
  Array.from(companyCategoryOptions).filter((option) =>
    option.dataset.companyCategory !== "all"
  ).forEach((option) => {
    const categoryKey = option.dataset.companyCategory;
    selectedCompanyCategory = categoryKey;
    companyCategoryHeading.textContent = option.dataset.companyCategoryTitle || option.textContent.trim();
    companyMilkPowderNote.hidden = categoryKey !== "milk-powder";
    renderCompanyConditions();

    const categoryData = { groups: [], notes: [] };
    const groupMap = new Map();
    companyConditionsRows.querySelectorAll("tr").forEach((row) => {
      const brandCell = row.querySelector('[data-field="brand"]');
      const expiryCell = row.querySelector('[data-field="expiry"]');
      const conditionCell = row.querySelector('[data-field="condition"]');
      const noteCell = row.cells[0];
      if (brandCell) {
        const categoryCell = row.querySelector(".company-conditions-category");
        const groupKey = categoryCell ? categoryCell.dataset.category : categoryKey;
        const type = row.querySelector('[data-field="type"]')?.textContent.trim() || "";
        const mapKey = `${groupKey}\u0000${type}`;
        let group = groupMap.get(mapKey);
        if (!group) {
          group = {
            key: groupKey,
            category: categoryCell ? categoryCell.textContent.trim() : "",
            type,
            rows: []
          };
          groupMap.set(mapKey, group);
          categoryData.groups.push(group);
        }
        group.rows.push({
          id: newCompanyConditionId(),
          type,
          brand: brandCell.textContent,
          expiry: expiryCell ? expiryCell.textContent : "",
          condition: conditionCell ? conditionCell.textContent : "",
          highlight: getCompanyConditionHighlight(row, noteCell, conditionCell)
        });
        return;
      }

      if (!noteCell || !expiryCell || !conditionCell) return;
      categoryData.notes.push({
        id: newCompanyConditionId(),
        note: noteCell.textContent,
        noteColSpan: noteCell.colSpan,
        noteClass: noteCell.classList.contains("company-condition-note")
          ? "company-condition-note"
          : "",
        expiry: expiryCell.textContent,
        condition: conditionCell.textContent,
        highlight: getCompanyConditionHighlight(row, noteCell, conditionCell)
      });
    });
    documentData[categoryKey] = categoryData;
  });

  selectedCompanyCategory = previousCategory;
  companyCategoryHeading.textContent = previousHeading;
  companyMilkPowderNote.hidden = previousCategory !== "milk-powder";
  companyConditionSearch.value = previousSearch;
  renderCompanyConditions();
  return documentData;
}

function isValidCompanyConditionsDocument(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const allowedHighlights = new Set(["", "warning", "alert", "success", "info"]);
  const expectedCategories = new Set(Array.from(companyCategoryOptions, (option) =>
    option.dataset.companyCategory
  ).filter((category) => category !== "all"));
  const categoryKeys = Object.keys(value);
  if (categoryKeys.length !== expectedCategories.size
    || categoryKeys.some((key) => !expectedCategories.has(key))) return false;
  const recordIds = new Set();
  for (const category of Object.values(value)) {
    if (!category || !Array.isArray(category.groups) || !Array.isArray(category.notes)) return false;
    for (const group of category.groups) {
      if (!group || typeof group.key !== "string" || typeof group.category !== "string"
        || typeof group.type !== "string" || !Array.isArray(group.rows)) return false;
      for (const row of group.rows) {
        if (!row || typeof row.id !== "string" || !row.id || recordIds.has(row.id)
          || typeof row.type !== "string" || typeof row.brand !== "string"
          || typeof row.expiry !== "string" || typeof row.condition !== "string"
          || !allowedHighlights.has(row.highlight || "")) return false;
        recordIds.add(row.id);
      }
    }
    for (const note of category.notes) {
      if (!note || typeof note.id !== "string" || !note.id || recordIds.has(note.id)
        || typeof note.note !== "string" || (note.noteColSpan !== 2 && note.noteColSpan !== 3)
        || (note.noteClass !== "" && note.noteClass !== "company-condition-note")
        || typeof note.expiry !== "string" || typeof note.condition !== "string"
        || !allowedHighlights.has(note.highlight || "")) return false;
      recordIds.add(note.id);
    }
  }
  return true;
}

async function loadCompanyConditionsDocument() {
  if (companyConditionsDocumentLoaded) return;
  companyAdminStatus.textContent = translate("companyAdminLoading");
  const settings = getInventorySupabaseSettings();
  if (!settings) {
    companyAdminStatus.textContent = translate("inventoryConfigMissing");
    companyConditionsDocumentLoaded = true;
    if (currentUserRole === "admin") ensureCompanyConditionsDocument();
    addCompanyConditionButton.disabled = false;
    renderCompanyConditions();
    return;
  }

  try {
    const url = new URL(`${settings.projectUrl}/rest/v1/company_conditions_document`);
    url.searchParams.set("id", "eq.1");
    url.searchParams.set("select", "data");
    const response = await fetch(url, {
      headers: { apikey: settings.publishableKey }
    });
    if (!response.ok) {
      throw new Error(`Could not load company conditions: ${response.status} ${await response.text()}`);
    }
    const rows = await response.json();
    if (!Array.isArray(rows) || rows.length > 1) {
      throw new Error("Supabase returned an invalid company conditions document");
    }
    if (rows.length === 1) {
      if (!isValidCompanyConditionsDocument(rows[0].data)) {
        throw new Error("Supabase company conditions document has an invalid shape");
      }
      companyConditionsDocument = rows[0].data;
    }
    companyAdminStatus.textContent = "";
    companyConditionsDocumentLoaded = true;
    if (currentUserRole === "admin" && !companyConditionsDocument) {
      ensureCompanyConditionsDocument();
    }
    addCompanyConditionButton.disabled = false;
    renderCompanyConditions();
  } catch (error) {
    console.error("Could not load shared company conditions.", error);
    companyAdminStatus.textContent = translate("companyAdminLoadError");
    companyConditionsDocumentLoaded = true;
    if (currentUserRole === "admin" && !companyConditionsDocument) {
      ensureCompanyConditionsDocument();
    }
    addCompanyConditionButton.disabled = false;
    renderCompanyConditions();
  }
}

function setCurrentUserRole(role) {
  currentUserRole = role;
  if (role !== "admin" && !adminFeedbackDashboard.hidden) {
    closeAdminFeedbackDashboard();
  }
  updateSidebarUserProfile(role);
  editExpGuideButton.hidden = role !== "admin";
  if (role !== "admin" && expGuideEditorDialog.open) expGuideEditorDialog.close();
  if (role === "admin" && companyConditionsDocumentLoaded && !companyConditionsDocument) {
    ensureCompanyConditionsDocument();
  }
  addCompanyConditionButton.hidden = role !== "admin" || selectedCompanyCategory === "all";
  addCompanyConditionButton.disabled = role === "admin" && !companyConditionsDocumentLoaded;
  stockAdminEditor.hidden = role !== "admin";
  stockWithdrawalForm.hidden = role !== "admin";
  inventoryReportForm.hidden = role !== "admin";
  addInventoryCatalogEntryButton.hidden = role !== "admin" || inventoryCatalogOverridesLoadError;
  inventoryCatalogImportButton.hidden = role !== "admin" || inventoryCatalogOverridesLoadError;
  inventoryCatalogClearButton.hidden = role !== "admin" || inventoryCatalogOverridesLoadError;
  inventoryCatalogActionsHeader.hidden = role !== "admin" || inventoryCatalogOverridesLoadError;
  if (role !== "admin" && inventoryCatalogEditor.open) inventoryCatalogEditor.close();
  inventoryReportsActionsHeader.hidden = role !== "admin";
  if (role !== "admin" && inventoryReportBeingEdited) resetInventoryReportForm();
  if (role !== "admin") {
    resetStockInventoryForm();
    resetStockWithdrawalForm();
  }
  renderCompanyConditions();
  renderInventoryReports();
  renderStockWithdrawals();
  if (inventoryCatalogEntries.length) renderInventoryCatalog();
  renderStockInventoryAdminList();
}

function updateSidebarUserProfile(role) {
  const isAdmin = role === "admin";
  const isNormal = role === "normal";
  const roleKey = isAdmin ? "adminUserLabel" : "normalUserLabel";
  const detailsKey = isAdmin ? "adminUserDetails" : "normalUserDetails";
  const session = isAdmin ? adminSession : normalSession;
  const metadata = session && session.user && session.user.user_metadata;
  const displayName = isAdmin || isNormal
    ? String((metadata && (metadata.full_name || metadata.name)) || translate(roleKey))
    : translate(roleKey);
  const details = translate(detailsKey);
  const avatar = isAdmin ? "S" : "U";

  sidebarAdminFeedbackButton.hidden = !isAdmin;
  sidebarAdminPasswordButton.hidden = !isAdmin;
  sidebarUserManagementButton.hidden = !isAdmin;
  sidebarUserManagementSidebarButton.hidden = !isAdmin;
  sidebarAdminLogoutButton.hidden = !(isAdmin || isNormal);
  sidebarAdminLogoutButton.dataset.i18n = isAdmin ? "adminLogout" : "normalLogout";
  sidebarAdminLogoutButton.textContent = translate(isAdmin ? "adminLogout" : "normalLogout");
  sidebarUserButton.dataset.i18nAriaLabel = "userProfileButtonLabel";
  sidebarUserButton.setAttribute("aria-label", translate("userProfileButtonLabel", { role: translate(roleKey) }));
  sidebarUserAvatar.textContent = avatar;
  sidebarUserName.textContent = displayName;
  sidebarUserDetails.textContent = details;
  sidebarUserMenuAvatar.textContent = avatar;
  sidebarUserMenuName.textContent = displayName;
  sidebarUserMenuDetails.textContent = details;
}

function saveAdminSession(session) {
  adminSession = session;
  try {
    localStorage.setItem(adminSessionStorageKey, JSON.stringify(session));
  } catch (error) {
    console.error("Could not persist the admin session on this device.", error);
  }
}

function clearAdminSession() {
  adminSession = null;
  try {
    localStorage.removeItem(adminSessionStorageKey);
    sessionStorage.removeItem(adminSessionStorageKey);
  } catch (error) {
    console.error("Could not clear the saved admin session.", error);
  }
}

function saveNormalSession(session) {
  normalSession = session;
  try {
    localStorage.setItem(normalSessionStorageKey, JSON.stringify(session));
  } catch (error) {
    console.error("Could not persist the Normal User session on this device.", error);
  }
}

function clearNormalSession() {
  normalSession = null;
  try {
    localStorage.removeItem(normalSessionStorageKey);
    sessionStorage.removeItem(normalSessionStorageKey);
  } catch (error) {
    console.error("Could not clear the saved Normal User session.", error);
  }
}

async function requestSupabaseAuth(path, options) {
  const settings = getInventorySupabaseSettings();
  if (!settings) throw new Error("Supabase is not configured");
  const headers = {
    apikey: settings.publishableKey,
    "Content-Type": "application/json"
  };
  if (options.accessToken) headers.Authorization = `Bearer ${options.accessToken}`;
  const response = await fetch(`${settings.projectUrl}/auth/v1/${path}`, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  if (!response.ok) {
    throw new Error(`Supabase authentication request failed: ${response.status} ${await response.text()}`);
  }
  return response.status === 204 ? null : response.json();
}

function normalizePhoneNumber(value) {
  const digits = String(value || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("855")) return `+${digits}`;
  if (digits.startsWith("0")) return `+855${digits.slice(1)}`;
  return `+855${digits}`;
}

async function refreshAdminSession() {
  if (!adminSession || !adminSession.refresh_token) {
    throw new Error("No refresh token is available for the admin session");
  }
  const refreshed = await requestSupabaseAuth("token?grant_type=refresh_token", {
    method: "POST",
    body: { refresh_token: adminSession.refresh_token }
  });
  if (!refreshed.user || refreshed.user.app_metadata?.role !== "admin") {
    clearAdminSession();
    setCurrentUserRole("viewer");
    throw new Error("The refreshed session is not an administrator session");
  }
  saveAdminSession({
    ...refreshed,
    expires_at: Date.now() + Number(refreshed.expires_in || 3600) * 1000
  });
  return adminSession.access_token;
}

async function refreshNormalSession() {
  if (!normalSession || !normalSession.refresh_token) {
    throw new Error("No refresh token is available for the Normal User session");
  }
  const refreshed = await requestSupabaseAuth("token?grant_type=refresh_token", {
    method: "POST",
    body: { refresh_token: normalSession.refresh_token }
  });
  if (!refreshed.user || refreshed.user.app_metadata?.role !== "normal_user") {
    clearNormalSession();
    setCurrentUserRole("viewer");
    throw new Error("The refreshed account is not a Normal User");
  }
  saveNormalSession({
    ...refreshed,
    expires_at: Date.now() + Number(refreshed.expires_in || 3600) * 1000
  });
  return normalSession.access_token;
}

async function getNormalAccessToken() {
  if (!normalSession) throw new Error("Normal User sign-in is required");
  if (normalSession.expires_at <= Date.now() + 60000) return refreshNormalSession();
  return normalSession.access_token;
}

async function getAdminAccessToken() {
  if (!adminSession) throw new Error("Admin sign-in is required");
  if (adminSession.expires_at <= Date.now() + 60000) return refreshAdminSession();
  return adminSession.access_token;
}

function readSavedSession(storageKey) {
  const savedSession = localStorage.getItem(storageKey);
  if (savedSession) return JSON.parse(savedSession);

  const tabSession = sessionStorage.getItem(storageKey);
  if (!tabSession) return null;
  localStorage.setItem(storageKey, tabSession);
  sessionStorage.removeItem(storageKey);
  return JSON.parse(tabSession);
}

async function restoreAdminSession() {
  let savedSession;
  try {
    savedSession = readSavedSession(adminSessionStorageKey);
  } catch (error) {
    console.error("Could not read the saved admin session.", error);
    clearAdminSession();
    return false;
  }
  if (!savedSession || !savedSession.access_token || !savedSession.refresh_token) return false;
  adminSession = savedSession;
  try {
    await refreshAdminSession();
    setCurrentUserRole("admin");
    return true;
  } catch (error) {
    console.error("Could not restore the admin session.", error);
    clearAdminSession();
    setCurrentUserRole("viewer");
    return false;
  }
}

async function restoreNormalSession() {
  let savedSession;
  try {
    savedSession = readSavedSession(normalSessionStorageKey);
  } catch (error) {
    console.error("Could not read the saved Normal User session.", error);
    clearNormalSession();
    return false;
  }
  if (!savedSession || !savedSession.access_token || !savedSession.refresh_token) return false;
  normalSession = savedSession;
  try {
    await refreshNormalSession();
    setCurrentUserRole("normal");
    return true;
  } catch (error) {
    console.error("Could not restore the Normal User session.", error);
    clearNormalSession();
    setCurrentUserRole("viewer");
    return false;
  }
}

async function initializeUserAccess() {
  const setupLink = getAdminPasswordSetupSessionFromUrl();
  if (setupLink) {
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    if (!setupLink.session) {
      roleStatus.textContent = translate("adminPasswordSetupLinkInvalid");
      roleDialog.showModal();
      return;
    }
    adminPasswordSetupSession = setupLink.session;
    adminPasswordSetupDialog.showModal();
    adminNewPassword.focus();
    return;
  }
  if (await restoreAdminSession()) {
    void loadFeedbackNotifications({ silent: true });
    return;
  }
  if (await restoreNormalSession()) {
    void loadFeedbackNotifications({ silent: true });
    return;
  }
  void loadFeedbackNotifications({ silent: true });
  roleDialog.showModal();
}

function getAdminPasswordSetupSessionFromUrl() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  if (!["invite", "recovery"].includes(params.get("type"))) return null;

  const accessToken = params.get("access_token");
  const refreshToken = params.get("refresh_token");
  if (!accessToken || !refreshToken) return { session: null };

  const expiresIn = Number(params.get("expires_in")) || 3600;
  const expiresAt = Number(params.get("expires_at"));
  return {
    session: {
      access_token: accessToken,
      refresh_token: refreshToken,
      expires_in: expiresIn,
      expires_at: expiresAt > 0 ? expiresAt * 1000 : Date.now() + expiresIn * 1000
    }
  };
}

async function submitAdminPasswordSetup(event) {
  event.preventDefault();
  if (!adminPasswordSetupForm.reportValidity()) return;
  if (adminNewPassword.value !== adminConfirmPassword.value) {
    adminPasswordSetupStatus.textContent = translate("adminPasswordMismatch");
    return;
  }
  if (!adminPasswordSetupSession) {
    adminPasswordSetupStatus.textContent = translate("adminPasswordSetupLinkInvalid");
    return;
  }

  adminPasswordSetupSubmit.disabled = true;
  adminPasswordSetupStatus.textContent = translate("adminPasswordSetupSaving");
  try {
    const user = await requestSupabaseAuth("user", {
      method: "PUT",
      accessToken: adminPasswordSetupSession.access_token,
      body: { password: adminNewPassword.value }
    });
    if (!user || user.app_metadata?.role !== "admin") {
      adminPasswordSetupDialog.close();
      roleStatus.textContent = translate("adminLoginNotAuthorized");
      roleDialog.showModal();
      return;
    }

    saveAdminSession({ ...adminPasswordSetupSession, user });
    adminPasswordSetupSession = null;
    adminPasswordSetupForm.reset();
    adminPasswordSetupDialog.close();
    setCurrentUserRole("admin");
  } catch (error) {
    console.error("Could not set the administrator password.", error);
    adminPasswordSetupStatus.textContent = translate("adminPasswordSetupFailed");
  } finally {
    adminPasswordSetupSubmit.disabled = false;
  }
}

async function submitAdminPasswordChange(event) {
  event.preventDefault();
  if (!adminPasswordChangeForm.reportValidity()) return;
  adminPasswordChangeStatus.classList.remove("is-success");
  if (adminChangedPassword.value !== adminConfirmChangedPassword.value) {
    adminPasswordChangeStatus.textContent = translate("adminPasswordChangeMismatch");
    return;
  }
  if (currentUserRole !== "admin" || !adminSession || !adminSession.user) {
    adminPasswordChangeStatus.textContent = translate("adminPasswordChangeNotAuthorized");
    return;
  }

  adminPasswordChangeSubmit.disabled = true;
  adminPasswordChangeStatus.textContent = translate("adminPasswordChangeSaving");
  try {
    const email = String(inventorySupabaseConfig.adminEmail || "").trim();
    if (!email) throw new Error("The administrator email is not configured");
    const verifiedSession = await requestSupabaseAuth("token?grant_type=password", {
      method: "POST",
      body: { email, password: adminCurrentPassword.value }
    });
    if (
      !verifiedSession.user
      || verifiedSession.user.app_metadata?.role !== "admin"
      || verifiedSession.user.id !== adminSession.user.id
    ) {
      adminPasswordChangeStatus.textContent = translate("adminPasswordChangeNotAuthorized");
      return;
    }

    const user = await requestSupabaseAuth("user", {
      method: "PUT",
      accessToken: verifiedSession.access_token,
      body: { password: adminChangedPassword.value }
    });
    if (!user || user.app_metadata?.role !== "admin" || user.id !== verifiedSession.user.id) {
      adminPasswordChangeStatus.textContent = translate("adminPasswordChangeFailed");
      return;
    }

    saveAdminSession({
      ...verifiedSession,
      user,
      expires_at: Date.now() + Number(verifiedSession.expires_in || 3600) * 1000
    });
    adminPasswordChangeForm.reset();
    adminPasswordChangeStatus.classList.add("is-success");
    adminPasswordChangeStatus.textContent = translate("adminPasswordChangeSuccess");
  } catch (error) {
    console.error("Could not change the administrator password.", error);
    adminPasswordChangeStatus.textContent = translate("adminPasswordChangeFailed");
  } finally {
    adminPasswordChangeSubmit.disabled = false;
  }
}

function ensureCompanyConditionsDocument() {
  if (!companyConditionsDocument) {
    companyConditionsDocument = createDefaultCompanyConditionsDocument();
  }
}

async function persistCompanyConditionsDocument() {
  if (currentUserRole !== "admin" || !adminSession) {
    throw new Error("Only an authenticated administrator can save company conditions");
  }
  const settings = getInventorySupabaseSettings();
  if (!settings) throw new Error("Supabase is not configured");
  const accessToken = await getAdminAccessToken();
  const url = new URL(`${settings.projectUrl}/rest/v1/company_conditions_document`);
  url.searchParams.set("on_conflict", "id");
  let response = await fetch(url, {
    method: "POST",
    headers: {
      apikey: settings.publishableKey,
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal"
    },
    body: JSON.stringify({
      id: 1,
      data: companyConditionsDocument,
      updated_at: new Date().toISOString(),
      updated_by: adminSession.user.id
    })
  });
  if (!response.ok) {
    throw new Error(`Could not save company conditions: ${response.status} ${await response.text()}`);
  }
}

function findCompanyConditionRecord(id, documentData = companyConditionsDocument) {
  const category = documentData && documentData[selectedCompanyCategory];
  if (!category) return null;
  for (let groupIndex = 0; groupIndex < category.groups.length; groupIndex += 1) {
    const rowIndex = category.groups[groupIndex].rows.findIndex((row) => row.id === id);
    if (rowIndex >= 0) {
      return {
        kind: "row",
        groupIndex,
        rowIndex,
        record: category.groups[groupIndex].rows[rowIndex]
      };
    }
  }
  const noteIndex = category.notes.findIndex((note) => note.id === id);
  return noteIndex >= 0
    ? { kind: "note", noteIndex, record: category.notes[noteIndex] }
    : null;
}

function openCompanyConditionEditor(id) {
  ensureCompanyConditionsDocument();
  const category = companyConditionsDocument[selectedCompanyCategory];
  const existing = id ? findCompanyConditionRecord(id) : null;
  if (id && !existing) throw new Error("Company condition record was not found");
  if (!category.groups.length) {
    category.groups.push({
      key: selectedCompanyCategory,
      category: companyCategoryHeading.textContent,
      type: "",
      rows: []
    });
  }

  companyEditorGroup.textContent = "";
  category.groups.forEach((group, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = [group.category, group.type].filter(Boolean).join(" · ") || group.key;
    companyEditorGroup.appendChild(option);
  });
  const selectedGroupIndex = existing && existing.kind === "row" ? existing.groupIndex : 0;
  companyEditorGroup.value = String(selectedGroupIndex);
  companyEditorTypeField.hidden = selectedCompanyCategory !== "shampoo-lotion";
  companyEditorType.value = existing && existing.kind === "row"
    ? existing.record.type || category.groups[selectedGroupIndex].type || ""
    : category.groups[selectedGroupIndex].type || "";
  companyEditorBrand.value = existing && existing.kind === "row" ? existing.record.brand : "";
  companyEditorExpiry.value = existing ? existing.record.expiry : "";
  companyEditorCondition.value = existing ? existing.record.condition : "";
  companyEditorNote.value = existing && existing.kind === "note" ? existing.record.note : "";
  companyEditorHighlight.value = existing ? existing.record.highlight || "" : "";
  companyConditionBeingEdited = id || null;
  companyEditorStatus.textContent = "";
  companyConditionEditor.showModal();
  (existing && existing.kind === "row" ? companyEditorBrand : companyEditorNote).focus();
}

function applyCompanyConditionEdit(documentData, id) {
  const category = documentData[selectedCompanyCategory];
  const existing = id ? findCompanyConditionRecord(id, documentData) : null;
  const groupIndex = Number(companyEditorGroup.value);
  const group = category.groups[groupIndex];
  if (!group) throw new Error("Choose a valid company condition category");
  const expiry = companyEditorExpiry.value.trim();
  const condition = companyEditorCondition.value.trim();
  const highlight = companyEditorHighlight.value;
  const noteText = companyEditorNote.value.trim();
  if (!expiry || !condition || (!noteText && !companyEditorBrand.value.trim())) {
    throw new Error("Enter the brand or note, expiry, and change condition");
  }

  const recordId = id || newCompanyConditionId();
  if (noteText) {
    const note = {
      id: recordId,
      note: noteText,
      noteColSpan: selectedCompanyCategory === "shampoo-lotion" ? 3 : 2,
      noteClass: (existing && existing.kind === "note" ? existing.record.noteClass : "")
        || (selectedCompanyCategory === "shampoo-lotion" ? "company-condition-note" : ""),
      expiry,
      condition,
      highlight
    };
    if (existing && existing.kind === "note") {
      category.notes.splice(existing.noteIndex, 1, note);
    } else {
      if (existing && existing.kind === "row") {
        category.groups[existing.groupIndex].rows.splice(existing.rowIndex, 1);
      }
      category.notes.push(note);
    }
  } else {
    const row = {
      id: recordId,
      type: companyEditorType.value.trim(),
      brand: companyEditorBrand.value.trim(),
      expiry,
      condition,
      highlight
    };
    if (existing && existing.kind === "row" && existing.groupIndex === groupIndex) {
      group.rows.splice(existing.rowIndex, 1, row);
    } else {
      if (existing && existing.kind === "row") {
        category.groups[existing.groupIndex].rows.splice(existing.rowIndex, 1);
      } else if (existing && existing.kind === "note") {
        category.notes.splice(existing.noteIndex, 1);
      }
      group.rows.push(row);
    }
  }
}

async function saveCompanyConditionFromEditor(event) {
  event.preventDefault();
  if (companyConditionEditorForm.reportValidity() === false) return;
  ensureCompanyConditionsDocument();
  const previousDocument = JSON.parse(JSON.stringify(companyConditionsDocument));
  const nextDocument = JSON.parse(JSON.stringify(companyConditionsDocument));
  try {
    applyCompanyConditionEdit(nextDocument, companyConditionBeingEdited);
  } catch (error) {
    companyEditorStatus.textContent = error.message;
    return;
  }

  companyConditionsDocument = nextDocument;
  document.getElementById("saveCompanyCondition").disabled = true;
  companyEditorStatus.textContent = translate("companyAdminLoading");
  try {
    await persistCompanyConditionsDocument();
    companyConditionsDocumentLoaded = true;
    companyConditionEditor.close();
    renderCompanyConditions();
    companyAdminStatus.textContent = translate("companyAdminSaveSuccess");
  } catch (error) {
    console.error("Could not save company condition changes.", error);
    companyConditionsDocument = previousDocument;
    companyEditorStatus.textContent = translate("companyAdminSaveError");
    renderCompanyConditions();
  } finally {
    document.getElementById("saveCompanyCondition").disabled = false;
  }
}

async function deleteCompanyCondition(id) {
  if (!window.confirm(translate("companyDeleteConfirm"))) return;
  ensureCompanyConditionsDocument();
  const previousDocument = JSON.parse(JSON.stringify(companyConditionsDocument));
  const category = companyConditionsDocument[selectedCompanyCategory];
  const record = findCompanyConditionRecord(id);
  if (!record) throw new Error("Company condition record was not found");
  if (record.kind === "row") category.groups[record.groupIndex].rows.splice(record.rowIndex, 1);
  else category.notes.splice(record.noteIndex, 1);

  renderCompanyConditions();
  companyAdminStatus.textContent = translate("companyAdminLoading");
  try {
    await persistCompanyConditionsDocument();
    companyAdminStatus.textContent = translate("companyAdminSaveSuccess");
  } catch (error) {
    console.error("Could not delete company condition.", error);
    companyConditionsDocument = previousDocument;
    renderCompanyConditions();
    companyAdminStatus.textContent = translate("companyAdminSaveError");
  }
}

async function submitAdminLogin(event) {
  event.preventDefault();
  if (!adminLoginForm.reportValidity()) return;
  const username = adminUsername.value.trim().toLocaleLowerCase();
  const email = String(inventorySupabaseConfig.adminEmail || "").trim();
  const phone = normalizePhoneNumber(username);
  if (username !== "dara-vs" && !phone) {
    adminLoginStatus.textContent = translate("adminLoginFailed");
    return;
  }
  if (username === "dara-vs" && !email) {
    adminLoginStatus.textContent = translate("adminLoginFailed");
    return;
  }

  adminLoginSubmit.disabled = true;
  adminLoginStatus.textContent = translate("adminLoginChecking");
  try {
    const session = await requestSupabaseAuth("token?grant_type=password", {
      method: "POST",
      body: username === "dara-vs"
        ? { email, password: adminPassword.value }
        : { phone, password: adminPassword.value }
    });
    if (!session.user || session.user.app_metadata?.role !== "admin") {
      adminLoginStatus.textContent = translate("adminLoginNotAuthorized");
      return;
    }
    saveAdminSession({
      ...session,
      expires_at: Date.now() + Number(session.expires_in || 3600) * 1000
    });
    setCurrentUserRole("admin");
    adminPassword.value = "";
    roleDialog.close();
  } catch (error) {
    console.error("Admin sign-in failed.", error);
    adminLoginStatus.textContent = translate("adminLoginFailed");
  } finally {
    adminLoginSubmit.disabled = false;
  }
}

async function submitNormalLogin(event) {
  event.preventDefault();
  if (!normalLoginForm.reportValidity()) return;

  normalLoginSubmit.disabled = true;
  normalLoginStatus.textContent = translate("normalLoginChecking");
  try {
    const session = await requestNormalLogin(normalName.value, normalPassword.value);
    saveNormalSession({
      ...session,
      expires_at: Date.now() + Number(session.expires_in || 3600) * 1000
    });
    setCurrentUserRole("normal");
    normalPassword.value = "";
    roleDialog.close();
  } catch (error) {
    console.error("Normal User sign-in failed.", error);
    const loginErrorMessages = {
      login_request_pending: "normalLoginApprovalPending",
      login_request_denied: "normalLoginRequestDenied",
      normal_user_not_found: "normalLoginNotFound"
    };
    normalLoginStatus.textContent = translate(
      loginErrorMessages[error.message] || "normalLoginFailed"
    );
  } finally {
    normalLoginSubmit.disabled = false;
  }
}

async function submitNormalLoginRequest() {
  if (!normalLoginForm.reportValidity()) return;
  normalLoginRequestSubmit.disabled = true;
  normalLoginStatus.textContent = translate("normalLoginRequestSending");
  try {
    await requestNormalRegistration(normalName.value, normalPassword.value);
    normalPassword.value = "";
    normalLoginStatus.textContent = translate("normalLoginRequestSent");
  } catch (error) {
    console.error("Normal User login request failed.", error);
    normalLoginStatus.textContent = error.message === "user_name_exists"
      ? translate("normalLoginRequestExists")
      : error.message === "invalid_user_input"
      ? translate("normalLoginRequestInvalid")
      : error.message === "unauthorized"
      ? translate("normalLoginRequestUnavailable")
      : translate("normalLoginRequestError");
  } finally {
    normalLoginRequestSubmit.disabled = false;
  }
}

async function requestNormalRegistration(name, password) {
  const settings = getInventorySupabaseSettings();
  if (!settings) throw new Error("Supabase is not configured");
  const response = await fetch(`${settings.projectUrl}/functions/v1/user-management`, {
    method: "POST",
    headers: {
      apikey: settings.publishableKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      action: "register_request",
      username: name.trim(),
      password
    })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(String(result.error || "registration_failed"));
  return result;
}

async function requestNormalLogin(name, password) {
  const settings = getInventorySupabaseSettings();
  if (!settings) throw new Error("Supabase is not configured");
  const response = await fetch(`${settings.projectUrl}/functions/v1/user-management`, {
    method: "POST",
    headers: {
      apikey: settings.publishableKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      action: "normal_login",
      name: name.trim(),
      password
    })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (result.error === "normal_user_required") {
      normalLoginStatus.textContent = translate("normalLoginNotAuthorized");
    }
    throw new Error(String(result.error || "normal_login_failed"));
  }
  if (!result.user || result.user.app_metadata?.role !== "normal_user") {
    throw new Error("Normal User login did not return a valid session");
  }
  return result;
}

async function signOutAdmin() {
  const accessToken = adminSession && adminSession.access_token;
  clearAdminSession();
  setCurrentUserRole("viewer");
  adminLoginForm.hidden = true;
  roleChoices.hidden = false;
  roleStatus.textContent = "";
  roleDialog.showModal();
  if (!accessToken) return;
  try {
    await requestSupabaseAuth("logout", { method: "POST", accessToken });
  } catch (error) {
    console.error("Could not revoke the Supabase session during sign-out.", error);
    roleStatus.textContent = translate("adminLogoutError");
  }
}

async function signOutNormal() {
  const accessToken = normalSession && normalSession.access_token;
  clearNormalSession();
  setCurrentUserRole("viewer");
  normalLoginForm.hidden = true;
  roleChoices.hidden = false;
  roleStatus.textContent = "";
  roleDialog.showModal();
  if (!accessToken) return;
  try {
    await requestSupabaseAuth("logout", { method: "POST", accessToken });
  } catch (error) {
    console.error("Could not revoke the Normal User session during sign-out.", error);
    roleStatus.textContent = translate("normalLogoutError");
  }
}

async function requestUserManagement(action, body, accessTokenOverride) {
  const settings = getInventorySupabaseSettings();
  if (!settings) throw new Error("Supabase is not configured");
  const accessToken = accessTokenOverride || await getAdminAccessToken();
  const response = await fetch(`${settings.projectUrl}/functions/v1/user-management`, {
    method: action ? "POST" : "GET",
    headers: {
      apikey: settings.publishableKey,
      Authorization: `Bearer ${accessToken}`,
      ...(action ? { "Content-Type": "application/json" } : {})
    },
    ...(action ? { body: JSON.stringify(body) } : {})
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(String(result.error || "user_management_failed"));
  }
  return result;
}

function createUserManagementRow(user) {
  const row = document.createElement("div");
  row.className = "user-management-row";

  const identity = document.createElement("div");
  identity.className = "user-management-user";
  const name = document.createElement("strong");
  name.textContent = user.full_name || user.phone || user.email || "User";
  const phone = document.createElement("span");
  phone.textContent = user.phone || user.email;
  identity.append(name, phone);
  if (user.last_sign_in_at) {
    const lastSignIn = document.createElement("span");
    const date = new Date(user.last_sign_in_at);
    lastSignIn.textContent = Number.isNaN(date.getTime())
      ? translate("userLastSignInUnknown")
      : `${translate("userLastSignIn")}: ${date.toLocaleString()}`;
    identity.append(lastSignIn);
  } else {
    const neverSignedIn = document.createElement("span");
    neverSignedIn.textContent = translate("userNeverSignedIn");
    identity.append(neverSignedIn);
  }

  const role = document.createElement("select");
  role.setAttribute("aria-label", translate("newUserRoleLabel"));
  ["normal_user", "super_admin"].forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = translate(value === "normal_user" ? "normalUserRoleOption" : "superAdminRoleOption");
    role.append(option);
  });
  role.value = user.role;

  const active = document.createElement("label");
  active.className = "user-management-active";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = user.active;
  const activeText = document.createElement("span");
  activeText.textContent = translate("userActiveLabel");
  active.append(checkbox, activeText);

  const save = document.createElement("button");
  save.type = "button";
  save.className = "secondary-button";
  save.textContent = translate("saveUserButton");
  save.addEventListener("click", async () => {
    save.disabled = true;
    userManagementStatus.textContent = translate("userManagementSaving");
    try {
      await requestUserManagement("update", {
        action: "update",
        user_id: user.id,
        role: role.value,
        active: checkbox.checked
      });
      userManagementStatus.textContent = translate("userManagementSaved");
      await loadUserManagementUsers();
    } catch (error) {
      console.error("Could not update a user.", error);
      userManagementStatus.textContent = translate("userManagementUpdateError");
    } finally {
      save.disabled = false;
    }
  });

  const actions = document.createElement("div");
  actions.className = "user-management-actions";
  actions.append(save);

  if (user.role === "normal_user") {
    const resetPassword = document.createElement("button");
    resetPassword.type = "button";
    resetPassword.className = "secondary-button";
    resetPassword.textContent = translate("resetUserPassword");
    resetPassword.addEventListener("click", () => {
      userManagementResetTarget = user;
      userPasswordResetForm.reset();
      userPasswordResetStatus.textContent = "";
      userPasswordResetDialog.showModal();
      document.getElementById("resetUserPasswordInput").focus();
    });
    actions.append(resetPassword);
  }

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "secondary-button user-management-delete";
  remove.textContent = translate("deleteUserButton");
  remove.addEventListener("click", async () => {
    if (!window.confirm(translate("deleteUserConfirm", { name: user.full_name || user.email }))) return;
    remove.disabled = true;
    userManagementStatus.textContent = translate("userManagementDeleting");
    try {
      await requestUserManagement("delete", {
        action: "delete",
        user_id: user.id
      });
      userManagementStatus.textContent = translate("userManagementDeleted");
      await loadUserManagementUsers();
    } catch (error) {
      console.error("Could not delete a user.", error);
      userManagementStatus.textContent = translate("userManagementDeleteError");
    } finally {
      remove.disabled = false;
    }
  });

  actions.append(remove);
  row.append(identity, role, active, actions);
  return row;
}

function renderUserManagementUsers(users) {
  userManagementList.replaceChildren();
  if (!Array.isArray(users) || users.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = translate("userManagementEmpty");
    userManagementList.append(empty);
    return;
  }
  users.forEach((user) => userManagementList.append(createUserManagementRow(user)));
}

async function loadUserManagementUsers() {
  userManagementStatus.textContent = translate("userManagementLoading");
  try {
    const result = await requestUserManagement();
    renderUserManagementUsers(result.users);
    userManagementStatus.textContent = "";
  } catch (error) {
    console.error("Could not load users.", error);
    userManagementStatus.textContent = translate("userManagementLoadError");
  }
}

async function createUserManagementUser(event) {
  event.preventDefault();
  if (!userManagementCreateForm.reportValidity()) return;
  const submit = document.getElementById("createUserSubmit");
  submit.disabled = true;
  userManagementStatus.textContent = translate("userManagementCreating");
  try {
    await requestUserManagement("create", {
      action: "create",
      full_name: document.getElementById("newUserName").value.trim(),
      password: document.getElementById("newUserPassword").value,
      role: document.getElementById("newUserRole").value
    });
    userManagementCreateForm.reset();
    userManagementStatus.textContent = translate("userManagementCreated");
    await loadUserManagementUsers();
  } catch (error) {
    console.error("Could not create a user.", error);
    userManagementStatus.textContent = translate("userManagementCreateError");
  } finally {
    submit.disabled = false;
  }
}

async function resetUserManagementPassword(event) {
  event.preventDefault();
  if (!userManagementResetTarget || !userPasswordResetForm.reportValidity()) return;

  const passwordInput = document.getElementById("resetUserPasswordInput");
  const confirmInput = document.getElementById("resetUserPasswordConfirm");
  if (passwordInput.value !== confirmInput.value) {
    userPasswordResetStatus.textContent = translate("resetUserPasswordMismatch");
    confirmInput.focus();
    return;
  }

  const submit = document.getElementById("resetUserPasswordSubmit");
  submit.disabled = true;
  userPasswordResetStatus.textContent = translate("resetUserPasswordSaving");
  try {
    await requestUserManagement("reset_password", {
      action: "reset_password",
      user_id: userManagementResetTarget.id,
      password: passwordInput.value
    });
    userPasswordResetForm.reset();
    userPasswordResetStatus.textContent = translate("resetUserPasswordSaved");
  } catch (error) {
    console.error("Could not reset a user's password.", error);
    userPasswordResetStatus.textContent = translate("resetUserPasswordError");
  } finally {
    submit.disabled = false;
  }
}

function createLoginRequestRow(request) {
  const row = document.createElement("div");
  row.className = "login-request-row";

  const identity = document.createElement("div");
  identity.className = "user-management-user";
  const name = document.createElement("strong");
  name.textContent = request.full_name || request.phone || "User";
  const phone = document.createElement("span");
  phone.textContent = request.phone || "";
  identity.append(name, phone);

  const status = document.createElement("span");
  status.className = "login-request-status";
  status.textContent = translate(request.status === "pending"
    ? "loginRequestPending"
    : request.status === "approved" ? "loginRequestApproved" : "loginRequestDenied");

  const actions = document.createElement("div");
  actions.className = "login-request-actions";
  const approve = document.createElement("button");
  approve.type = "button";
  approve.className = "primary-button";
  approve.textContent = translate("approveLoginRequest");
  const deny = document.createElement("button");
  deny.type = "button";
  deny.className = "secondary-button";
  deny.textContent = translate("denyLoginRequest");

  const review = async (nextStatus) => {
    approve.disabled = true;
    deny.disabled = true;
    loginRequestsStatus.textContent = translate("loginRequestsSaving");
    try {
      await requestUserManagement(
        nextStatus === "approved" ? "approve_login" : "deny_login",
        {
          action: nextStatus === "approved" ? "approve_login" : "deny_login",
          request_id: request.id
        }
      );
      loginRequestsStatus.textContent = translate("loginRequestsSaved");
      await loadLoginRequests();
    } catch (error) {
      console.error("Could not review login request.", error);
      loginRequestsStatus.textContent = translate("loginRequestsError");
    }
  };

  approve.addEventListener("click", () => void review("approved"));
  deny.addEventListener("click", () => void review("denied"));
  if (request.status !== "pending") {
    approve.hidden = true;
    deny.hidden = true;
  }
  actions.append(approve, deny);
  row.append(identity, status, actions);
  return row;
}

function renderLoginRequests(requests) {
  loginRequestsList.replaceChildren();
  if (!Array.isArray(requests) || requests.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = translate("loginRequestsEmpty");
    loginRequestsList.append(empty);
    return;
  }
  requests.forEach((request) => loginRequestsList.append(createLoginRequestRow(request)));
}

async function loadLoginRequests() {
  loginRequestsStatus.textContent = translate("loginRequestsLoading");
  try {
    const result = await requestUserManagement(
      "list_login_requests",
      { action: "list_login_requests" }
    );
    renderLoginRequests(result.requests);
    loginRequestsStatus.textContent = "";
  } catch (error) {
    console.error("Could not load login requests.", error);
    loginRequestsStatus.textContent = translate("loginRequestsError");
  }
}

function filterCompanyConditions() {
  const query = companyConditionSearch.value.trim().toLocaleLowerCase();
  let visibleRows = 0;
  companyConditionsRows.querySelectorAll("tr").forEach((row) => {
    const searchableText = row.dataset.searchText || row.textContent.toLocaleLowerCase();
    const matches = !query || searchableText.includes(query);
    row.hidden = !matches;
    if (matches) visibleRows += 1;
  });
  companyConditionsTableWrap.classList.toggle("company-condition-search-active", Boolean(query));
  companySearchStatus.textContent = !query
    ? ""
    : visibleRows
      ? translate("companySearchResultCount", { count: String(visibleRows) })
      : translate("companySearchNoResults");
}

function selectCompanyCategory(option) {
  if (!option) throw new Error("Company category option was not found");

  selectedCompanyCategory = option.dataset.companyCategory;
  companyCategoryHeading.textContent = selectedCompanyCategory === "all"
    ? translate("companyCategoryAll")
    : option.dataset.companyCategoryTitle || option.textContent.trim();
  companyMilkPowderNote.hidden = selectedCompanyCategory !== "milk-powder";
  addCompanyConditionButton.hidden = currentUserRole !== "admin" || selectedCompanyCategory === "all";
  companyConditionSearch.value = "";
  companyCategoryOptions.forEach((candidate) => {
    candidate.setAttribute("aria-pressed", String(candidate === option));
  });
  if (companyCategoryDialog.open) companyCategoryDialog.close();
  renderCompanyConditions();
}

function setLanguage(language) {
  if (!Object.prototype.hasOwnProperty.call(translations, language)) {
    throw new Error(`Unsupported language: ${language}`);
  }

  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = translate("pageTitle");
  introWelcome.textContent = translate("welcomeMessage");
  brandName.textContent = translate("creatorName");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  if (selectedCompanyCategory === "all") {
    companyCategoryHeading.textContent = translate("companyCategoryAll");
  }
  updateAdminPasswordToggle();
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", translate(element.dataset.i18nPlaceholder));
  });
  companyConditionsRows.querySelectorAll("[data-label-key]").forEach((cell) => {
    cell.dataset.label = translate(cell.dataset.labelKey);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
  });
  updateSidebarUserProfile(currentUserRole);
  languageButtons.forEach((button) => {
    const selected = button.dataset.language === language;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  updateThemeButton();
  updateHomeClock();
  updateDiscount();
  updateTarget();
  updateProfitLoss();
  stockAlertsStatus.textContent = stockInventoryStatusKey ? translate(stockInventoryStatusKey) : "";
  stockWithdrawalStatus.textContent = stockWithdrawalsStatusKey
    ? translate(stockWithdrawalsStatusKey)
    : "";
  saveStockWithdrawalButton.textContent = translate(
    stockWithdrawalBeingEdited ? "stockWithdrawalUpdate" : "stockWithdrawalSave"
  );
  cancelStockWithdrawalEditButton.hidden = !stockWithdrawalBeingEdited;
  stockAdminStatus.textContent = stockAdminStatusKey ? translate(stockAdminStatusKey) : "";
  stockExpiryNoticeStatus.textContent = stockExpiryNoticeStatusKey
    ? translate(stockExpiryNoticeStatusKey)
    : "";
  saveStockBatchButton.textContent = translate(
    stockBatchBeingEdited ? "stockUpdateBatch" : "stockAddBatch"
  );
  cancelStockBatchEditButton.hidden = !stockBatchBeingEdited;
  renderStockAlerts();
  renderStockWithdrawals();
  renderStockProductOptions();
  renderStockInventoryAdminList();
  renderFeedbackNotifications();
  saveInventoryReportButton.textContent = translate(
    inventoryReportBeingEdited ? "inventoryUpdate" : "inventorySave"
  );
  cancelInventoryReportEditButton.hidden = !inventoryReportBeingEdited;
  if (inventoryReportBeingEdited) inventoryStatus.textContent = translate("inventoryEditing");
  renderInventoryReports();
  if (inventoryCatalogEntries.length) renderInventoryCatalog();
  renderCompanyConditions();
  if (feedbackDialog.open && !feedbackWorkspace.hidden) {
    renderFeedbackHistory();
    if (feedbackActiveView === "detail" && feedbackSelectedSubmission) {
      renderFeedbackDetail(feedbackSelectedSubmission);
    }
  }
  if (!adminFeedbackDashboard.hidden) {
    if (adminFeedbackDashboardView === "overview") {
      void loadAdminFeedbackOverview();
    } else if (adminFeedbackDashboardView === "list") {
      adminFeedbackTitle.textContent = translate("adminFeedbackQueue");
      renderAdminFeedbackRows();
    } else if (adminFeedbackDashboardView === "storage") {
      adminFeedbackTitle.textContent = translate("adminStorageTitle");
      void loadAdminStorageUsage();
    } else if (adminFeedbackSelectedRecord) {
      adminFeedbackTitle.textContent = adminFeedbackSelectedRecord.subject;
      renderAdminFeedbackDetail();
    }
  }
  window.dispatchEvent(new CustomEvent("baby-artwork-language-change", {
    detail: { language }
  }));
}

function updateThemeButton() {
  const theme = document.documentElement.dataset.theme;
  const nextTheme = theme === "dark" ? "light" : "dark";
  const icons = { light: "☼", dark: "☾" };
  const modeKey = `${nextTheme}Mode`;
  const ariaLabelKey = `enable${nextTheme[0].toUpperCase()}${nextTheme.slice(1)}Mode`;

  sidebarThemeButtonLabel.textContent = translate(modeKey);
  sidebarThemeIcon.textContent = icons[nextTheme];
  sidebarThemeButton.setAttribute("aria-label", translate(ariaLabelKey));
  sidebarNatureThemeButton.setAttribute("aria-pressed", String(theme === "nature"));
  sidebarKhmerThemeButton.setAttribute("aria-pressed", String(theme === "khmer"));
  sidebarGalaxyThemeButton.setAttribute("aria-pressed", String(theme === "galaxy"));
  themeChoiceButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme));
  });
}

function setMobileNavigation(selectedSection) {
  activeMobileNavigation = selectedSection;
  mobileAppNavigation.querySelectorAll("[data-mobile-nav]").forEach((button) => {
    const selected = button.dataset.mobileNav === selectedSection;
    button.classList.toggle("is-active", selected);
    if (selected) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}

function navigateMobileSection(section) {
  if (section === "home") {
    showLandingPanel();
  } else if (section === "scan") {
    openInventoryReports(inventoryReportsButton);
    setMobileNavigation("scan");
    scanInventoryBarcodeButton.click();
  } else if (section === "inventory") {
    openInventoryCatalog(inventoryCatalogMenuItem);
  } else if (section === "reports") {
    openInventoryReports(inventoryReportsMenuItem);
  } else if (section === "apps") {
    selectTool(appsTab);
    showAppChoices();
  } else if (section === "calculator") {
    openCalculatorChooser();
  } else if (section === "conditions") {
    selectTool(appsTab);
    openStockAppButton.click();
  } else if (section === "exp-guide") {
    selectTool(appsTab);
    openExpGuideAppButton.click();
  } else if (section === "gift-set-slow-move") {
    selectTool(appsTab);
    openGiftSetSlowMoveAppButton.click();
  } else if (section === "about") {
    document.getElementById("aboutButton").click();
  } else if (section === "feedback") {
    document.getElementById("feedbackButton").click();
  }
}

function setSidebarUserMenuOpen(isOpen) {
  sidebarUserMenu.hidden = !isOpen;
  sidebarUserButton.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) {
    mobileNavigationBeforeProfile = activeMobileNavigation === "profile"
      ? "home"
      : activeMobileNavigation;
    setMobileNavigation("profile");
  } else if (activeMobileNavigation === "profile") {
    setMobileNavigation(mobileNavigationBeforeProfile);
  }
}

function setSidebarCollapsed(isCollapsed) {
  const labelKey = isCollapsed ? "showMenu" : "hideMenu";
  calculatorLayout.classList.toggle("sidebar-collapsed", isCollapsed);
  sidebarCollapseToggle.setAttribute("aria-expanded", String(!isCollapsed));
  sidebarCollapseToggle.dataset.i18nAriaLabel = labelKey;
  sidebarCollapseToggle.setAttribute("aria-label", translate(labelKey));
  sidebarCollapseToggle.querySelector(".sidebar-collapse-icon").textContent = isCollapsed ? "›" : "‹";
  const sidebarCollapseLabel = sidebarCollapseToggle.querySelector(".sidebar-collapse-label");
  sidebarCollapseLabel.dataset.i18n = labelKey;
  sidebarCollapseLabel.textContent = translate(labelKey);
  if (isCollapsed) {
    [calculateTab, appsTab, inventoryReportsButton, gamesMenuButton, settingsButton].forEach((button) => {
      button.setAttribute("aria-expanded", "false");
    });
    [calculatorSubmenu, appsSubmenu, inventorySubmenu, gamesSubmenu, settingsSubmenu].forEach((submenu) => {
      submenu.hidden = true;
    });
  }
  localStorage.setItem("dragon-calculator-sidebar-collapsed", String(isCollapsed));
}

function setTheme(theme) {
  const selectedTheme = ["light", "nature", "khmer", "galaxy", "dark"].includes(theme) ? theme : "light";
  document.documentElement.dataset.theme = selectedTheme;
  themeColor.content = selectedTheme === "dark"
    ? "#101923"
    : selectedTheme === "nature"
      ? "#2f7657"
      : selectedTheme === "khmer"
        ? "#8a5a2b"
        : selectedTheme === "galaxy"
          ? "#080b24"
          : "#10233f";
  localStorage.setItem("dragon-calculator-theme", selectedTheme);
  const giftSetFrame = document.querySelector("#giftSetSlowMoveView iframe");
  if (giftSetFrame && giftSetFrame.contentWindow) {
    giftSetFrame.contentWindow.postMessage({
      type: "dragon-calculator-theme",
      theme: selectedTheme
    }, "*");
  }
  updateThemeButton();
}

function formatMoney(value) {
  return `$${moneyFormat.format(value)}`;
}

function roundCurrency(value) {
  return Math.round((value + Math.sign(value) * Number.EPSILON) * 100) / 100;
}

function readValidNumber(input) {
  if (!input.value.trim() || !input.validity.valid) return null;
  const value = Number(input.value);
  return Number.isFinite(value) ? value : null;
}

function updateDiscount() {
  const price = readValidNumber(originalPrice);
  const rate = readValidNumber(discountRate);
  if (price === null || rate === null) {
    discountedPrice.textContent = "—";
    discountDetail.textContent = translate("invalidDiscount");
    discountCalculation.textContent = "—";
    return;
  }

  const savings = price * rate / 100;
  const finalPrice = price - savings;
  discountedPrice.textContent = formatMoney(finalPrice);
  discountDetail.textContent = translate("discountSavings", { amount: formatMoney(savings) });
  discountCalculation.textContent = `${formatMoney(price)} × ${percentFormat.format(rate)}% = ${formatMoney(savings)} ${translate("discountSuffix")}; ${formatMoney(price)} − ${formatMoney(savings)} = ${formatMoney(finalPrice)}`;
}

function updateTarget() {
  const target = readValidNumber(salesTarget);
  const actual = readValidNumber(actualSales);
  if (target === null || target <= 0 || actual === null) {
    targetPercent.textContent = "—";
    targetProgress.style.width = "0%";
    progressTrack.setAttribute("aria-valuenow", "0");
    targetDetail.textContent = translate("invalidTarget");
    targetCalculation.textContent = "—";
    return;
  }

  const completion = actual / target * 100;
  const progress = Math.min(completion, 100);
  targetPercent.textContent = `${percentFormat.format(completion)}%`;
  targetProgress.style.width = `${progress}%`;
  progressTrack.setAttribute("aria-valuenow", String(progress));
  targetCalculation.textContent = `${formatMoney(actual)} ÷ ${formatMoney(target)} × 100 = ${percentFormat.format(completion)}%`;

  if (actual < target) {
    targetDetail.textContent = translate("targetRemaining", { amount: formatMoney(target - actual) });
  } else if (actual > target) {
    targetDetail.textContent = translate("targetAbove", { amount: formatMoney(actual - target) });
  } else {
    targetDetail.textContent = translate("targetMet");
  }
}

function updateProfitLoss() {
  const cost = readValidNumber(purchasePrice);
  const price = readValidNumber(salePrice);
  const selectedMode = document.querySelector('input[name="profitDiscountType"]:checked').value;
  const discountInput = selectedMode === "percent" ? profitDiscountRate : profitDiscountAmount;
  if (price === null) {
    profitDiscountAmount.removeAttribute("max");
  } else {
    profitDiscountAmount.max = String(price);
  }
  const discountValue = readValidNumber(discountInput);
  if (cost === null || price === null || discountValue === null) {
    profitLossResult.textContent = "—";
    profitLossResult.classList.remove("loss", "profit", "break-even");
    const discountExceedsPrice = selectedMode === "amount"
      && price !== null
      && profitDiscountAmount.value !== ""
      && Number(profitDiscountAmount.value) > price;
    profitSalePrice.textContent = discountExceedsPrice
      ? translate("amountExceedsSale")
      : translate("invalidProfit");
    profitCalculation.textContent = "—";
    return;
  }

  const discountAmount = roundCurrency(selectedMode === "percent"
    ? price * discountValue / 100
    : discountValue);
  const discountedSalePrice = roundCurrency(price - discountAmount);
  const profit = roundCurrency(discountedSalePrice - cost);
  profitSalePrice.textContent = translate("saleAfterDiscount", { amount: formatMoney(discountedSalePrice) });
  profitLossResult.classList.remove("loss", "profit", "break-even");

  if (profit < 0) {
    profitLossResult.textContent = translate("loss", { amount: formatMoney(Math.abs(profit)) });
    profitLossResult.classList.add("loss");
  } else if (profit > 0) {
    profitLossResult.textContent = translate("profit", { amount: formatMoney(profit) });
    profitLossResult.classList.add("profit");
  } else {
    profitLossResult.textContent = translate("breakEven");
    profitLossResult.classList.add("break-even");
  }

  const difference = profit < 0 ? `−${formatMoney(Math.abs(profit))}` : formatMoney(profit);
  const resultLabel = profit < 0
    ? translate("loss", { amount: formatMoney(Math.abs(profit)) })
    : profit > 0
      ? translate("profit", { amount: formatMoney(profit) })
      : translate("breakEven");
  const discountCalculation = selectedMode === "percent"
    ? `${formatMoney(price)} × (1 − ${percentFormat.format(discountValue)}%) = ${formatMoney(discountedSalePrice)}`
    : `${formatMoney(price)} − ${formatMoney(discountAmount)} = ${formatMoney(discountedSalePrice)}`;
  profitCalculation.textContent = `${discountCalculation}; ${formatMoney(discountedSalePrice)} − ${formatMoney(cost)} = ${difference} (${resultLabel})`;
}

function updateProfitDiscountMode() {
  const selectedMode = document.querySelector('input[name="profitDiscountType"]:checked').value;
  const usePercent = selectedMode === "percent";
  profitPercentField.hidden = !usePercent;
  profitAmountField.hidden = usePercent;
  profitDiscountRate.disabled = !usePercent;
  profitDiscountAmount.disabled = usePercent;
  profitDiscountModes.forEach((input) => {
    input.closest(".mode-option").classList.toggle("selected", input.checked);
  });
  updateProfitLoss();
}

function normalizeWheelName(name) {
  return name.normalize("NFC").toLocaleLowerCase();
}

function saveWheelState() {
  try {
    localStorage.setItem(wheelStorageKey, JSON.stringify(wheelState));
    return true;
  } catch (error) {
    console.error("Could not save the lucky wheel game.", error);
    wheelNotice = { key: "wheelSaveStorageError" };
    return false;
  }
}

function setWheelNotice(key, values) {
  wheelNotice = { key, values };
  wheelStatus.textContent = translate(key, values);
}

function drawLuckyWheel() {
  const { width, height } = wheelCanvas;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(centerX, centerY) - 5;
  const names = wheelState.remaining;
  const lineColor = getComputedStyle(document.documentElement).getPropertyValue("--line").trim() || "#e2e8f0";
  const surfaceColor = getComputedStyle(document.documentElement).getPropertyValue("--surface").trim() || "#ffffff";

  wheelContext.clearRect(0, 0, width, height);
  wheelContext.beginPath();
  wheelContext.arc(centerX, centerY, radius, 0, Math.PI * 2);
  wheelContext.fillStyle = lineColor;
  wheelContext.fill();

  if (names.length === 0) {
    wheelContext.beginPath();
    wheelContext.arc(centerX, centerY, radius - 3, 0, Math.PI * 2);
    wheelContext.fillStyle = surfaceColor;
    wheelContext.fill();
    return;
  }

  const sliceAngle = Math.PI * 2 / names.length;
  const fontSize = names.length > 20 ? 10 : names.length > 12 ? 12 : 15;
  names.forEach((name, index) => {
    const startAngle = -Math.PI / 2 + index * sliceAngle;
    const endAngle = startAngle + sliceAngle;

    wheelContext.beginPath();
    wheelContext.moveTo(centerX, centerY);
    wheelContext.arc(centerX, centerY, radius - 3, startAngle, endAngle);
    wheelContext.closePath();
    wheelContext.fillStyle = wheelColors[index % wheelColors.length];
    wheelContext.fill();
    wheelContext.strokeStyle = "#ffffff";
    wheelContext.lineWidth = 2;
    wheelContext.stroke();

    wheelContext.save();
    wheelContext.translate(centerX, centerY);
    wheelContext.rotate(startAngle + sliceAngle / 2);
    wheelContext.fillStyle = "#ffffff";
    wheelContext.font = `600 ${fontSize}px "Noto Sans Khmer", system-ui, sans-serif`;
    wheelContext.textAlign = "right";
    wheelContext.textBaseline = "middle";
    const labelWidth = Math.max(12, 2 * (radius - 24) * Math.sin(sliceAngle / 2) - 4);
    wheelContext.fillText(name, radius - 18, 0, labelWidth);
    wheelContext.restore();
  });

  wheelContext.beginPath();
  wheelContext.arc(centerX, centerY, radius * 0.13, 0, Math.PI * 2);
  wheelContext.fillStyle = surfaceColor;
  wheelContext.fill();
  wheelContext.strokeStyle = lineColor;
  wheelContext.lineWidth = 3;
  wheelContext.stroke();
}

function renderWheel() {
  wheelRemaining.textContent = translate("wheelRemaining", {
    count: String(wheelState.remaining.length),
    max: "30"
  });
  wheelStatus.textContent = translate(wheelNotice.key, wheelNotice.values);
  wheelCanvas.setAttribute("aria-label", translate("wheelCanvasLabel", {
    count: String(wheelState.remaining.length)
  }));
  spinWheelButton.disabled = wheelIsSpinning || wheelState.remaining.length === 0;
  saveWheelNamesButton.disabled = wheelIsSpinning;
  resetWheelButton.disabled = wheelIsSpinning || wheelState.participants.length === 0;
  wheelNamesInput.disabled = wheelIsSpinning;

  wheelWinners.textContent = "";
  if (wheelState.winners.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "winner-empty";
    emptyItem.textContent = translate("wheelNoWinners");
    wheelWinners.append(emptyItem);
  } else {
    wheelState.winners.forEach((name) => {
      const item = document.createElement("li");
      item.textContent = name;
      wheelWinners.append(item);
    });
  }

  if (!wheelIsSpinning) drawLuckyWheel();
}

function initializeWheel() {
  let savedState = null;
  try {
    savedState = localStorage.getItem(wheelStorageKey);
  } catch (error) {
    console.error("Could not read the saved lucky wheel game.", error);
    wheelNotice = { key: "wheelStorageError" };
  }
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      const nameLists = [parsed.participants, parsed.remaining, parsed.winners];
      if (!parsed || nameLists.some((names) => !Array.isArray(names)
        || names.some((name) => typeof name !== "string" || !name.trim())
        || names.some((name) => name !== name.trim()))) {
        throw new Error("Saved lucky wheel data has an invalid shape.");
      }

      const allNames = [...parsed.remaining, ...parsed.winners];
      const participantKeys = parsed.participants.map(normalizeWheelName);
      const playedKeys = allNames.map(normalizeWheelName);
      const participantSet = new Set(participantKeys);
      if (parsed.participants.length > 30
        || parsed.remaining.length + parsed.winners.length > 30
        || participantSet.size !== participantKeys.length
        || new Set(playedKeys).size !== playedKeys.length
        || playedKeys.some((name) => !participantSet.has(name))) {
        throw new Error("Saved lucky wheel data is inconsistent.");
      }

      wheelState = {
        participants: [...parsed.participants],
        remaining: [...parsed.remaining],
        winners: [...parsed.winners]
      };
    } catch (error) {
      console.error("Could not restore the saved lucky wheel game.", error);
      wheelNotice = { key: "wheelStorageError" };
    }
  }

  wheelNamesInput.value = wheelState.remaining.join("\n");
  renderWheel();
}

function saveWheelNames() {
  if (wheelIsSpinning) return;
  const names = wheelNamesInput.value.split(/\r?\n/).map((name) => name.trim()).filter(Boolean);
  if (names.length + wheelState.winners.length > 30) {
    setWheelNotice("wheelTooMany");
    return;
  }

  const nameKeys = names.map(normalizeWheelName);
  if (new Set(nameKeys).size !== nameKeys.length) {
    setWheelNotice("wheelDuplicateNames");
    return;
  }

  const winnerKeys = new Set(wheelState.winners.map(normalizeWheelName));
  const alreadyWon = names.find((name) => winnerKeys.has(normalizeWheelName(name)));
  if (alreadyWon) {
    setWheelNotice("wheelAlreadyWon", { name: alreadyWon });
    return;
  }

  const previousState = {
    participants: [...wheelState.participants],
    remaining: [...wheelState.remaining],
    winners: [...wheelState.winners]
  };
  const previousInput = wheelNamesInput.value;
  wheelState.remaining = names;
  wheelState.participants = [...names, ...wheelState.winners];
  if (!saveWheelState()) {
    wheelState = previousState;
    wheelNamesInput.value = previousInput;
    renderWheel();
    return;
  }
  setWheelNotice("wheelNamesSaved", { count: String(names.length) });
  renderWheel();
}

function resetWheel() {
  if (wheelIsSpinning || wheelState.participants.length === 0) return;
  if (!window.confirm(translate("wheelResetConfirm"))) return;

  const previousState = {
    participants: [...wheelState.participants],
    remaining: [...wheelState.remaining],
    winners: [...wheelState.winners]
  };
  const previousInput = wheelNamesInput.value;
  wheelState.remaining = [...wheelState.participants];
  wheelState.winners = [];
  wheelNamesInput.value = wheelState.remaining.join("\n");
  if (!saveWheelState()) {
    wheelState = previousState;
    wheelNamesInput.value = previousInput;
    renderWheel();
    return;
  }
  setWheelNotice("wheelResetDone");
  renderWheel();
}

function spinWheel() {
  if (wheelIsSpinning || wheelState.remaining.length === 0) return;

  const selectedIndex = Math.floor(Math.random() * wheelState.remaining.length);
  const selectedName = wheelState.remaining[selectedIndex];
  const sliceDegrees = 360 / wheelState.remaining.length;
  const desiredRotation = ((-(selectedIndex + 0.5) * sliceDegrees) % 360 + 360) % 360;
  const currentRotation = ((wheelRotation % 360) + 360) % 360;
  const alignmentRotation = (desiredRotation - currentRotation + 360) % 360;
  const fullTurns = 5 + Math.floor(Math.random() * 3);
  wheelRotation += fullTurns * 360 + alignmentRotation;
  wheelIsSpinning = true;
  setWheelNotice("wheelSpinning");
  renderWheel();

  let finished = false;
  const finishSpin = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(wheelSpinFallback);
    wheelCanvas.removeEventListener("transitionend", handleTransitionEnd);
    wheelIsSpinning = false;
    wheelState.remaining.splice(selectedIndex, 1);
    wheelState.winners.push(selectedName);
    wheelNamesInput.value = wheelState.remaining.join("\n");
    if (saveWheelState()) {
      setWheelNotice("wheelWinner", { name: selectedName });
    }
    renderWheel();
  };
  const handleTransitionEnd = (event) => {
    if (event.target === wheelCanvas && event.propertyName === "transform") finishSpin();
  };

  wheelCanvas.addEventListener("transitionend", handleTransitionEnd);
  wheelSpinFallback = window.setTimeout(finishSpin, 5000);
  requestAnimationFrame(() => {
    wheelCanvas.style.transform = `rotate(${wheelRotation}deg)`;
  });
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.setTimeout(finishSpin, 50);
  }
}

function selectTool(selectedTab) {
  if (selectedTab !== appsTab) {
    document.body.classList.remove("baby-studio-open");
    document.documentElement.classList.remove("baby-studio-open");
  }
  document.body.classList.remove("gift-set-open");
  document.documentElement.classList.remove("gift-set-open");
  setMobileNavigation(selectedTab === calculateTab ? "home" : null);
  homePanel.hidden = true;
  [
    { tab: calculateTab, panel: calculatePanel },
    { tab: appsTab, panel: appsPanel }
  ].forEach(({ tab, panel }) => {
    const selected = tab === selectedTab;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
    panel.hidden = !selected;
    if (selected) animateEntrance(panel);
  });
  updateSidebarSubmenus(true);
}

function showLandingPanel() {
  clearSelectedCalculator();
  showAppChoices();
  [calculateTab, appsTab].forEach((tab) => {
    tab.classList.remove("active");
    tab.setAttribute("aria-selected", "false");
  });
  calculatePanel.hidden = true;
  appsPanel.hidden = true;
  homePanel.hidden = false;
  setMobileNavigation("home");
  updateSidebarSubmenus();
}

function updateSidebarSubmenus(expandActive = false) {
  const isDesktop = window.matchMedia("(min-width: 761px)").matches;
  const calculatorsExpanded = isDesktop && calculateTab.classList.contains("active")
    && (expandActive || calculateTab.getAttribute("aria-expanded") === "true");
  const appsExpanded = isDesktop && appsTab.classList.contains("active")
    && (expandActive || appsTab.getAttribute("aria-expanded") === "true");
  calculatorSubmenu.hidden = !calculatorsExpanded;
  appsSubmenu.hidden = !appsExpanded;
  calculateTab.setAttribute("aria-expanded", String(calculatorsExpanded));
  appsTab.setAttribute("aria-expanded", String(appsExpanded));
}

function toggleSidebarSubmenu(tab, submenu) {
  const expanded = submenu.hidden;
  submenu.hidden = !expanded;
  tab.setAttribute("aria-expanded", String(expanded));
}

function updateSettingsSubmenu() {
  const expanded = window.matchMedia("(min-width: 761px)").matches
    && settingsButton.getAttribute("aria-expanded") === "true";
  settingsSubmenu.hidden = !expanded;
  settingsButton.setAttribute("aria-expanded", String(expanded));
}

function buildHomeClockTicks() {
  const namespace = "http://www.w3.org/2000/svg";
  const ticks = document.createDocumentFragment();
  for (let index = 0; index < 60; index += 1) {
    const isHourMark = index % 5 === 0;
    const isCardinalMark = index % 15 === 0;
    const tick = document.createElementNS(namespace, "line");
    tick.setAttribute("x1", "150");
    tick.setAttribute("x2", "150");
    tick.setAttribute("y1", isCardinalMark ? "17" : isHourMark ? "20" : "24");
    tick.setAttribute("y2", isCardinalMark ? "39" : isHourMark ? "35" : "29");
    tick.setAttribute("stroke", isCardinalMark ? "var(--teal)" : "var(--muted)");
    tick.setAttribute("stroke-width", isCardinalMark ? "4" : isHourMark ? "2.5" : "1.25");
    tick.setAttribute("stroke-linecap", "round");
    tick.setAttribute("opacity", isHourMark ? "1" : "0.5");
    tick.setAttribute("transform", `rotate(${index * 6} 150 150)`);
    ticks.append(tick);
  }
  homeClockTicks.replaceChildren(ticks);
}

function updateHomeClockControls() {
  homeClockFormatValue.textContent = translate(homeClockIs24Hour ? "homeClock24Hour" : "homeClock12Hour");
  homeClockFormatButton.setAttribute("aria-pressed", String(homeClockIs24Hour));
  homeClockSecondsValue.textContent = translate(homeClockShowsSeconds ? "homeClockShowSeconds" : "homeClockHideSeconds");
  homeClockSecondsButton.setAttribute("aria-pressed", String(homeClockShowsSeconds));
}

function updateHomeClock() {
  const now = new Date();
  const timeParts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Phnom_Penh",
      calendar: "gregory",
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).formatToParts(now)
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value])
  );
  const hour = Number(timeParts.hour) % 24;
  const minute = Number(timeParts.minute);
  const second = Number(timeParts.second);
  const displayedHour = homeClockIs24Hour ? hour : hour % 12 || 12;

  homeClockHourHand.style.transform = `rotate(${((hour % 12) + minute / 60) * 30}deg)`;
  homeClockMinuteHand.style.transform = `rotate(${(minute + second / 60) * 6}deg)`;
  homeClockSecondHand.style.transform = `rotate(${second * 6}deg)`;
  homeClockHoursMinutes.textContent = `${String(displayedHour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  homeClockSeconds.textContent = String(second).padStart(2, "0");
  homeClockPeriod.textContent = translate(hour >= 12 ? "homeClockPM" : "homeClockAM");
  homeClockPeriod.hidden = homeClockIs24Hour;
  homeClockSecondHand.style.display = homeClockShowsSeconds ? "" : "none";
  homeClockSeconds.hidden = !homeClockShowsSeconds;

  const dateLocale = { en: "en-US", zh: "zh-CN" }[currentLanguage];
  if (currentLanguage === "km") {
    const monthIndex = Number(timeParts.month) - 1;
    const dayOfWeek = new Date(Date.UTC(
      Number(timeParts.year),
      monthIndex,
      Number(timeParts.day)
    )).getUTCDay();
    const toKhmerDigits = (value) => String(value)
      .replace(/\d/g, (digit) => "០១២៣៤៥៦៧៨៩"[Number(digit)]);
    homeClockWeekday.textContent = homeClockKhmerDays[dayOfWeek];
    homeClockDate.textContent = `ទី${toKhmerDigits(Number(timeParts.day))} ខែ${homeClockKhmerMonths[monthIndex]} ឆ្នាំ${toKhmerDigits(timeParts.year)}`;
  } else {
    homeClockWeekday.textContent = new Intl.DateTimeFormat(dateLocale, {
      timeZone: "Asia/Phnom_Penh",
      calendar: "gregory",
      weekday: "long"
    }).format(now);
    homeClockDate.textContent = new Intl.DateTimeFormat(dateLocale, {
      timeZone: "Asia/Phnom_Penh",
      calendar: "gregory",
      dateStyle: "long"
    }).format(now);
  }
  homeClockDate.dateTime = `${timeParts.year}-${timeParts.month}-${timeParts.day}`;
  updateHomeClockControls();
}

function setHomeClockMode(mode) {
  if (!["both", "analog", "digital"].includes(mode)) {
    throw new Error(`Unknown home clock mode: ${mode}`);
  }
  homeClockMode = mode;
  homeClockAnalog.hidden = mode === "digital";
  homeClockDigital.hidden = mode === "analog";
  homeClockModeButtons.forEach((button) => {
    const selected = button.dataset.homeClockMode === mode;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function initializeHomeClock() {
  buildHomeClockTicks();
  setHomeClockMode(homeClockMode);
  updateHomeClock();
  window.setInterval(updateHomeClock, 1000);
}

function openCalculatorChooser() {
  if (!calculatorDialog.open) calculatorDialog.showModal();
}

function clearSelectedCalculator() {
  selectedCalculatorCard = null;
  calculatePanel.classList.remove("has-selected-calculator");
  calculatorCards.forEach((card) => {
    card.hidden = true;
  });
  calculatorGrid.hidden = true;
  changeCalculatorButton.hidden = true;
  sidebarCalculatorItems.forEach((item) => {
    item.classList.remove("active");
    item.removeAttribute("aria-current");
  });
}

function selectCalculator(cardId) {
  const card = Array.from(calculatorCards).find((candidate) => candidate.id === cardId);
  if (!card) throw new Error(`Unknown calculator: ${cardId}`);

  selectedCalculatorCard = card;
  calculatePanel.classList.add("has-selected-calculator");
  setMobileNavigation("home");
  calculatorCards.forEach((candidate) => {
    candidate.hidden = candidate !== card;
  });
  calculatorGrid.hidden = false;
  changeCalculatorButton.hidden = false;
  animateEntrance(card);
  sidebarCalculatorItems.forEach((item) => {
    const selected = item.dataset.calculatorTarget === card.id;
    item.classList.toggle("active", selected);
    if (selected) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  const heading = card.querySelector("h2");
  heading.setAttribute("tabindex", "-1");
  heading.focus();
}

function animateEntrance(element) {
  element.classList.remove("view-enter");
  void element.offsetWidth;
  element.classList.add("view-enter");
}

function showAppChoices() {
  document.body.classList.remove("baby-studio-open");
  document.documentElement.classList.remove("baby-studio-open");
  document.body.classList.remove("gift-set-open");
  document.documentElement.classList.remove("gift-set-open");
  appsHeading.hidden = false;
  appsDescription.hidden = false;
  appPicker.hidden = false;
  animateEntrance(appPicker);
  stockSupervisorView.hidden = true;
  expGuideView.hidden = true;
  inventoryReportsView.hidden = true;
  giftSetSlowMoveView.hidden = true;
  inventoryCatalogView.hidden = true;
  babyArtworkStudioView.hidden = true;
  stockAlertsView.hidden = true;
  luckySpinGameView.hidden = true;
  klaKloukGameView.hidden = true;
  unloadTypingGameFrame();
  typingGameView.hidden = true;
  showStockFeatureChoices();
  openStockAppButton.setAttribute("aria-expanded", "false");
  openExpGuideAppButton.setAttribute("aria-expanded", "false");
  openInventoryCatalogAppButton.setAttribute("aria-expanded", "false");
  openGiftSetSlowMoveAppButton.setAttribute("aria-expanded", "false");
  openBabyArtworkStudioButton.setAttribute("aria-expanded", "false");
  inventoryReportsButton.setAttribute("aria-expanded", "false");
  setMobileNavigation(null);
  inventorySubmenu.hidden = true;
  [luckySpinGameMenuItem, klaKloukGameMenuItem, typingGameMenuItem].forEach((item) => {
    item.classList.remove("active");
    item.removeAttribute("aria-current");
  });
  sidebarAppItems.forEach((item) => {
    item.classList.remove("active");
    item.removeAttribute("aria-current");
  });
  sidebarInventoryItems.forEach((item) => {
    item.classList.remove("active");
    item.removeAttribute("aria-current");
  });
}

function showAppView(view, selectedButton) {
  const isBabyArtworkStudio = view === babyArtworkStudioView;
  const isGiftSetSlowMove = view === giftSetSlowMoveView;
  if (view !== typingGameView) unloadTypingGameFrame();
  document.body.classList.toggle("baby-studio-open", isBabyArtworkStudio);
  document.documentElement.classList.toggle("baby-studio-open", isBabyArtworkStudio);
  document.body.classList.toggle("gift-set-open", isGiftSetSlowMove);
  document.documentElement.classList.toggle("gift-set-open", isGiftSetSlowMove);
  appsHeading.hidden = true;
  appsDescription.hidden = true;
  appPicker.hidden = true;
  stockSupervisorView.hidden = view !== stockSupervisorView;
  expGuideView.hidden = view !== expGuideView;
  inventoryReportsView.hidden = view !== inventoryReportsView;
  giftSetSlowMoveView.hidden = view !== giftSetSlowMoveView;
  inventoryCatalogView.hidden = view !== inventoryCatalogView;
  babyArtworkStudioView.hidden = view !== babyArtworkStudioView;
  stockAlertsView.hidden = view !== stockAlertsView;
  klaKloukGameView.hidden = view !== klaKloukGameView;
  typingGameView.hidden = view !== typingGameView;
  luckySpinGameView.hidden = view !== luckySpinGameView;
  setMobileNavigation(
    view === inventoryCatalogView
      ? "inventory"
      : view === inventoryReportsView || view === stockAlertsView
        ? "reports"
        : null
  );
  if (view === typingGameView) view.classList.remove("view-enter");
  else animateEntrance(view);
  openStockAppButton.setAttribute("aria-expanded", String(selectedButton === openStockAppButton));
  openExpGuideAppButton.setAttribute("aria-expanded", String(selectedButton === openExpGuideAppButton));
  openInventoryCatalogAppButton.setAttribute("aria-expanded", String(selectedButton === openInventoryCatalogAppButton));
  openGiftSetSlowMoveAppButton.setAttribute("aria-expanded", String(selectedButton === openGiftSetSlowMoveAppButton));
  openBabyArtworkStudioButton.setAttribute("aria-expanded", String(selectedButton === openBabyArtworkStudioButton));
  sidebarAppItems.forEach((item) => {
    const selected = item.dataset.appTarget === selectedButton.id;
    item.classList.toggle("active", selected);
    if (selected) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  sidebarInventoryItems.forEach((item) => {
    const selected = item === selectedButton
      || (item.dataset.inventoryTarget === "catalog" && selectedButton === openInventoryCatalogAppButton);
    item.classList.toggle("active", selected);
    if (selected) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  const gameSelected = selectedButton === klaKloukGameMenuItem;
  klaKloukGameMenuItem.classList.toggle("active", gameSelected);
  if (gameSelected) klaKloukGameMenuItem.setAttribute("aria-current", "page");
  else klaKloukGameMenuItem.removeAttribute("aria-current");
  const typingGameSelected = selectedButton === typingGameMenuItem;
  typingGameMenuItem.classList.toggle("active", typingGameSelected);
  if (typingGameSelected) typingGameMenuItem.setAttribute("aria-current", "page");
  else typingGameMenuItem.removeAttribute("aria-current");
  const luckySpinGameSelected = selectedButton === luckySpinGameMenuItem;
  luckySpinGameMenuItem.classList.toggle("active", luckySpinGameSelected);
  if (luckySpinGameSelected) luckySpinGameMenuItem.setAttribute("aria-current", "page");
  else luckySpinGameMenuItem.removeAttribute("aria-current");
}

function isValidExpGuideDocument(data) {
  const allowedTypes = new Set(["lead", "paragraph", "heading", "list", "summary"]);
  return Array.isArray(data)
    && data.length > 0
    && data.length <= 100
    && data.every((block) => {
      if (!block || typeof block !== "object"
        || !allowedTypes.has(block.type)
        || typeof block.text !== "string"
        || block.text.trim().length === 0
        || block.text.length > 5000) return false;
      if (block.type === "list" || block.type === "summary") {
        return block.text.split(/\r?\n/).filter((line) => line.trim()).length <= 100;
      }
      return true;
    });
}

function ensureExpGuideSummaryBlock(data) {
  if (!Array.isArray(data)) return data;
  if (data.some((block) => block && block.type === "summary")) return data;
  const summary = defaultExpGuideBlocks.find((block) => block.type === "summary");
  if (!summary) return data;
  const blocks = data.map((block) => ({ ...block }));
  const contactIndex = blocks.findIndex((block) =>
    block.type === "lead" && /ទាក់ទង|Contact|联系/.test(block.text)
  );
  blocks.splice(contactIndex >= 0 ? contactIndex : blocks.length, 0, { ...summary });
  return blocks;
}

function renderSummaryConditionList(lines, container) {
  if (!lines.length) {
    container.textContent = "—";
    return;
  }

  const topList = document.createElement("ul");
  topList.className = "exp-summary-exceptions";
  let currentTopItem = null;
  let currentNestedList = null;

  lines.forEach((rawLine) => {
    const indent = rawLine.match(/^ */)?.[0].length || 0;
    const text = rawLine.replace(/^(\s*[-*]\s*)/, "").trim();
    if (!text) return;

    if (indent === 0) {
      const item = document.createElement("li");
      item.textContent = text;
      topList.append(item);
      currentTopItem = item;
      currentNestedList = null;
    } else if (currentTopItem) {
      if (!currentNestedList) {
        currentNestedList = document.createElement("ul");
        currentTopItem.append(currentNestedList);
      }
      const item = document.createElement("li");
      item.textContent = text;
      currentNestedList.append(item);
    }
  });

  container.append(topList);
}

function renderExpGuideContent() {
  expGuideContent.replaceChildren();
  expGuideBlocks.forEach((block) => {
    if (block.type === "summary") {
      const section = document.createElement("section");
      section.className = "exp-summary-section";
      const heading = document.createElement("h4");
      heading.textContent = translate("expSummaryHeading");
      section.append(heading);
      const shortcut = document.createElement("button");
      shortcut.type = "button";
      shortcut.className = "exp-guide-shortcut";
      shortcut.textContent = translate("stockSupervisorTitle");
      shortcut.addEventListener("click", () => {
        companyConditionSearch.value = "";
        filterCompanyConditions();
        showAppView(stockSupervisorView, openStockAppButton);
        showStockFeature(incomingExpView, openIncomingExpButton);
      });
      section.append(shortcut);
      const wrap = document.createElement("div");
      wrap.className = "company-conditions-table-wrap exp-summary-table-wrap";
      const table = document.createElement("table");
      table.className = "company-conditions-table exp-summary-table";
      const thead = document.createElement("thead");
      const headerRow = document.createElement("tr");
      [translate("expSummaryCategory"), translate("expSummaryExpiry"), translate("expSummaryCondition")].forEach((label) => {
        const th = document.createElement("th");
        th.scope = "col";
        th.textContent = label;
        headerRow.append(th);
      });
      thead.append(headerRow);
      table.append(thead);
      const tbody = document.createElement("tbody");
      const summaryRows = block.text.includes("\n\n")
        ? block.text.split(/\n\s*\n/).map((row) => row.trim()).filter(Boolean)
        : block.text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line.includes("|"));
      summaryRows.forEach((summaryRow) => {
        const lines = summaryRow.split(/\r?\n/).filter((line) => line.trim());
        if (!lines.length) return;
        let category = "";
        let expiry = "";
        let conditionLines = lines;
        if (lines[0].includes("|")) {
          const firstParts = lines.shift().split("|");
          category = firstParts[0].trim();
          expiry = firstParts[1].trim();
          if (firstParts.length > 2) {
            conditionLines = [firstParts.slice(2).join("|").trim()];
          } else {
            conditionLines = lines;
          }
        } else {
          const legacyParts = lines[0].split("|");
          if (legacyParts.length >= 2) {
            category = legacyParts[0].trim();
            expiry = legacyParts[1].trim();
            conditionLines = legacyParts.length > 2 ? [legacyParts.slice(2).join("|").trim()] : [];
          }
        }
        const row = document.createElement("tr");
        const categoryCell = document.createElement("th");
        categoryCell.scope = "row";
        categoryCell.textContent = category;
        const expiryCell = document.createElement("td");
        expiryCell.textContent = expiry;
        const conditionCell = document.createElement("td");
        if (conditionLines.length === 1 && conditionLines[0] === "—") {
          conditionCell.textContent = "—";
        } else {
          renderSummaryConditionList(conditionLines, conditionCell);
        }
        row.append(categoryCell, expiryCell, conditionCell);
        tbody.append(row);
      });
      table.append(tbody);
      wrap.append(table);
      section.append(wrap);
      expGuideContent.append(section);
      return;
    }
    if (block.type === "list") {
      const list = document.createElement("ol");
      list.className = "exp-guide-months";
      block.text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).forEach((line) => {
        const item = document.createElement("li");
        item.textContent = line;
        list.append(item);
      });
      expGuideContent.append(list);
      return;
    }

    const element = document.createElement(block.type === "heading" ? "h4" : "p");
    if (block.type === "lead") {
      const emphasis = document.createElement("strong");
      emphasis.textContent = block.text;
      element.append(emphasis);
    } else {
      element.textContent = block.text;
    }
    expGuideContent.append(element);
  });
}

function renderExpGuideEditor() {
  const typeLabels = {
    lead: "expGuideBlockLead",
    paragraph: "expGuideBlockParagraph",
    heading: "expGuideBlockHeading",
    list: "expGuideBlockList",
    summary: "expGuideBlockSummary"
  };
  expGuideEditorBlocks.replaceChildren();
  expGuideEditorDraft.forEach((block, index) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "exp-guide-editor-block";

    const legend = document.createElement("legend");
    legend.textContent = `${translate("expGuideBlockType")} ${index + 1}`;
    fieldset.append(legend);

    const typeLabel = document.createElement("label");
    typeLabel.className = "field";
    const typeLabelText = document.createElement("span");
    typeLabelText.textContent = translate("expGuideBlockType");
    const typeSelect = document.createElement("select");
    typeSelect.dataset.expGuideType = "";
    Object.entries(typeLabels).forEach(([type, labelKey]) => {
      const option = document.createElement("option");
      option.value = type;
      option.textContent = translate(labelKey);
      typeSelect.append(option);
    });
    typeSelect.value = block.type;
    typeSelect.addEventListener("change", () => {
      const selectedType = typeSelect.value;
      textarea.rows = selectedType === "list" || selectedType === "summary" ? 8 : 3;
      textLabelText.textContent = selectedType === "summary"
        ? translate("expSummaryEditorFormat")
        : translate("expGuideBlockText");
    });
    typeLabel.append(typeLabelText, typeSelect);
    fieldset.append(typeLabel);

    const textLabel = document.createElement("label");
    textLabel.className = "field";
    const textLabelText = document.createElement("span");
    textLabelText.textContent = block.type === "summary"
      ? `${translate("expSummaryEditorFormat")}`
      : translate("expGuideBlockText");
    const textarea = document.createElement("textarea");
    textarea.dataset.expGuideText = "";
    textarea.maxLength = 5000;
    textarea.required = true;
    textarea.rows = block.type === "list" || block.type === "summary" ? 8 : 3;
    textarea.value = block.text;
    textLabel.append(textLabelText, textarea);
    fieldset.append(textLabel);

    const removeButton = document.createElement("button");
    removeButton.className = "secondary-button exp-guide-remove-block";
    removeButton.type = "button";
    removeButton.textContent = translate("expGuideRemoveBlock");
    removeButton.setAttribute("aria-label", `${translate("expGuideRemoveBlock")} ${index + 1}`);
    removeButton.addEventListener("click", () => {
      expGuideEditorDraft = readExpGuideEditorDraft();
      expGuideEditorDraft.splice(index, 1);
      renderExpGuideEditor();
    });
    fieldset.append(removeButton);
    expGuideEditorBlocks.append(fieldset);
  });
}

function readExpGuideEditorDraft() {
  return Array.from(expGuideEditorBlocks.children).map((fieldset) => ({
    type: fieldset.querySelector("[data-exp-guide-type]").value,
    text: fieldset.querySelector("[data-exp-guide-text]").value
  }));
}

function openExpGuideEditor() {
  if (currentUserRole !== "admin" || !adminSession) {
    expGuideStatus.textContent = translate("expGuideSaveError");
    return;
  }
  expGuideEditorDraft = expGuideBlocks.map((block) => ({ ...block }));
  expGuideEditorStatus.textContent = "";
  renderExpGuideEditor();
  expGuideEditorDialog.showModal();
}

async function loadExpGuideDocument() {
  if (expGuideDocumentLoaded) return;
  if (expGuideLoadPromise) return expGuideLoadPromise;
  expGuideStatus.textContent = "";
  expGuideLoadPromise = (async () => {
    try {
      const settings = getInventorySupabaseSettings();
      if (!settings) throw new Error("Supabase is not configured");
      const url = new URL(`${settings.projectUrl}/rest/v1/exp_guide_document`);
      url.searchParams.set("id", "eq.1");
      url.searchParams.set("select", "data");
      const response = await fetch(url, {
        headers: { apikey: settings.publishableKey }
      });
      if (!response.ok) {
        throw new Error(`Could not load EXP guide: ${response.status} ${await response.text()}`);
      }
      const rows = await response.json();
      if (!Array.isArray(rows) || rows.length > 1) {
        throw new Error("Supabase returned an invalid EXP guide document");
      }
      if (rows.length === 1) {
        if (!isValidExpGuideDocument(rows[0].data)) {
          throw new Error("Supabase EXP guide document has an invalid shape");
        }
        expGuideBlocks = ensureExpGuideSummaryBlock(rows[0].data);
        renderExpGuideContent();
      }
      expGuideDocumentLoaded = true;
    } catch (error) {
      console.error("Could not load the shared EXP guide.", error);
      expGuideStatus.textContent = translate("expGuideLoadError");
    } finally {
      expGuideLoadPromise = null;
    }
  })();
  return expGuideLoadPromise;
}

async function persistExpGuideDocument(data) {
  if (currentUserRole !== "admin" || !adminSession || !adminSession.user) {
    throw new Error("Only an authenticated administrator can save the EXP guide");
  }
  const settings = getInventorySupabaseSettings();
  if (!settings) throw new Error("Supabase is not configured");
  const accessToken = await getAdminAccessToken();
  const url = new URL(`${settings.projectUrl}/rest/v1/exp_guide_document`);
  url.searchParams.set("on_conflict", "id");
  const response = await fetch(url, {
    method: "POST",
    headers: {
      apikey: settings.publishableKey,
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal"
    },
    body: JSON.stringify({
      id: 1,
      data,
      updated_at: new Date().toISOString(),
      updated_by: adminSession.user.id
    })
  });
  if (!response.ok) {
    throw new Error(`Could not save EXP guide: ${response.status} ${await response.text()}`);
  }
}

function openInventoryReports(selectedButton) {
  selectTool(appsTab);
  showAppView(inventoryReportsView, selectedButton);
  inventoryReportsView.querySelector("h3").focus();
  inventoryBarcode.focus();
  loadInventoryReports();
}

function openGiftSetSlowMove(selectedButton) {
  selectTool(appsTab);
  showAppView(giftSetSlowMoveView, selectedButton);
  giftSetSlowMoveView.querySelector("iframe").focus();
}

function openInventoryCatalog(selectedButton) {
  selectTool(appsTab);
  showAppView(inventoryCatalogView, selectedButton);
  loadInventoryCatalogView();
  inventoryCatalogSearch.focus();
}

function openStockAlerts(selectedButton) {
  selectTool(appsTab);
  showAppView(stockAlertsView, selectedButton);
  void loadStockWithdrawals();
  stockAlertsView.querySelector("h3").focus();
}

function showStockFeatureChoices() {
  stockSupervisorOverview.hidden = false;
  stockFeaturePicker.hidden = false;
  incomingExpView.hidden = true;
  animateEntrance(stockSupervisorOverview);
  openIncomingExpButton.setAttribute("aria-expanded", "false");
}

function showStockFeature(view, selectedButton) {
  stockSupervisorOverview.hidden = true;
  stockFeaturePicker.hidden = true;
  incomingExpView.hidden = view !== incomingExpView;
  animateEntrance(view);
  openIncomingExpButton.setAttribute("aria-expanded", String(selectedButton === openIncomingExpButton));
  view.querySelector("h3").focus();
}

function getInventorySupabaseSettings() {
  const projectUrl = String(inventorySupabaseConfig.projectUrl || "").trim().replace(/\/+$/, "");
  const publishableKey = String(
    inventorySupabaseConfig.publishableKey || inventorySupabaseConfig.anonKey || ""
  ).trim();
  if (!projectUrl || !publishableKey || !projectUrl.startsWith("https://")) return null;
  return { projectUrl, publishableKey };
}

function setStockInventoryStatus(key) {
  stockInventoryStatusKey = key;
  stockAlertsStatus.textContent = key ? translate(key) : "";
}

function setStockWithdrawalsStatus(key) {
  stockWithdrawalsStatusKey = key;
  stockWithdrawalStatus.textContent = key ? translate(key) : "";
}

function normalizeStockWithdrawal(row) {
  const reasonKeys = {
    damaged: "stockWithdrawalDamaged",
    expired: "stockWithdrawalExpired",
    promotion: "stockWithdrawalPromotion",
    other: "stockWithdrawalOther"
  };
  const id = typeof row.id === "string" ? row.id : "";
  const withdrawalType = typeof row.withdrawal_type === "string" ? row.withdrawal_type : "";
  const barcode = typeof row.barcode === "string" ? row.barcode.trim() : "";
  const description = typeof row.description === "string" ? row.description.trim() : "";
  const note = typeof row.note === "string" ? row.note.trim() : "";
  const reviewStatus = typeof row.review_status === "string" ? row.review_status : "";
  const quantity = Number(row.quantity);
  const createdAt = typeof row.created_at === "string" ? row.created_at : "";
  if (
    !id || !reasonKeys[withdrawalType]
    || !["pending", "verified"].includes(reviewStatus)
    || !barcode || barcode.length > 50
    || !description || description.length > 250
    || note.length > 500
    || !Number.isFinite(quantity) || quantity <= 0
    || !createdAt || Number.isNaN(Date.parse(createdAt))
  ) {
    throw new Error("Supabase returned an invalid stock withdrawal record");
  }
  return { id, withdrawalType, barcode, description, quantity, note, reviewStatus, createdAt };
}

function renderStockWithdrawals() {
  stockWithdrawalList.replaceChildren();
  const query = stockWithdrawalSearch.value.trim().toLocaleLowerCase();
  const selectedType = stockWithdrawalTypeFilter.value;
  const matchingRecords = stockWithdrawals.filter((record) => {
    if (selectedType && record.withdrawalType !== selectedType) return false;
    return !query || `${record.barcode} ${record.description} ${record.note}`
      .toLocaleLowerCase().includes(query);
  });
  stockWithdrawalSummary.textContent = translate("stockWithdrawalsSummary", {
    count: formatStockQuantity(matchingRecords.length)
  });
  if (!matchingRecords.length) {
    const empty = document.createElement("p");
    empty.className = "stock-alert-empty";
    empty.setAttribute("role", "listitem");
    empty.textContent = stockWithdrawals.length
      ? translate("stockWithdrawalsNoMatches")
      : translate("stockWithdrawalsNoRecords");
    stockWithdrawalList.append(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  matchingRecords.forEach((record) => {
    const item = document.createElement("article");
    item.className = "stock-alert-item stock-withdrawal-item";
    item.setAttribute("role", "listitem");
    const badge = document.createElement("span");
    badge.className = "stock-alert-badge";
    badge.textContent = translate(`stockWithdrawal${record.withdrawalType[0].toUpperCase()}${record.withdrawalType.slice(1)}`);
    const details = document.createElement("div");
    details.className = "stock-withdrawal-details";
    const name = document.createElement("strong");
    name.textContent = record.description;
    const metadata = document.createElement("p");
    metadata.textContent = translate("stockWithdrawalRecordMeta", {
      barcode: record.barcode,
      quantity: formatStockQuantity(record.quantity),
      date: new Intl.DateTimeFormat(getStockLocale(), {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
      }).format(new Date(record.createdAt))
    });
    details.append(name, metadata);
    if (record.note) {
      const note = document.createElement("p");
      note.textContent = record.note;
      details.append(note);
    }
    const reviewBadge = document.createElement("span");
    reviewBadge.className = `stock-withdrawal-review-badge is-${record.reviewStatus}`;
    reviewBadge.textContent = translate(
      record.reviewStatus === "verified" ? "stockWithdrawalReviewed" : "stockWithdrawalPending"
    );
    details.append(reviewBadge);
    item.append(badge, details);
    if (currentUserRole === "admin") {
      const actions = document.createElement("div");
      actions.className = "stock-withdrawal-actions";
      const reviewControl = document.createElement("label");
      reviewControl.className = "stock-withdrawal-review-control";
      const reviewLabel = document.createElement("span");
      reviewLabel.textContent = translate("stockWithdrawalReviewLabel");
      const reviewSelect = document.createElement("select");
      reviewSelect.dataset.stockWithdrawalReview = "true";
      reviewSelect.dataset.stockWithdrawalId = record.id;
      reviewSelect.setAttribute(
        "aria-label",
        `${translate("stockWithdrawalReviewLabel")}: ${record.description}`
      );
      [
        ["pending", "stockWithdrawalPending"],
        ["verified", "stockWithdrawalReviewed"]
      ].forEach(([value, labelKey]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = translate(labelKey);
        reviewSelect.append(option);
      });
      reviewSelect.value = record.reviewStatus;
      reviewControl.append(reviewLabel, reviewSelect);
      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.className = "secondary-button";
      editButton.dataset.stockWithdrawalAction = "edit";
      editButton.dataset.stockWithdrawalId = record.id;
      editButton.textContent = translate("stockWithdrawalEdit");
      editButton.setAttribute("aria-label", `${translate("stockWithdrawalEdit")}: ${record.description}`);
      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "secondary-button stock-delete-button";
      deleteButton.dataset.stockWithdrawalAction = "delete";
      deleteButton.dataset.stockWithdrawalId = record.id;
      deleteButton.textContent = translate("stockWithdrawalDelete");
      deleteButton.setAttribute("aria-label", `${translate("stockWithdrawalDelete")}: ${record.description}`);
      actions.append(reviewControl, editButton, deleteButton);
      item.append(actions);
    }
    fragment.append(item);
  });
  stockWithdrawalList.replaceChildren(fragment);
}

function resetStockWithdrawalForm() {
  stockWithdrawalForm.reset();
  stockWithdrawalBeingEdited = null;
  saveStockWithdrawalButton.textContent = translate("stockWithdrawalSave");
  cancelStockWithdrawalEditButton.hidden = true;
  setStockWithdrawalsStatus("");
}

function editStockWithdrawal(id) {
  if (currentUserRole !== "admin") return;
  const record = stockWithdrawals.find((item) => item.id === id);
  if (!record) return;
  stockWithdrawalBeingEdited = record.id;
  stockWithdrawalType.value = record.withdrawalType;
  stockWithdrawalBarcode.value = record.barcode;
  stockWithdrawalDescription.value = record.description;
  stockWithdrawalQuantity.value = String(record.quantity);
  stockWithdrawalNote.value = record.note;
  saveStockWithdrawalButton.textContent = translate("stockWithdrawalUpdate");
  cancelStockWithdrawalEditButton.hidden = false;
  setStockWithdrawalsStatus("");
  stockWithdrawalType.focus();
}

async function loadStockWithdrawals() {
  const settings = getInventorySupabaseSettings();
  if (!settings) {
    setStockWithdrawalsStatus("stockWithdrawalsConfigMissing");
    return false;
  }
  setStockWithdrawalsStatus("stockWithdrawalsLoading");
  try {
    const url = new URL(`${settings.projectUrl}/rest/v1/${stockWithdrawalsStorageKey}`);
    url.searchParams.set("select", "id,withdrawal_type,barcode,description,quantity,note,review_status,created_at");
    url.searchParams.set("order", "created_at.desc");
    const loadedRecords = [];
    for (let offset = 0; ; offset += 1000) {
      const response = await fetch(url, {
        cache: "no-store",
        headers: {
          apikey: settings.publishableKey,
          "Range-Unit": "items",
          Range: `${offset}-${offset + 999}`
        }
      });
      if (!response.ok) {
        throw new Error(`Supabase stock withdrawal request failed: ${response.status} ${await response.text()}`);
      }
      const page = await response.json();
      if (!Array.isArray(page)) throw new Error("Supabase returned an invalid stock withdrawal list");
      loadedRecords.push(...page.map(normalizeStockWithdrawal));
      if (page.length < 1000) break;
    }
    stockWithdrawals = loadedRecords;
    setStockWithdrawalsStatus("");
    renderStockWithdrawals();
    return true;
  } catch (error) {
    console.error("Could not load stock withdrawal records.", error);
    setStockWithdrawalsStatus(
      error instanceof Error && error.message.includes("PGRST205")
        ? "stockWithdrawalsMigrationRequired"
        : "stockWithdrawalsLoadError"
    );
    return false;
  }
}

async function saveStockWithdrawal(event) {
  event.preventDefault();
  if (!stockWithdrawalForm.reportValidity() || stockWithdrawalSaveInProgress) return;
  const isAdmin = currentUserRole === "admin";
  if ((isAdmin && (!adminSession || !adminSession.user)) || (stockWithdrawalBeingEdited && !isAdmin)) {
    setStockWithdrawalsStatus("stockWithdrawalSaveError");
    return;
  }

  const withdrawalType = stockWithdrawalType.value;
  const barcode = stockWithdrawalBarcode.value.trim();
  const description = stockWithdrawalDescription.value.trim();
  const quantity = Number(stockWithdrawalQuantity.value);
  const note = stockWithdrawalNote.value.trim();
  if (
    !["damaged", "expired", "promotion", "other"].includes(withdrawalType)
    || !barcode || barcode.length > 50
    || !description || description.length > 250
    || !Number.isFinite(quantity) || quantity <= 0
    || note.length > 500
  ) {
    setStockWithdrawalsStatus("stockWithdrawalInvalid");
    return;
  }

  const settings = getInventorySupabaseSettings();
  if (!settings) {
    setStockWithdrawalsStatus("stockWithdrawalsConfigMissing");
    return;
  }
  const editingId = stockWithdrawalBeingEdited;
  stockWithdrawalSaveInProgress = true;
  saveStockWithdrawalButton.disabled = true;
  setStockWithdrawalsStatus(editingId ? "stockWithdrawalUpdating" : "stockWithdrawalLoading");
  try {
    const accessToken = isAdmin ? await getAdminAccessToken() : null;
    const url = new URL(`${settings.projectUrl}/rest/v1/${stockWithdrawalsStorageKey}`);
    const payload = {
      withdrawal_type: withdrawalType,
      barcode,
      description,
      quantity,
      note: note || null
    };
    if (editingId) {
      url.searchParams.set("id", `eq.${editingId}`);
    }
    const headers = {
      apikey: settings.publishableKey,
      "Content-Type": "application/json",
      Prefer: "return=representation"
    };
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
    const response = await fetch(url, {
      method: editingId ? "PATCH" : "POST",
      headers,
      body: JSON.stringify(editingId
        ? { ...payload, updated_at: new Date().toISOString(), updated_by: adminSession.user.id }
        : isAdmin ? { ...payload, created_by: adminSession.user.id } : payload)
    });
    if (!response.ok) {
      throw new Error(`Supabase stock withdrawal save failed: ${response.status} ${await response.text()}`);
    }
    const savedRows = await response.json();
    if (!Array.isArray(savedRows) || savedRows.length !== 1) {
      throw new Error("Supabase did not return the saved stock withdrawal record");
    }
    const savedRecord = normalizeStockWithdrawal(savedRows[0]);
    if (editingId) {
      stockWithdrawals = stockWithdrawals.map((record) =>
        record.id === savedRecord.id ? savedRecord : record
      );
    } else {
      stockWithdrawals.unshift(savedRecord);
    }
    resetStockWithdrawalForm();
    renderStockWithdrawals();
    setStockWithdrawalsStatus(editingId ? "stockWithdrawalUpdated" : "stockWithdrawalSaved");
  } catch (error) {
    console.error("Could not save stock withdrawal record.", error);
    const missingTable = error instanceof Error && /PGRST205|Could not find the table/i.test(error.message);
    setStockWithdrawalsStatus(missingTable
      ? "stockWithdrawalsMigrationRequired"
      : editingId ? "stockWithdrawalUpdateError" : "stockWithdrawalSaveError");
  } finally {
    stockWithdrawalSaveInProgress = false;
    saveStockWithdrawalButton.disabled = false;
  }
}

async function updateStockWithdrawalReviewStatus(id, reviewStatus, select) {
  if (
    currentUserRole !== "admin" || !adminSession || !adminSession.user
    || stockWithdrawalSaveInProgress
    || !["pending", "verified"].includes(reviewStatus)
  ) return;
  const record = stockWithdrawals.find((item) => item.id === id);
  if (!record || record.reviewStatus === reviewStatus) return;
  const settings = getInventorySupabaseSettings();
  if (!settings) {
    renderStockWithdrawals();
    setStockWithdrawalsStatus("stockWithdrawalsConfigMissing");
    return;
  }

  stockWithdrawalSaveInProgress = true;
  saveStockWithdrawalButton.disabled = true;
  if (select) select.disabled = true;
  setStockWithdrawalsStatus("stockWithdrawalReviewSaving");
  try {
    const accessToken = await getAdminAccessToken();
    const url = new URL(`${settings.projectUrl}/rest/v1/${stockWithdrawalsStorageKey}`);
    url.searchParams.set("id", `eq.${record.id}`);
    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        apikey: settings.publishableKey,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        Prefer: "return=representation"
      },
      body: JSON.stringify({
        review_status: reviewStatus,
        updated_at: new Date().toISOString(),
        updated_by: adminSession.user.id
      })
    });
    if (!response.ok) {
      throw new Error(`Supabase stock withdrawal review update failed: ${response.status} ${await response.text()}`);
    }
    const updatedRows = await response.json();
    if (!Array.isArray(updatedRows) || updatedRows.length !== 1) {
      throw new Error("Supabase did not return the updated stock withdrawal record");
    }
    const updatedRecord = normalizeStockWithdrawal(updatedRows[0]);
    stockWithdrawals = stockWithdrawals.map((item) =>
      item.id === updatedRecord.id ? updatedRecord : item
    );
    renderStockWithdrawals();
    setStockWithdrawalsStatus("stockWithdrawalReviewSaved");
  } catch (error) {
    console.error("Could not update stock withdrawal review status.", error);
    renderStockWithdrawals();
    setStockWithdrawalsStatus("stockWithdrawalReviewSaveError");
  } finally {
    stockWithdrawalSaveInProgress = false;
    saveStockWithdrawalButton.disabled = false;
  }
}

async function deleteStockWithdrawal(id) {
  if (currentUserRole !== "admin" || stockWithdrawalSaveInProgress) return;
  const record = stockWithdrawals.find((item) => item.id === id);
  if (!record) return;
  if (!window.confirm(translate("stockWithdrawalDeleteConfirm", {
    name: record.description,
    barcode: record.barcode
  }))) return;
  const settings = getInventorySupabaseSettings();
  if (!settings) {
    setStockWithdrawalsStatus("stockWithdrawalsConfigMissing");
    return;
  }

  stockWithdrawalSaveInProgress = true;
  saveStockWithdrawalButton.disabled = true;
  setStockWithdrawalsStatus("stockWithdrawalDeleting");
  try {
    const accessToken = await getAdminAccessToken();
    const url = new URL(`${settings.projectUrl}/rest/v1/${stockWithdrawalsStorageKey}`);
    url.searchParams.set("id", `eq.${record.id}`);
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        apikey: settings.publishableKey,
        Authorization: `Bearer ${accessToken}`,
        Prefer: "return=representation"
      }
    });
    if (!response.ok) {
      throw new Error(`Supabase stock withdrawal delete failed: ${response.status} ${await response.text()}`);
    }
    const deletedRows = await response.json();
    if (!Array.isArray(deletedRows) || deletedRows.length !== 1) {
      throw new Error("Supabase did not return the deleted stock withdrawal record");
    }
    stockWithdrawals = stockWithdrawals.filter((item) => item.id !== record.id);
    if (stockWithdrawalBeingEdited === record.id) resetStockWithdrawalForm();
    renderStockWithdrawals();
    setStockWithdrawalsStatus("stockWithdrawalDeleted");
  } catch (error) {
    console.error("Could not delete stock withdrawal record.", error);
    setStockWithdrawalsStatus("stockWithdrawalDeleteError");
  } finally {
    stockWithdrawalSaveInProgress = false;
    saveStockWithdrawalButton.disabled = false;
  }
}

function setStockAdminStatus(key) {
  stockAdminStatusKey = key;
  stockAdminStatus.textContent = key ? translate(key) : "";
  stockAdminStatus.setAttribute("aria-busy", String(key === "stockAdminLoading"));
}

function setStockExpiryNoticeStatus(key) {
  stockExpiryNoticeStatusKey = key;
  stockExpiryNoticeStatus.textContent = key ? translate(key) : "";
}

function isValidStockExpiryDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsedDate = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === value;
}

function normalizeStockInventoryDocument(data) {
  if (!data || typeof data !== "object" || Array.isArray(data) || !Array.isArray(data.items)) {
    throw new Error("Supabase stock inventory data has an invalid shape");
  }

  const ids = new Set();
  const barcodes = new Set();
  const items = data.items.map((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new Error("Supabase stock inventory contains an invalid product");
    }
    const barcode = typeof item.barcode === "string" ? item.barcode.trim() : "";
    const description = typeof item.description === "string" ? item.description.trim() : "";
    const category = typeof item.category === "string" ? item.category.trim() : "";
    const brand = typeof item.brand === "string" ? item.brand.trim() : "";
    const normalizedBarcode = barcode.toLocaleLowerCase();
    const minimumQuantity = Number(item.minimumQuantity);
    if (
      typeof item.id !== "string" || !item.id || ids.has(item.id)
      || !barcode || barcode.length > 50
      || !description || description.length > 250
      || category.length > 120 || brand.length > 120
      || !Number.isFinite(minimumQuantity) || minimumQuantity < 0
      || !Array.isArray(item.batches) || !item.batches.length
      || barcodes.has(normalizedBarcode)
    ) {
      throw new Error("Supabase stock inventory contains an invalid or duplicate product");
    }
    ids.add(item.id);
    barcodes.add(normalizedBarcode);

    const batches = item.batches.map((batch) => {
      const quantity = Number(batch && batch.quantity);
      if (
        !batch || typeof batch !== "object" || Array.isArray(batch)
        || typeof batch.id !== "string" || !batch.id || ids.has(batch.id)
        || !Number.isFinite(quantity) || quantity < 0
        || !isValidStockExpiryDate(batch.expiryDate)
      ) {
        throw new Error("Supabase stock inventory contains an invalid batch");
      }
      ids.add(batch.id);
      return { id: batch.id, quantity, expiryDate: batch.expiryDate };
    });

    return {
      id: item.id,
      barcode,
      description,
      category,
      brand,
      minimumQuantity,
      batches
    };
  });
  return { items };
}

function createStockRecordId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return `stock-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getStockDaysUntilExpiry(expiryDate) {
  const expiryDay = Date.parse(`${expiryDate}T00:00:00.000Z`) / 86400000;
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((expiryDay - today) / 86400000);
}

function getStockLocale() {
  if (currentLanguage === "km") return "km-KH";
  if (currentLanguage === "zh") return "zh-CN";
  return "en-US";
}

function formatStockQuantity(quantity) {
  return new Intl.NumberFormat(getStockLocale(), { maximumFractionDigits: 2 }).format(quantity);
}

function formatStockExpiryDate(expiryDate) {
  return new Intl.DateTimeFormat(getStockLocale(), {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(new Date(`${expiryDate}T00:00:00`));
}

function getStockExpiryNoticeWindowDays() {
  const days = Number(stockExpiryNoticeDays.value);
  return Number.isInteger(days) && days >= 0 && days <= 365
    ? days
    : defaultStockExpiryNoticeDays;
}

function createStockAlertItem(kind, label, description) {
  const item = document.createElement("article");
  item.className = `stock-alert-item is-${kind}`;
  item.setAttribute("role", "listitem");

  const badge = document.createElement("span");
  badge.className = "stock-alert-badge";
  badge.textContent = label;

  const detail = document.createElement("p");
  detail.textContent = description;
  item.append(badge, detail);
  return item;
}

function renderStockAlerts() {
  stockAlertList.replaceChildren();
  stockAlertSummary.textContent = "";
  if (!stockInventoryDocumentLoaded) return;

  const products = stockInventoryDocument.items;
  if (!products.length) {
    const empty = document.createElement("p");
    empty.className = "stock-alert-empty";
    empty.setAttribute("role", "listitem");
    empty.textContent = translate("stockAlertsNoData");
    stockAlertList.append(empty);
    return;
  }

  const lowStockAlerts = [];
  const expiringAlerts = [];
  const noticeDays = getStockExpiryNoticeWindowDays();
  products.forEach((product) => {
    let availableQuantity = 0;
    product.batches.forEach((batch) => {
      const daysUntilExpiry = getStockDaysUntilExpiry(batch.expiryDate);
      if (daysUntilExpiry >= 0) availableQuantity += batch.quantity;
      if (batch.quantity > 0 && daysUntilExpiry <= noticeDays) {
        expiringAlerts.push({ product, batch, daysUntilExpiry });
      }
    });
    if (availableQuantity <= product.minimumQuantity) {
      lowStockAlerts.push({ product, availableQuantity });
    }
  });

  expiringAlerts.sort((first, second) => first.daysUntilExpiry - second.daysUntilExpiry);
  stockAlertSummary.textContent = translate("stockAlertsSummary", {
    lowCount: formatStockQuantity(lowStockAlerts.length),
    expiryCount: formatStockQuantity(expiringAlerts.length)
  });

  const fragment = document.createDocumentFragment();
  lowStockAlerts.forEach(({ product, availableQuantity }) => {
    fragment.append(createStockAlertItem(
      "low-stock",
      translate("stockAlertsLowStock"),
      translate("stockAlertsLowStockItem", {
        name: product.description,
        barcode: product.barcode,
        quantity: formatStockQuantity(availableQuantity),
        minimum: formatStockQuantity(product.minimumQuantity)
      })
    ));
  });
  expiringAlerts.forEach(({ product, batch, daysUntilExpiry }) => {
    const expiryStatus = daysUntilExpiry < 0
      ? translate("stockAlertsExpired")
      : daysUntilExpiry === 0
        ? translate("stockAlertsToday")
        : translate("stockAlertsDaysLeft", { days: formatStockQuantity(daysUntilExpiry) });
    fragment.append(createStockAlertItem(
      "expiring",
      translate("stockAlertsExpiring"),
      translate("stockAlertsExpiringItem", {
        name: product.description,
        barcode: product.barcode,
        quantity: formatStockQuantity(batch.quantity),
        date: formatStockExpiryDate(batch.expiryDate),
        status: expiryStatus
      })
    ));
  });

  if (!lowStockAlerts.length && !expiringAlerts.length) {
    const empty = document.createElement("p");
    empty.className = "stock-alert-empty";
    empty.setAttribute("role", "listitem");
    empty.textContent = translate("stockAlertsNoAlerts");
    fragment.append(empty);
  }
  stockAlertList.replaceChildren(fragment);
}

function renderStockProductOptions() {
  const selectedProductId = stockBatchBeingEdited
    ? stockBatchBeingEdited.productId
    : stockProductSelect.value;
  const fragment = document.createDocumentFragment();
  const newProductOption = document.createElement("option");
  newProductOption.value = "";
  newProductOption.textContent = translate("stockNewProductOption");
  fragment.append(newProductOption);

  stockInventoryDocument.items.forEach((product) => {
    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = `${product.description} (${product.barcode})`;
    fragment.append(option);
  });
  stockProductSelect.replaceChildren(fragment);
  if (stockInventoryDocument.items.some((product) => product.id === selectedProductId)) {
    stockProductSelect.value = selectedProductId;
  } else {
    stockProductSelect.value = "";
  }
}

function renderStockInventoryAdminList() {
  stockAdminList.replaceChildren();
  if (currentUserRole !== "admin" || !stockInventoryDocumentLoaded) return;
  renderStockProductOptions();
  if (!stockInventoryDocument.items.length) {
    const empty = document.createElement("p");
    empty.className = "stock-alert-empty";
    empty.textContent = translate("stockAdminNoBatches");
    stockAdminList.append(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  stockInventoryDocument.items.forEach((product) => {
    const productCard = document.createElement("article");
    productCard.className = "stock-admin-product";

    const heading = document.createElement("div");
    heading.className = "stock-admin-product-heading";
    const name = document.createElement("strong");
    name.textContent = product.description;
    const details = document.createElement("small");
    details.textContent = `${translate("stockBarcodeLabel")}: ${product.barcode} · `
      + `${translate("stockMinimumQuantityLabel")}: ${formatStockQuantity(product.minimumQuantity)}`;
    heading.append(name, details);
    productCard.append(heading);

    product.batches.forEach((batch) => {
      const batchRow = document.createElement("div");
      batchRow.className = "stock-admin-batch";
      const batchDetails = document.createElement("span");
      batchDetails.textContent = translate("stockAdminBatchMeta", {
        quantity: formatStockQuantity(batch.quantity),
        date: formatStockExpiryDate(batch.expiryDate)
      });

      const actions = document.createElement("div");
      actions.className = "stock-admin-batch-actions";
      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.className = "secondary-button";
      editButton.textContent = translate("stockEditBatch");
      editButton.setAttribute("aria-label", `${translate("stockEditBatch")}: ${product.description}`);
      editButton.addEventListener("click", () => editStockBatch(product.id, batch.id));

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "secondary-button stock-delete-button";
      deleteButton.textContent = translate("stockDeleteBatch");
      deleteButton.setAttribute("aria-label", `${translate("stockDeleteBatch")}: ${product.description}`);
      deleteButton.addEventListener("click", () => {
        void deleteStockBatch(product.id, batch.id);
      });
      actions.append(editButton, deleteButton);
      batchRow.append(batchDetails, actions);
      productCard.append(batchRow);
    });
    fragment.append(productCard);
  });
  stockAdminList.replaceChildren(fragment);
}

async function loadStockInventoryDocument() {
  if (stockInventoryLoadPromise) return stockInventoryLoadPromise;
  const settings = getInventorySupabaseSettings();
  if (!settings) {
    setStockInventoryStatus("stockAlertsConfigMissing");
    renderStockAlerts();
    return false;
  }

  setStockInventoryStatus("stockAlertsLoading");
  const loadPromise = (async () => {
    try {
      const url = new URL(`${settings.projectUrl}/rest/v1/${stockInventoryStorageKey}`);
      url.searchParams.set("id", "eq.1");
      url.searchParams.set("select", "data");
      const response = await fetch(url, {
        cache: "no-store",
        headers: { apikey: settings.publishableKey }
      });
      if (!response.ok) {
        throw new Error(`Supabase stock inventory request failed: ${response.status} ${await response.text()}`);
      }
      const rows = await response.json();
      if (!Array.isArray(rows) || rows.length > 1) {
        throw new Error("Supabase returned an invalid stock inventory document");
      }
      stockInventoryDocument = rows.length
        ? normalizeStockInventoryDocument(rows[0].data)
        : { items: [] };
      stockInventoryDocumentLoaded = true;
      setStockInventoryStatus("");
      renderStockAlerts();
      renderStockInventoryAdminList();
      return true;
    } catch (error) {
      console.error("Could not load shared stock inventory.", error);
      setStockInventoryStatus(
        error instanceof Error && error.message.includes("PGRST205")
          ? "stockAlertsMigrationRequired"
          : "stockAlertsLoadError"
      );
      renderStockAlerts();
      return false;
    }
  })();
  stockInventoryLoadPromise = loadPromise;
  try {
    return await loadPromise;
  } finally {
    if (stockInventoryLoadPromise === loadPromise) stockInventoryLoadPromise = null;
  }
}

function initializeStockExpiryNoticeDays() {
  let days = defaultStockExpiryNoticeDays;
  try {
    const savedValue = localStorage.getItem(stockExpiryNoticeStorageKey);
    if (savedValue !== null) {
      const parsedDays = Number(savedValue);
      if (Number.isInteger(parsedDays) && parsedDays >= 0 && parsedDays <= 365) {
        days = parsedDays;
      } else {
        setStockExpiryNoticeStatus("stockExpiryNoticeInvalid");
      }
    }
  } catch (error) {
    console.error("Could not read the stock expiry notice setting.", error);
    setStockExpiryNoticeStatus("stockExpiryNoticeStorageError");
  }
  stockExpiryNoticeDays.value = String(days);
  renderStockAlerts();
}

function saveStockExpiryNoticeDays() {
  const days = Number(stockExpiryNoticeDays.value);
  if (!Number.isInteger(days) || days < 0 || days > 365) {
    setStockExpiryNoticeStatus("stockExpiryNoticeInvalid");
    return;
  }
  try {
    localStorage.setItem(stockExpiryNoticeStorageKey, String(days));
    setStockExpiryNoticeStatus("stockExpiryNoticeSaved");
    renderStockAlerts();
  } catch (error) {
    console.error("Could not save the stock expiry notice setting.", error);
    setStockExpiryNoticeStatus("stockExpiryNoticeStorageError");
  }
}

function handleStockProductSelection() {
  stockBatchBeingEdited = null;
  cancelStockBatchEditButton.hidden = true;
  saveStockBatchButton.textContent = translate("stockAddBatch");
  setStockAdminStatus("");
  const product = stockInventoryDocument.items.find((item) => item.id === stockProductSelect.value);
  if (!product) {
    stockBarcode.value = "";
    stockProductName.value = "";
    stockProductCategory.value = "";
    stockProductBrand.value = "";
    stockMinimumQuantity.value = "0";
    stockBatchQuantity.value = "0";
    stockExpiryDate.value = "";
    return;
  }
  stockBarcode.value = product.barcode;
  stockProductName.value = product.description;
  stockProductCategory.value = product.category;
  stockProductBrand.value = product.brand;
  stockMinimumQuantity.value = String(product.minimumQuantity);
  stockBatchQuantity.value = "0";
  stockExpiryDate.value = "";
}

function editStockBatch(productId, batchId) {
  const product = stockInventoryDocument.items.find((item) => item.id === productId);
  const batch = product && product.batches.find((item) => item.id === batchId);
  if (!product || !batch) throw new Error("Stock product or batch was not found");
  stockBatchBeingEdited = { productId, batchId };
  renderStockProductOptions();
  stockProductSelect.value = productId;
  stockBarcode.value = product.barcode;
  stockProductName.value = product.description;
  stockProductCategory.value = product.category;
  stockProductBrand.value = product.brand;
  stockMinimumQuantity.value = String(product.minimumQuantity);
  stockBatchQuantity.value = String(batch.quantity);
  stockExpiryDate.value = batch.expiryDate;
  saveStockBatchButton.textContent = translate("stockUpdateBatch");
  cancelStockBatchEditButton.hidden = false;
  setStockAdminStatus("");
  stockBarcode.focus();
}

function resetStockInventoryForm() {
  stockInventoryForm.reset();
  stockBatchBeingEdited = null;
  stockProductSelect.value = "";
  stockMinimumQuantity.value = "0";
  stockBatchQuantity.value = "0";
  saveStockBatchButton.textContent = translate("stockAddBatch");
  cancelStockBatchEditButton.hidden = true;
  setStockAdminStatus("");
}

function cloneStockInventoryDocument() {
  return {
    items: stockInventoryDocument.items.map((product) => ({
      ...product,
      batches: product.batches.map((batch) => ({ ...batch }))
    }))
  };
}

async function persistStockInventoryDocument(documentData) {
  if (currentUserRole !== "admin" || !adminSession || !adminSession.user) {
    throw new Error("Only an authenticated administrator can save stock inventory");
  }
  const settings = getInventorySupabaseSettings();
  if (!settings) throw new Error("Supabase is not configured");
  const accessToken = await getAdminAccessToken();
  const url = new URL(`${settings.projectUrl}/rest/v1/${stockInventoryStorageKey}`);
  url.searchParams.set("on_conflict", "id");
  const response = await fetch(url, {
    method: "POST",
    headers: {
      apikey: settings.publishableKey,
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal"
    },
    body: JSON.stringify({
      id: 1,
      data: documentData,
      updated_at: new Date().toISOString(),
      updated_by: adminSession.user.id
    })
  });
  if (!response.ok) {
    throw new Error(`Could not save stock inventory: ${response.status} ${await response.text()}`);
  }
}

async function saveStockInventoryBatch(event) {
  event.preventDefault();
  if (!stockInventoryForm.reportValidity() || stockInventorySaveInProgress) return;
  if (currentUserRole !== "admin" || !adminSession || !adminSession.user) {
    setStockAdminStatus("stockAdminSaveError");
    return;
  }

  const barcode = stockBarcode.value.trim();
  const description = stockProductName.value.trim();
  const category = stockProductCategory.value.trim();
  const brand = stockProductBrand.value.trim();
  const minimumQuantity = Number(stockMinimumQuantity.value);
  const quantity = Number(stockBatchQuantity.value);
  const expiryDate = stockExpiryDate.value;
  if (
    !barcode || barcode.length > 50 || !description || description.length > 250
    || category.length > 120 || brand.length > 120
    || !Number.isFinite(minimumQuantity) || minimumQuantity < 0
    || !Number.isFinite(quantity) || quantity < 0
    || !isValidStockExpiryDate(expiryDate)
  ) {
    setStockAdminStatus("stockAdminSaveError");
    return;
  }

  const selectedProductId = stockBatchBeingEdited
    ? stockBatchBeingEdited.productId
    : stockProductSelect.value;
  const duplicateProduct = stockInventoryDocument.items.find((product) =>
    product.barcode.toLocaleLowerCase() === barcode.toLocaleLowerCase()
      && product.id !== selectedProductId
  );
  if (duplicateProduct) {
    setStockAdminStatus("stockDuplicateProductBarcode");
    return;
  }

  const nextDocument = cloneStockInventoryDocument();
  let product = selectedProductId
    ? nextDocument.items.find((item) => item.id === selectedProductId)
    : null;
  if (selectedProductId && !product) {
    setStockAdminStatus("stockAdminSaveError");
    return;
  }

  if (!product) {
    product = {
      id: createStockRecordId(),
      barcode,
      description,
      category,
      brand,
      minimumQuantity,
      batches: []
    };
    nextDocument.items.push(product);
  } else {
    product.barcode = barcode;
    product.description = description;
    product.category = category;
    product.brand = brand;
    product.minimumQuantity = minimumQuantity;
  }

  if (stockBatchBeingEdited) {
    const batch = product.batches.find((item) => item.id === stockBatchBeingEdited.batchId);
    if (!batch) {
      setStockAdminStatus("stockAdminSaveError");
      return;
    }
    batch.quantity = quantity;
    batch.expiryDate = expiryDate;
  } else {
    product.batches.push({
      id: createStockRecordId(),
      quantity,
      expiryDate
    });
  }

  stockInventorySaveInProgress = true;
  saveStockBatchButton.disabled = true;
  setStockAdminStatus("stockAdminLoading");
  try {
    await persistStockInventoryDocument(nextDocument);
    stockInventoryDocument = normalizeStockInventoryDocument(nextDocument);
    stockInventoryDocumentLoaded = true;
    renderStockAlerts();
    renderStockInventoryAdminList();
    resetStockInventoryForm();
    setStockAdminStatus("stockAdminSaveSuccess");
  } catch (error) {
    console.error("Could not save stock product or batch.", error);
    setStockAdminStatus("stockAdminSaveError");
  } finally {
    stockInventorySaveInProgress = false;
    saveStockBatchButton.disabled = false;
  }
}

async function deleteStockBatch(productId, batchId) {
  if (stockInventorySaveInProgress) return;
  const product = stockInventoryDocument.items.find((item) => item.id === productId);
  const batch = product && product.batches.find((item) => item.id === batchId);
  if (!product || !batch) throw new Error("Stock product or batch was not found");
  if (!window.confirm(translate("stockDeleteConfirm", {
    name: product.description,
    date: formatStockExpiryDate(batch.expiryDate)
  }))) return;

  const nextDocument = cloneStockInventoryDocument();
  const nextProduct = nextDocument.items.find((item) => item.id === productId);
  nextProduct.batches = nextProduct.batches.filter((item) => item.id !== batchId);
  if (!nextProduct.batches.length) {
    nextDocument.items = nextDocument.items.filter((item) => item.id !== productId);
  }

  stockInventorySaveInProgress = true;
  setStockAdminStatus("stockAdminLoading");
  try {
    await persistStockInventoryDocument(nextDocument);
    stockInventoryDocument = normalizeStockInventoryDocument(nextDocument);
    if (stockBatchBeingEdited && stockBatchBeingEdited.batchId === batchId) {
      resetStockInventoryForm();
    }
    setStockAdminStatus("stockAdminDeleteSuccess");
    renderStockAlerts();
    renderStockInventoryAdminList();
  } catch (error) {
    console.error("Could not delete stock batch.", error);
    setStockAdminStatus("stockAdminDeleteError");
  } finally {
    stockInventorySaveInProgress = false;
  }
}

function setFeedbackStatus(element, messageKey, kind) {
  element.className = `feedback-status${kind ? ` is-${kind}` : ""}`;
  element.textContent = messageKey ? translate(messageKey) : "";
}

function readFeedbackAuthSession() {
  if (feedbackAuthSession) return feedbackAuthSession;
  try {
    feedbackAuthSession = JSON.parse(
      sessionStorage.getItem(feedbackSessionStorageKey) || "null"
    );
  } catch (error) {
    console.error("Could not read the feedback sign-in session.", error);
    try {
      sessionStorage.removeItem(feedbackSessionStorageKey);
    } catch (storageError) {
      console.error("Could not remove the invalid feedback session.", storageError);
    }
    return null;
  }
  return feedbackAuthSession;
}

function saveFeedbackAuthSession(session) {
  feedbackAuthSession = {
    ...session,
    expires_at: Date.now() + Number(session.expires_in || 3600) * 1000
  };
  try {
    sessionStorage.setItem(feedbackSessionStorageKey, JSON.stringify(feedbackAuthSession));
  } catch (error) {
    console.error("Could not persist the feedback sign-in session.", error);
  }
}

function clearFeedbackAuthSession() {
  feedbackAuthSession = null;
  try {
    sessionStorage.removeItem(feedbackSessionStorageKey);
  } catch (error) {
    console.error("Could not clear the feedback sign-in session.", error);
  }
}

async function refreshFeedbackAuthSession() {
  if (!feedbackAuthSession || !feedbackAuthSession.refresh_token) {
    throw new Error("No feedback refresh token is available");
  }
  const refreshed = await requestSupabaseAuth("token?grant_type=refresh_token", {
    method: "POST",
    body: { refresh_token: feedbackAuthSession.refresh_token }
  });
  if (!refreshed.user || refreshed.user.id !== feedbackAuthSession.user.id) {
    clearFeedbackAuthSession();
    throw new Error("The refreshed feedback session user changed");
  }
  saveFeedbackAuthSession(refreshed);
  return feedbackAuthSession;
}

async function getFeedbackAuthContext() {
  if (currentUserRole === "admin" && adminSession && adminSession.user) {
    return {
      accessToken: await getAdminAccessToken(),
      userId: adminSession.user.id,
      email: adminSession.user.email || "",
      isAdminSession: true
    };
  }

  const session = readFeedbackAuthSession();
  if (!session || !session.access_token || !session.user || !session.user.id) {
    throw new Error("Feedback sign-in is required");
  }
  if (Number(session.expires_at) <= Date.now() + 60000) {
    feedbackAuthSession = session;
    await refreshFeedbackAuthSession();
  }
  return {
    accessToken: feedbackAuthSession.access_token,
    userId: feedbackAuthSession.user.id,
    email: feedbackAuthSession.user.email || "",
    isAdminSession: false
  };
}

function showFeedbackWorkspace(context) {
  feedbackWorkspace.hidden = false;
  feedbackAccountBar.hidden = !context;
  feedbackTabs.hidden = !context;
  document.getElementById("feedbackHistoryTab").hidden = !context;
  document.getElementById("feedbackAccountLabel").textContent = context ? context.email : "";
  document.getElementById("feedbackSignOut").hidden = !context || context.isAdminSession;
  setFeedbackView("submit");
  void loadFeedbackNotifications({ silent: true, force: true });
}

async function openFeedbackWorkspace() {
  setFeedbackStatus(feedbackStatus, "", "");
  const context = await getFeedbackAuthContext().catch(() => null);
  showFeedbackWorkspace(context);
}

async function signOutFeedbackUser() {
  const context = await getFeedbackAuthContext().catch((error) => {
    console.error("Could not prepare feedback sign-out.", error);
    return null;
  });
  clearFeedbackAuthSession();
  feedbackSubmissions = [];
  feedbackSelectedSubmission = null;
  feedbackHistoryRequestId += 1;
  feedbackNotificationRequestId += 1;
  feedbackNotificationRows = [];
  feedbackNotificationUnreadCount = 0;
  updateFeedbackNotificationBell();
  renderFeedbackNotifications();
  setFeedbackNotificationStatus("", "");
  feedbackIsLoading = false;
  feedbackList.replaceChildren();
  feedbackForm.reset();
  document.getElementById("feedbackSearch").value = "";
  document.getElementById("feedbackCategoryFilter").value = "";
  document.getElementById("feedbackStatusFilter").value = "";
  updateFeedbackCharacterCount();
  showFeedbackWorkspace(null);
  if (!context || context.isAdminSession) return;

  try {
    await requestSupabaseAuth("logout", {
      method: "POST",
      accessToken: context.accessToken
    });
  } catch (error) {
    console.error("Could not revoke the feedback user session.", error);
  }
}

function setFeedbackView(view) {
  feedbackActiveView = view;
  feedbackSubmitView.hidden = view !== "submit";
  feedbackHistoryView.hidden = view !== "history";
  feedbackDetailView.hidden = view !== "detail";
  const historySelected = view === "history" || view === "detail";
  document.getElementById("feedbackSubmitTab").classList.toggle("is-active", !historySelected);
  document.getElementById("feedbackHistoryTab").classList.toggle("is-active", historySelected);
  document.getElementById("feedbackSubmitTab").setAttribute("aria-selected", String(!historySelected));
  document.getElementById("feedbackHistoryTab").setAttribute("aria-selected", String(historySelected));
  if (view === "history") void loadFeedbackHistory();
}

async function feedbackApiRequest(path, context, options) {
  const settings = getInventorySupabaseSettings();
  if (!settings) throw new Error("Supabase is not configured");
  const headers = {
    apikey: settings.publishableKey,
    Authorization: `Bearer ${context.accessToken}`
  };
  const isBinaryBody = options.body instanceof Blob;
  if (isBinaryBody) {
    headers["Content-Type"] = options.body.type || "application/octet-stream";
  } else if (options.body !== undefined && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }
  if (options.prefer) headers.Prefer = options.prefer;
  if (options.upsert !== undefined) headers["x-upsert"] = String(options.upsert);
  const response = await fetch(`${settings.projectUrl}${path}`, {
    method: options.method || "GET",
    headers,
    body: isBinaryBody || options.body instanceof FormData
      ? options.body
      : options.body === undefined
        ? undefined
        : JSON.stringify(options.body)
  });
  if (!response.ok) {
    throw new Error(`Feedback request failed with HTTP ${response.status}: ${await response.text()}`);
  }
  if (response.status === 204) return null;
  const responseText = await response.text();
  return responseText ? JSON.parse(responseText) : null;
}

function hasFeedbackNotificationSession() {
  if (currentUserRole === "admin" && adminSession && adminSession.user) return true;
  const session = readFeedbackAuthSession();
  return Boolean(session && session.access_token && session.user && session.user.id);
}

function updateFeedbackNotificationBell() {
  const unreadCount = Math.max(0, feedbackNotificationUnreadCount);
  feedbackNotificationCount.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
  feedbackNotificationCount.hidden = unreadCount === 0;
  feedbackNotificationButton.classList.toggle("has-unread", unreadCount > 0);
  feedbackNotificationMarkAll.hidden = unreadCount === 0;
}

function setFeedbackNotificationStatus(messageKey, kind) {
  feedbackNotificationStatus.textContent = messageKey ? translate(messageKey) : "";
  feedbackNotificationStatus.className = `feedback-notification-status${kind ? ` is-${kind}` : ""}`;
}

function positionFeedbackNotificationDropdown() {
  const buttonRect = feedbackNotificationButton.getBoundingClientRect();
  const dropdownWidth = Math.min(380, Math.max(0, window.innerWidth - 24));
  const dropdownHeight = Math.min(window.innerHeight * 0.7, 500);
  const maxRight = Math.max(12, window.innerWidth - dropdownWidth - 12);
  const right = Math.min(
    Math.max(12, window.innerWidth - buttonRect.right),
    maxRight
  );
  const top = Math.max(12, Math.min(buttonRect.bottom + 8, window.innerHeight - dropdownHeight - 12));
  feedbackNotificationDropdown.style.right = `${right}px`;
  feedbackNotificationDropdown.style.top = `${top}px`;
}

function renderFeedbackNotifications() {
  feedbackNotificationList.replaceChildren();
  feedbackNotificationRows.forEach((notification) => {
    const entry = document.createElement("article");
    entry.className = `feedback-notification-entry${notification.is_read ? "" : " is-unread"}`;
    entry.setAttribute("role", "listitem");

    const openButton = document.createElement("button");
    openButton.className = "feedback-notification-open";
    openButton.type = "button";
    const title = document.createElement("strong");
    title.textContent = notification.title === "Admin replied to your feedback"
      ? translate("feedbackNotificationReplyTitle")
      : notification.title;
    const message = document.createElement("span");
    message.className = "feedback-notification-message";
    message.textContent = notification.message;
    const date = document.createElement("time");
    date.className = "feedback-notification-date";
    date.dateTime = notification.created_at;
    date.textContent = getFeedbackDate(notification.created_at);
    const action = document.createElement("span");
    action.className = "feedback-notification-action";
    action.textContent = translate("feedbackNotificationOpenFeedback");
    openButton.setAttribute(
      "aria-label",
      `${translate("feedbackNotificationOpenFeedback")}: ${title.textContent}`
    );
    openButton.append(title, message, date, action);
    openButton.addEventListener("click", () => {
      void openFeedbackFromNotification(notification);
    });
    entry.append(openButton);

    if (!notification.is_read) {
      const markReadButton = document.createElement("button");
      markReadButton.className = "feedback-notification-mark-read";
      markReadButton.type = "button";
      markReadButton.textContent = translate("feedbackNotificationMarkRead");
      markReadButton.addEventListener("click", () => {
        void markFeedbackNotificationRead(notification.id);
      });
      entry.append(markReadButton);
    }
    feedbackNotificationList.append(entry);
  });
}

async function loadFeedbackNotifications(options = {}) {
  if (feedbackNotificationLoadPromise) {
    await feedbackNotificationLoadPromise;
    if (!options.force) return;
  }
  if (!hasFeedbackNotificationSession()) {
    feedbackNotificationRows = [];
    feedbackNotificationUnreadCount = 0;
    updateFeedbackNotificationBell();
    renderFeedbackNotifications();
    setFeedbackNotificationStatus("", "");
    return;
  }

  const requestId = ++feedbackNotificationRequestId;
  if (!options.silent) {
    setFeedbackNotificationStatus("feedbackNotificationLoading", "");
  }
  const loadPromise = (async () => {
    try {
      const context = await getFeedbackAuthContext();
      const query = new URLSearchParams({
        select: "id,title,message,feedback_id,is_read,created_at",
        order: "is_read.asc,created_at.desc",
        limit: "50"
      });
      const [notifications, unreadCount] = await Promise.all([
        feedbackApiRequest(
          `/rest/v1/feedback_notifications?${query.toString()}`,
          context,
          {}
        ),
        feedbackApiRequest(
          "/rest/v1/rpc/unread_feedback_notification_count",
          context,
          { method: "POST", body: {} }
        )
      ]);
      const parsedUnreadCount = Number(unreadCount);
      if (!Array.isArray(notifications)
        || !Number.isSafeInteger(parsedUnreadCount)
        || parsedUnreadCount < 0) {
        throw new Error("Supabase returned an invalid feedback notification response");
      }
      if (requestId !== feedbackNotificationRequestId) return;
      feedbackNotificationRows = notifications;
      feedbackNotificationUnreadCount = parsedUnreadCount;
      updateFeedbackNotificationBell();
      renderFeedbackNotifications();
      setFeedbackNotificationStatus("", "");
      if (!feedbackNotificationRows.length) {
        setFeedbackNotificationStatus("feedbackNotificationEmpty", "");
      }
    } catch (error) {
      if (requestId !== feedbackNotificationRequestId) return;
      console.error("Could not load feedback notifications.", error);
      if (!options.silent || !feedbackNotificationDropdown.hidden) {
        setFeedbackNotificationStatus("feedbackNotificationError", "error");
      }
    }
  })();
  feedbackNotificationLoadPromise = loadPromise;
  try {
    await loadPromise;
  } finally {
    if (feedbackNotificationLoadPromise === loadPromise) {
      feedbackNotificationLoadPromise = null;
    }
  }
}

async function toggleFeedbackNotificationDropdown() {
  if (!feedbackNotificationDropdown.hidden) {
    feedbackNotificationDropdown.hidden = true;
    feedbackNotificationButton.setAttribute("aria-expanded", "false");
    return;
  }
  if (!hasFeedbackNotificationSession()) {
    if (!feedbackDialog.open) feedbackDialog.showModal();
    await openFeedbackWorkspace();
    return;
  }
  positionFeedbackNotificationDropdown();
  feedbackNotificationDropdown.hidden = false;
  feedbackNotificationButton.setAttribute("aria-expanded", "true");
  await loadFeedbackNotifications();
}

async function markFeedbackNotificationRead(notificationId, markAll = false) {
  try {
    const context = await getFeedbackAuthContext();
    const filters = new URLSearchParams({ user_id: `eq.${context.userId}` });
    if (markAll) {
      filters.set("is_read", "eq.false");
    } else {
      filters.set("id", `eq.${notificationId}`);
    }
    await feedbackApiRequest(
      `/rest/v1/feedback_notifications?${filters.toString()}`,
      context,
      { method: "PATCH", body: { is_read: true }, prefer: "return=minimal" }
    );
    await loadFeedbackNotifications({ silent: true, force: true });
  } catch (error) {
    console.error("Could not mark feedback notification as read.", error);
    setFeedbackNotificationStatus("feedbackNotificationReadError", "error");
  }
}

async function openFeedbackFromNotification(notification) {
  try {
    await markFeedbackNotificationRead(notification.id);
    feedbackNotificationDropdown.hidden = true;
    feedbackNotificationButton.setAttribute("aria-expanded", "false");
    if (!feedbackDialog.open) feedbackDialog.showModal();
    await openFeedbackWorkspace();
    if (feedbackWorkspace.hidden) return;

    const context = await getFeedbackAuthContext();
    const query = new URLSearchParams({
      select: "id,subject,category,priority,message,status,admin_reply,replied_at,created_at,attachment_path",
      id: `eq.${notification.feedback_id}`,
      user_id: `eq.${context.userId}`,
      limit: "1"
    });
    const rows = await feedbackApiRequest(
      `/rest/v1/feedback_submissions?${query.toString()}`,
      context,
      {}
    );
    if (!Array.isArray(rows) || !rows.length) {
      throw new Error("The related feedback could not be found for the signed-in user");
    }
    feedbackSelectedSubmission = rows[0];
    renderFeedbackDetail(feedbackSelectedSubmission);
    setFeedbackView("detail");
  } catch (error) {
    console.error("Could not open feedback from its notification.", error);
    if (!feedbackWorkspace.hidden) {
      setFeedbackView("history");
      feedbackHistoryStatus.textContent = translate("feedbackHistoryError");
      feedbackHistoryStatus.className = "feedback-status is-error";
    }
  }
}

async function notifyFeedbackAdministrator(submission, context) {
  const settings = getInventorySupabaseSettings();
  if (!settings) throw new Error("Supabase is not configured");
  const response = await fetch(`${settings.projectUrl}/functions/v1/send-feedback`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: settings.publishableKey,
      Authorization: `Bearer ${context.accessToken}`
    },
    body: JSON.stringify({
      name: submission.submitter_name,
      email: context.email,
      subject: submission.subject,
      category: submission.category,
      priority: submission.priority,
      message: submission.message,
      website: ""
    })
  });
  if (!response.ok) {
    throw new Error(`Feedback notification failed with HTTP ${response.status}`);
  }
}

async function submitPublicFeedback(submission, file) {
  const settings = getInventorySupabaseSettings();
  if (!settings) throw new Error("Supabase is not configured");
  const body = new FormData();
  body.set("name", submission.submitter_name);
  body.set("subject", submission.subject);
  body.set("category", submission.category);
  body.set("priority", submission.priority);
  body.set("message", submission.message);
  body.set("website", feedbackWebsite.value);
  if (file) body.set("screenshot", file, file.name);

  const response = await fetch(`${settings.projectUrl}/functions/v1/send-feedback`, {
    method: "POST",
    headers: { apikey: settings.publishableKey },
    body
  });
  if (!response.ok) {
    throw new Error(`Public feedback request failed with HTTP ${response.status}`);
  }
  const result = await response.json();
  if (!result || result.ok !== true || typeof result.email_sent !== "boolean") {
    throw new Error("The feedback service returned an invalid response");
  }
  return result;
}

function getFeedbackDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const locale = { km: "km-KH", en: "en-US", zh: "zh-CN" }[currentLanguage];
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

function getFeedbackStatusLabel(status) {
  const translationKeys = {
    pending: "feedbackStatusPending",
    reviewing: "feedbackStatusReviewing",
    resolved: "feedbackStatusResolved",
    rejected: "feedbackStatusRejected"
  };
  return translationKeys[status] ? translate(translationKeys[status]) : status;
}

function getFeedbackCategoryLabel(category) {
  const translationKeys = {
    "Bug Report": "feedbackCategoryBug",
    Suggestion: "feedbackCategorySuggestion",
    Improvement: "feedbackCategoryImprovement",
    Other: "feedbackCategoryOther"
  };
  return translationKeys[category] ? translate(translationKeys[category]) : category;
}

function createFeedbackStatusBadge(status) {
  const badge = document.createElement("span");
  badge.className = `feedback-status-badge is-${status}`;
  badge.textContent = getFeedbackStatusLabel(status);
  return badge;
}

function renderFeedbackHistory() {
  feedbackList.replaceChildren();
  feedbackHistoryStatus.className = "feedback-status";
  if (feedbackIsLoading) return;

  const search = document.getElementById("feedbackSearch").value.trim().toLocaleLowerCase();
  const category = document.getElementById("feedbackCategoryFilter").value;
  const status = document.getElementById("feedbackStatusFilter").value;
  const visibleSubmissions = feedbackSubmissions.filter((submission) => {
    const searchableText = `${submission.subject} ${submission.message}`.toLocaleLowerCase();
    return (!search || searchableText.includes(search))
      && (!category || submission.category === category)
      && (!status || submission.status === status);
  });

  if (!feedbackSubmissions.length) {
    feedbackHistoryStatus.textContent = translate("feedbackHistoryEmpty");
    return;
  }
  if (!visibleSubmissions.length) {
    feedbackHistoryStatus.textContent = translate("feedbackHistoryNoResults");
    return;
  }
  feedbackHistoryStatus.textContent = "";

  visibleSubmissions.forEach((submission) => {
    const entry = document.createElement("article");
    entry.className = "feedback-entry";
    entry.setAttribute("role", "listitem");
    const openButton = document.createElement("button");
    openButton.className = "feedback-entry-button";
    openButton.type = "button";

    const heading = document.createElement("span");
    heading.className = "feedback-entry-heading";
    const subject = document.createElement("strong");
    subject.textContent = submission.subject;
    heading.append(subject, createFeedbackStatusBadge(submission.status));

    const summary = document.createElement("span");
    summary.className = "feedback-entry-summary";
    summary.textContent = submission.message;
    const meta = document.createElement("span");
    meta.className = "feedback-entry-meta";
    meta.textContent = `${getFeedbackCategoryLabel(submission.category)} · ${getFeedbackDate(submission.created_at)}`;
    openButton.append(heading, summary, meta);
    openButton.addEventListener("click", () => {
      renderFeedbackDetail(submission);
      setFeedbackView("detail");
    });
    entry.append(openButton);
    feedbackList.append(entry);
  });
}

async function loadFeedbackHistory() {
  const requestId = ++feedbackHistoryRequestId;
  feedbackIsLoading = true;
  feedbackHistoryStatus.textContent = translate("feedbackHistoryLoading");
  feedbackHistoryStatus.className = "feedback-status";
  feedbackList.replaceChildren();
  try {
    const context = await getFeedbackAuthContext();
    const query = new URLSearchParams({
      select: "id,subject,category,priority,message,status,admin_reply,replied_at,created_at,attachment_path",
      user_id: `eq.${context.userId}`,
      order: "created_at.desc"
    });
    const data = await feedbackApiRequest(
      `/rest/v1/feedback_submissions?${query.toString()}`,
      context,
      {}
    );
    if (requestId !== feedbackHistoryRequestId) return;
    feedbackSubmissions = Array.isArray(data) ? data : [];
  } catch (error) {
    if (requestId !== feedbackHistoryRequestId) return;
    console.error("Could not load the user's feedback history.", error);
    feedbackHistoryStatus.textContent = translate("feedbackHistoryError");
    feedbackHistoryStatus.className = "feedback-status is-error";
    feedbackIsLoading = false;
    return;
  }
  if (requestId !== feedbackHistoryRequestId) return;
  feedbackIsLoading = false;
  renderFeedbackHistory();
}

function appendFeedbackDetailField(container, labelKey, value) {
  const field = document.createElement("div");
  field.className = "feedback-detail-field";
  const label = document.createElement("span");
  label.className = "feedback-detail-label";
  label.textContent = translate(labelKey);
  const content = document.createElement("span");
  content.className = "feedback-detail-value";
  content.textContent = value;
  field.append(label, content);
  container.append(field);
}

async function setFeedbackAttachmentLink(link, path) {
  try {
    const context = await getFeedbackAuthContext();
    const encodedPath = path.split("/").map(encodeURIComponent).join("/");
    const result = await feedbackApiRequest(
      `/storage/v1/object/sign/feedback-attachments/${encodedPath}`,
      context,
      { method: "POST", body: { expiresIn: 300 } }
    );
    if (!result || !result.signedURL) throw new Error("Storage did not return a signed URL");
    const signedPath = result.signedURL.replace(/^\/+/, "").replace(/^storage\/v1\//, "");
    const settings = getInventorySupabaseSettings();
    link.href = `${settings.projectUrl}/storage/v1/${signedPath}`;
    link.textContent = translate("feedbackAttachmentOpen");
    link.removeAttribute("aria-disabled");
  } catch (error) {
    console.error("Could not create a signed feedback attachment URL.", error);
    link.textContent = translate("feedbackAttachmentError");
  }
}

function renderFeedbackDetail(submission) {
  feedbackDetailContent.replaceChildren();
  const card = document.createElement("article");
  card.className = "feedback-detail-card";
  const heading = document.createElement("div");
  heading.className = "feedback-detail-heading";
  const title = document.createElement("h3");
  title.textContent = submission.subject;
  heading.append(title, createFeedbackStatusBadge(submission.status));
  card.append(heading);

  const metadata = document.createElement("div");
  metadata.className = "feedback-detail-metadata";
  appendFeedbackDetailField(metadata, "feedbackDateLabel", getFeedbackDate(submission.created_at));
  appendFeedbackDetailField(metadata, "feedbackCategoryLabel", getFeedbackCategoryLabel(submission.category));
  appendFeedbackDetailField(metadata, "feedbackPriorityLabel", translate(`feedbackPriority${submission.priority}`));
  card.append(metadata);

  const messageLabel = document.createElement("h4");
  messageLabel.className = "feedback-detail-label";
  messageLabel.textContent = translate("feedbackMessageLabel");
  const message = document.createElement("p");
  message.className = "feedback-detail-message";
  message.textContent = submission.message;
  card.append(messageLabel, message);

  if (submission.attachment_path) {
    const attachment = document.createElement("a");
    attachment.className = "feedback-attachment-link";
    attachment.textContent = translate("feedbackAttachmentLoading");
    attachment.setAttribute("aria-disabled", "true");
    attachment.target = "_blank";
    attachment.rel = "noopener noreferrer";
    card.append(attachment);
    void setFeedbackAttachmentLink(attachment, submission.attachment_path);
  }

  const reply = document.createElement("section");
  reply.className = "feedback-admin-reply";
  const replyTitle = document.createElement("h4");
  replyTitle.textContent = translate("feedbackReplyLabel");
  const replyText = document.createElement("p");
  replyText.textContent = submission.admin_reply || translate("feedbackNoReply");
  reply.append(replyTitle, replyText);
  if (submission.replied_at) {
    const replyDate = document.createElement("small");
    replyDate.textContent = `${translate("feedbackReplyDateLabel")}: ${getFeedbackDate(submission.replied_at)}`;
    reply.append(replyDate);
  }
  card.append(reply);
  feedbackDetailContent.append(card);
}

function closeAdminFeedbackDashboard() {
  if (adminFeedbackDashboard.hidden) return;
  adminFeedbackDashboard.hidden = true;
  calculatorLayout.classList.remove("admin-dashboard-active");
  if (adminFeedbackDashboardReturnState) {
    adminFeedbackDashboardReturnState.forEach(({ panel, hidden }) => {
      panel.hidden = hidden;
    });
  }
  adminFeedbackDashboardReturnState = null;
  adminFeedbackRequestId += 1;
  adminStorageRequestId += 1;
  adminFeedbackRows = [];
  adminFeedbackSelectedRecord = null;
  adminFeedbackTotalCount = 0;
  adminFeedbackCurrentPage = 1;
  adminFeedbackPendingAction = null;
  adminFeedbackActionInProgress = false;
  window.clearTimeout(adminFeedbackSearchTimer);
  if (adminFeedbackConfirmDialog.open) adminFeedbackConfirmDialog.close();
  adminFeedbackSearch.value = "";
  adminFeedbackCategory.value = "";
  adminFeedbackPriority.value = "";
  adminFeedbackStatus.value = "";
  adminFeedbackSort.value = "newest";
  adminFeedbackRecordList.replaceChildren();
  adminFeedbackActivityList.replaceChildren();
  adminFeedbackDetailContent.replaceChildren();
  adminFeedbackIdentity.textContent = "";
}

function showAdminFeedbackView(view) {
  adminFeedbackDashboardView = view;
  adminFeedbackOverviewView.hidden = view !== "overview";
  adminFeedbackListView.hidden = view !== "list";
  adminFeedbackDetailView.hidden = view !== "detail";
  adminFeedbackStorageView.hidden = view !== "storage";
  document.querySelectorAll("[data-admin-feedback-view]").forEach((button) => {
    const active = button.dataset.adminFeedbackView === view
      || (view === "detail" && button.dataset.adminFeedbackView === "list");
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });

  if (view === "overview") {
    adminFeedbackTitle.textContent = translate("adminFeedbackOverview");
    void loadAdminFeedbackOverview();
  } else if (view === "list") {
    adminFeedbackTitle.textContent = translate("adminFeedbackQueue");
    void loadAdminFeedbackPage();
  } else if (view === "detail" && adminFeedbackSelectedRecord) {
    adminFeedbackTitle.textContent = adminFeedbackSelectedRecord.subject;
    renderAdminFeedbackDetail();
  } else if (view === "storage") {
    adminFeedbackTitle.textContent = translate("adminStorageTitle");
    void loadAdminStorageUsage();
  }
}

async function getAdminDashboardContext() {
  if (currentUserRole !== "admin" || !adminSession) {
    const error = new Error("Administrator sign-in is required");
    error.code = "not_admin";
    throw error;
  }
  const expectedUserId = adminSession.user && adminSession.user.id;
  const accessToken = await getAdminAccessToken();
  const verifiedUser = await requestSupabaseAuth("user", { accessToken });
  if (
    !verifiedUser ||
    verifiedUser.id !== expectedUserId ||
    verifiedUser.app_metadata?.role !== "admin"
  ) {
    const error = new Error("The authenticated account is not an administrator");
    error.code = "not_admin";
    throw error;
  }
  saveAdminSession({ ...adminSession, user: verifiedUser });
  return { accessToken, userId: verifiedUser.id, email: verifiedUser.email || "" };
}

function handleAdminFeedbackRequestError(error, statusElement, errorMessageKey = "adminFeedbackError") {
  const message = String(error && error.message || "");
  const accessDenied = error?.code === "not_admin" || /\b(401|403)\b|not an administrator/i.test(message);
  if (accessDenied) {
    clearAdminSession();
    setCurrentUserRole("viewer");
    roleStatus.textContent = translate("adminFeedbackDenied");
    if (!roleDialog.open) roleDialog.showModal();
    return;
  }
  console.error("Could not load or update the administrator feedback dashboard.", error);
  statusElement.className = "admin-feedback-status is-error";
  statusElement.textContent = translate(errorMessageKey);
}

function formatAdminStorageBytes(bytes) {
  if (bytes === 0) return "0 B";
  const units = ["B", "KiB", "MiB", "GiB", "TiB", "PiB"];
  const unitIndex = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / (1024 ** unitIndex);
  return `${new Intl.NumberFormat(getStockLocale(), { maximumFractionDigits: 2 }).format(value)} ${units[unitIndex]}`;
}

function renderAdminStorageUsage(usage) {
  const usedBytes = Number(usage.used_bytes);
  const quotaBytes = Number(usage.quota_bytes);
  if (
    !Number.isSafeInteger(usedBytes) ||
    usedBytes < 0 ||
    !Number.isSafeInteger(quotaBytes) ||
    quotaBytes <= 0 ||
    !Array.isArray(usage.buckets)
  ) {
    throw new Error("The storage usage response has an invalid shape");
  }

  const percent = usedBytes / quotaBytes * 100;
  const formattedPercent = new Intl.NumberFormat(getStockLocale(), {
    maximumFractionDigits: 1
  }).format(percent);
  document.getElementById("adminStorageUsed").textContent = formatAdminStorageBytes(usedBytes);
  document.getElementById("adminStorageQuota").textContent = formatAdminStorageBytes(quotaBytes);
  document.getElementById("adminStorageRemaining").textContent = formatAdminStorageBytes(
    Math.max(quotaBytes - usedBytes, 0)
  );
  document.getElementById("adminStoragePercent").textContent = translate("adminStoragePercent", {
    percent: formattedPercent
  });

  const progress = document.getElementById("adminStorageProgress");
  const progressPercent = Math.min(percent, 100);
  progress.style.width = `${progressPercent}%`;
  progress.setAttribute("aria-valuenow", String(Math.round(progressPercent)));
  progress.classList.toggle("is-warning", percent >= 80);
  const warning = document.getElementById("adminStorageWarning");
  warning.hidden = percent < 80;
  warning.textContent = percent >= 80
    ? translate("adminStorageWarning", { percent: formattedPercent })
    : "";
  document.getElementById("adminStorageUpdated").textContent = translate("adminStorageUpdated", {
    date: new Intl.DateTimeFormat(getStockLocale(), {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date())
  });

  adminStorageBucketList.replaceChildren();
  const buckets = usage.buckets
    .filter((bucket) => bucket && typeof bucket.name === "string")
    .map((bucket) => {
      const size = Number(bucket.used_bytes);
      if (!Number.isSafeInteger(size) || size < 0) {
        throw new Error("The storage usage response contains an invalid bucket size");
      }
      return { name: bucket.name, usedBytes: size };
    })
    .sort((left, right) => right.usedBytes - left.usedBytes);
  adminStorageBucketsEmpty.hidden = buckets.length > 0;
  buckets.forEach((bucket) => {
    const entry = document.createElement("article");
    entry.className = "admin-storage-bucket";
    const name = document.createElement("strong");
    name.textContent = bucket.name;
    const size = document.createElement("span");
    size.textContent = formatAdminStorageBytes(bucket.usedBytes);
    entry.append(name, size);
    adminStorageBucketList.append(entry);
  });
}

async function loadAdminStorageUsage() {
  const requestId = ++adminStorageRequestId;
  adminStorageRefresh.disabled = true;
  adminStorageStatus.className = "admin-feedback-status";
  adminStorageStatus.textContent = translate("adminStorageLoading");
  try {
    const settings = getInventorySupabaseSettings();
    if (!settings) throw new Error("Supabase is not configured");
    const context = await getAdminDashboardContext();
    const response = await fetch(`${settings.projectUrl}/functions/v1/admin-storage-usage`, {
      headers: {
        apikey: settings.publishableKey,
        Authorization: `Bearer ${context.accessToken}`
      }
    });
    if (!response.ok) {
      throw new Error(`Storage usage request failed with HTTP ${response.status}: ${await response.text()}`);
    }
    const usage = await response.json();
    if (requestId !== adminStorageRequestId || adminFeedbackDashboard.hidden) return;
    renderAdminStorageUsage(usage);
    adminStorageStatus.className = "admin-feedback-status";
    adminStorageStatus.textContent = "";
  } catch (error) {
    if (requestId !== adminStorageRequestId || adminFeedbackDashboard.hidden) return;
    handleAdminFeedbackRequestError(error, adminStorageStatus, "adminStorageError");
  } finally {
    if (requestId === adminStorageRequestId) adminStorageRefresh.disabled = false;
  }
}

async function openAdminFeedbackDashboard() {
  setSidebarUserMenuOpen(false);
  if (currentUserRole !== "admin" || !adminSession) {
    roleStatus.textContent = translate("adminFeedbackDenied");
    if (!roleDialog.open) roleDialog.showModal();
    return;
  }

  if (!adminFeedbackDashboardReturnState) {
    adminFeedbackDashboardReturnState = Array.from(
      document.querySelectorAll(".tool-panel")
    )
      .filter((panel) => panel !== adminFeedbackDashboard)
      .map((panel) => ({ panel, hidden: panel.hidden }));
  }
  adminFeedbackDashboardReturnState.forEach(({ panel }) => {
    panel.hidden = true;
  });
  adminFeedbackDashboard.hidden = false;
  calculatorLayout.classList.add("admin-dashboard-active");
  adminFeedbackIdentity.textContent = adminSession.user?.email || "";
  showAdminFeedbackView("overview");
}

function showAdminFeedbackStatus(element, messageKey, kind) {
  element.className = `admin-feedback-status${kind ? ` is-${kind}` : ""}`;
  element.textContent = messageKey ? translate(messageKey) : "";
}

function setAdminFeedbackStat(id, value) {
  document.getElementById(id).textContent = new Intl.NumberFormat(
    { km: "km-KH", en: "en-US", zh: "zh-CN" }[currentLanguage]
  ).format(Number(value) || 0);
}

function renderAdminFeedbackActivity(rows) {
  adminFeedbackActivityList.replaceChildren();
  if (!rows.length) {
    showAdminFeedbackStatus(adminFeedbackActivityStatus, "adminFeedbackNoActivity");
    return;
  }
  showAdminFeedbackStatus(adminFeedbackActivityStatus, "");
  rows.forEach((row) => {
    const entry = document.createElement("article");
    entry.className = "admin-feedback-activity-entry";
    const content = document.createElement("div");
    content.className = "admin-feedback-activity-copy";
    const action = document.createElement("strong");
    const actionKey = {
      status_changed: "adminFeedbackActivityStatusChanged",
      reply_changed: "adminFeedbackActivityReplyChanged",
      status_and_reply_changed: "adminFeedbackActivityBothChanged"
    }[row.action] || "adminFeedbackActivityStatusChanged";
    action.textContent = translate(actionKey);
    const details = document.createElement("p");
    if (row.status_before !== row.status_after) {
      details.textContent = translate("adminFeedbackActivityStatus", {
        status: `${getFeedbackStatusLabel(row.status_before)} → ${getFeedbackStatusLabel(row.status_after)}`
      });
    } else {
      details.textContent = translate("adminFeedbackActivityReply");
    }
    content.append(action, details);
    const date = document.createElement("time");
    date.dateTime = row.created_at;
    date.textContent = getFeedbackDate(row.created_at);
    entry.append(content, date);
    adminFeedbackActivityList.append(entry);
  });
}

async function loadAdminFeedbackOverview() {
  const requestId = ++adminFeedbackRequestId;
  showAdminFeedbackStatus(adminFeedbackOverviewStatus, "adminFeedbackLoading");
  showAdminFeedbackStatus(adminFeedbackActivityStatus, "adminFeedbackActivityLoading");
  adminFeedbackActivityList.replaceChildren();
  try {
    const context = await getAdminDashboardContext();
    adminFeedbackIdentity.textContent = context.email;
    const [overviewResult, activityResult] = await Promise.allSettled([
      feedbackApiRequest("/rest/v1/rpc/admin_feedback_overview", context, {
        method: "POST",
        body: {}
      }),
      feedbackApiRequest(
        "/rest/v1/feedback_admin_audit_log?select=id,feedback_id,action,status_before,status_after,reply_changed,created_at&order=created_at.desc&limit=8",
        context,
        {}
      )
    ]);
    if (requestId !== adminFeedbackRequestId || adminFeedbackDashboard.hidden) return;
    if (overviewResult.status === "rejected") throw overviewResult.reason;

    const overview = Array.isArray(overviewResult.value)
      ? overviewResult.value[0]
      : overviewResult.value;
    if (!overview) throw new Error("The feedback overview response was empty");
    setAdminFeedbackStat("adminFeedbackTotal", overview.total_feedback);
    setAdminFeedbackStat("adminFeedbackPending", overview.pending_count);
    setAdminFeedbackStat("adminFeedbackReviewing", overview.reviewing_count);
    setAdminFeedbackStat("adminFeedbackResolved", overview.resolved_count);
    setAdminFeedbackStat("adminFeedbackRejected", overview.rejected_count);
    setAdminFeedbackStat("adminFeedbackUrgent", overview.urgent_count);
    showAdminFeedbackStatus(adminFeedbackOverviewStatus, "");

    if (activityResult.status === "fulfilled") {
      renderAdminFeedbackActivity(Array.isArray(activityResult.value) ? activityResult.value : []);
    } else {
      console.error("Could not load the feedback audit history.", activityResult.reason);
      showAdminFeedbackStatus(adminFeedbackActivityStatus, "adminFeedbackActivityError", "error");
    }
  } catch (error) {
    if (requestId !== adminFeedbackRequestId || adminFeedbackDashboard.hidden) return;
    handleAdminFeedbackRequestError(error, adminFeedbackOverviewStatus);
  }
}

function renderAdminFeedbackRows() {
  adminFeedbackRecordList.replaceChildren();
  const pageCount = Math.max(1, Math.ceil(adminFeedbackTotalCount / adminFeedbackPageSize));
  adminFeedbackPagination.hidden = adminFeedbackTotalCount <= adminFeedbackPageSize;
  adminFeedbackPageStatus.textContent = translate("adminFeedbackPageStatus", {
    page: String(adminFeedbackCurrentPage),
    pages: String(pageCount)
  });
  document.getElementById("adminFeedbackPrevious").disabled = adminFeedbackCurrentPage <= 1;
  document.getElementById("adminFeedbackNext").disabled = adminFeedbackCurrentPage >= pageCount;

  if (!adminFeedbackRows.length) {
    const hasFilters = Boolean(
      adminFeedbackSearch.value.trim() ||
      adminFeedbackCategory.value ||
      adminFeedbackPriority.value ||
      adminFeedbackStatus.value
    );
    showAdminFeedbackStatus(
      adminFeedbackListStatus,
      hasFilters ? "adminFeedbackNoResults" : "adminFeedbackEmpty"
    );
    return;
  }

  showAdminFeedbackStatus(adminFeedbackListStatus, "");
  adminFeedbackRows.forEach((row) => {
    const entry = document.createElement("article");
    entry.className = "admin-feedback-record";
    entry.setAttribute("role", "listitem");
    const openButton = document.createElement("button");
    openButton.type = "button";
    openButton.className = "admin-feedback-record-open";
    openButton.dataset.adminFeedbackOpen = row.id;

    const heading = document.createElement("span");
    heading.className = "admin-feedback-record-heading";
    const subject = document.createElement("strong");
    subject.textContent = row.subject;
    const badges = document.createElement("span");
    badges.className = "admin-feedback-record-badges";
    badges.append(createFeedbackStatusBadge(row.status));
    const priority = document.createElement("span");
    priority.className = `admin-feedback-priority is-${String(row.priority).toLowerCase()}`;
    priority.textContent = translate(`feedbackPriority${row.priority}`);
    badges.append(priority);
    heading.append(subject, badges);

    const message = document.createElement("span");
    message.className = "admin-feedback-record-message";
    message.textContent = row.message;
    const metadata = document.createElement("span");
    metadata.className = "admin-feedback-record-meta";
    const submitter = getAdminFeedbackSubmitter(row);
    metadata.textContent = [
      submitter,
      getFeedbackCategoryLabel(row.category),
      getFeedbackDate(row.created_at)
    ].join(" · ");
    openButton.append(heading, message, metadata);
    entry.append(openButton);
    adminFeedbackRecordList.append(entry);
  });
}

function getAdminFeedbackSubmitter(record) {
  const name = String(record.submitter_name || "").trim();
  const email = String(record.submitter_email || "").trim();
  if (name && email) return `${name} (${email})`;
  return name || email || translate("adminFeedbackEmailUnavailable");
}

async function loadAdminFeedbackPage() {
  const requestId = ++adminFeedbackRequestId;
  adminFeedbackCurrentPage = Math.max(1, adminFeedbackCurrentPage);
  adminFeedbackRows = [];
  adminFeedbackRecordList.replaceChildren();
  adminFeedbackPagination.hidden = true;
  showAdminFeedbackStatus(adminFeedbackListStatus, "adminFeedbackLoading");
  try {
    const context = await getAdminDashboardContext();
    adminFeedbackIdentity.textContent = context.email;
    const result = await feedbackApiRequest("/rest/v1/rpc/admin_feedback_page", context, {
      method: "POST",
      body: {
        p_search: adminFeedbackSearch.value.trim(),
        p_category: adminFeedbackCategory.value || null,
        p_priority: adminFeedbackPriority.value || null,
        p_status: adminFeedbackStatus.value || null,
        p_sort: adminFeedbackSort.value,
        p_page: adminFeedbackCurrentPage,
        p_page_size: adminFeedbackPageSize
      }
    });
    if (requestId !== adminFeedbackRequestId || adminFeedbackDashboard.hidden) return;
    adminFeedbackRows = Array.isArray(result) ? result : [];
    adminFeedbackTotalCount = adminFeedbackRows.length
      ? Number(adminFeedbackRows[0].total_count) || 0
      : 0;
    renderAdminFeedbackRows();
  } catch (error) {
    if (requestId !== adminFeedbackRequestId || adminFeedbackDashboard.hidden) return;
    handleAdminFeedbackRequestError(error, adminFeedbackListStatus);
  }
}

async function setAdminFeedbackAttachmentLink(link, path) {
  try {
    const context = await getAdminDashboardContext();
    const encodedPath = path.split("/").map(encodeURIComponent).join("/");
    const result = await feedbackApiRequest(
      `/storage/v1/object/sign/feedback-attachments/${encodedPath}`,
      context,
      { method: "POST", body: { expiresIn: 300 } }
    );
    if (!result || !result.signedURL) throw new Error("Storage did not return a signed URL");
    const signedPath = result.signedURL.replace(/^\/+/, "").replace(/^storage\/v1\//, "");
    const settings = getInventorySupabaseSettings();
    link.href = `${settings.projectUrl}/storage/v1/${signedPath}`;
    link.textContent = translate("feedbackAttachmentOpen");
    link.removeAttribute("aria-disabled");
  } catch (error) {
    console.error("Could not create the administrator feedback attachment URL.", error);
    link.textContent = translate("feedbackAttachmentError");
  }
}

function appendAdminFeedbackField(container, labelKey, value) {
  const field = document.createElement("div");
  field.className = "admin-feedback-detail-field";
  const label = document.createElement("span");
  label.className = "admin-feedback-detail-label";
  label.textContent = translate(labelKey);
  const content = document.createElement("span");
  content.className = "admin-feedback-detail-value";
  content.textContent = value;
  field.append(label, content);
  container.append(field);
}

function renderAdminFeedbackDetail() {
  const record = adminFeedbackSelectedRecord;
  if (!record) return;
  adminFeedbackDetailContent.replaceChildren();
  const card = document.createElement("article");
  card.className = "admin-feedback-detail-card";

  const heading = document.createElement("div");
  heading.className = "admin-feedback-detail-heading";
  const title = document.createElement("h2");
  title.textContent = record.subject;
  const badges = document.createElement("div");
  badges.className = "admin-feedback-record-badges";
  badges.append(createFeedbackStatusBadge(record.status));
  const priorityBadge = document.createElement("span");
  priorityBadge.className = `admin-feedback-priority is-${String(record.priority).toLowerCase()}`;
  priorityBadge.textContent = translate(`feedbackPriority${record.priority}`);
  badges.append(priorityBadge);
  heading.append(title, badges);

  const metadata = document.createElement("div");
  metadata.className = "admin-feedback-detail-metadata";
  appendAdminFeedbackField(
    metadata,
    "adminFeedbackSubmitter",
    getAdminFeedbackSubmitter(record)
  );
  appendAdminFeedbackField(metadata, "feedbackDateLabel", getFeedbackDate(record.created_at));
  appendAdminFeedbackField(metadata, "feedbackCategoryLabel", getFeedbackCategoryLabel(record.category));
  card.append(heading, metadata);

  const messagePanel = document.createElement("section");
  messagePanel.className = "admin-feedback-message-panel";
  const messageTitle = document.createElement("h3");
  messageTitle.textContent = translate("feedbackMessageLabel");
  const message = document.createElement("p");
  message.textContent = record.message;
  messagePanel.append(messageTitle, message);
  card.append(messagePanel);

  if (record.attachment_path) {
    const attachment = document.createElement("a");
    attachment.className = "feedback-attachment-link";
    attachment.textContent = translate("feedbackAttachmentLoading");
    attachment.setAttribute("aria-disabled", "true");
    attachment.target = "_blank";
    attachment.rel = "noopener noreferrer";
    card.append(attachment);
    void setAdminFeedbackAttachmentLink(attachment, record.attachment_path);
  }

  const currentReply = document.createElement("section");
  currentReply.className = "feedback-admin-reply";
  const currentReplyTitle = document.createElement("h3");
  currentReplyTitle.textContent = translate("adminFeedbackCurrentReply");
  const currentReplyText = document.createElement("p");
  currentReplyText.textContent = record.admin_reply || translate("adminFeedbackNoReply");
  currentReply.append(currentReplyTitle, currentReplyText);
  if (record.replied_at) {
    const replyDate = document.createElement("small");
    replyDate.textContent = `${translate("feedbackReplyDateLabel")}: ${getFeedbackDate(record.replied_at)}`;
    currentReply.append(replyDate);
  }
  card.append(currentReply);

  const replyHistory = document.createElement("section");
  replyHistory.className = "admin-feedback-reply-history";
  const replyHistoryHeading = document.createElement("h3");
  replyHistoryHeading.textContent = translate("adminFeedbackReplyHistory");
  const replyHistoryStatus = document.createElement("p");
  replyHistoryStatus.className = "admin-feedback-reply-history-status";
  replyHistoryStatus.textContent = translate("adminFeedbackReplyHistoryLoading");
  const replyHistoryList = document.createElement("div");
  replyHistoryList.className = "admin-feedback-reply-history-list";
  replyHistory.append(replyHistoryHeading, replyHistoryStatus, replyHistoryList);
  card.append(replyHistory);

  const actions = document.createElement("div");
  actions.className = "admin-feedback-actions-grid";
  const statusForm = document.createElement("form");
  statusForm.className = "admin-feedback-action-card";
  const statusLabel = document.createElement("label");
  statusLabel.className = "field";
  const statusLabelText = document.createElement("span");
  statusLabelText.textContent = translate("adminFeedbackChangeStatus");
  const statusSelect = document.createElement("select");
  statusSelect.required = true;
  ["pending", "reviewing", "resolved", "rejected"].forEach((status) => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = getFeedbackStatusLabel(status);
    statusSelect.append(option);
  });
  statusSelect.value = record.status;
  statusLabel.append(statusLabelText, statusSelect);
  const statusButton = document.createElement("button");
  statusButton.className = "primary-button";
  statusButton.type = "submit";
  statusButton.textContent = translate("adminFeedbackSaveStatus");
  statusButton.disabled = true;
  statusSelect.addEventListener("change", () => {
    statusButton.disabled = statusSelect.value === record.status || adminFeedbackActionInProgress;
  });
  statusForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (statusSelect.value !== record.status) {
      queueAdminFeedbackAction({ type: "status", value: statusSelect.value });
    }
  });
  statusForm.append(statusLabel, statusButton);

  const replyForm = document.createElement("form");
  replyForm.className = "admin-feedback-action-card";
  const replyLabel = document.createElement("label");
  replyLabel.className = "field";
  const replyLabelText = document.createElement("span");
  replyLabelText.textContent = translate("adminFeedbackReplyHeading");
  const replyInput = document.createElement("textarea");
  replyInput.rows = 5;
  replyInput.maxLength = 4000;
  replyInput.required = true;
  replyInput.placeholder = translate("adminFeedbackReplyPlaceholder");
  replyInput.value = record.admin_reply || "";
  replyLabel.append(replyLabelText, replyInput);
  const replyStatusLabel = document.createElement("label");
  replyStatusLabel.className = "field";
  const replyStatusLabelText = document.createElement("span");
  replyStatusLabelText.textContent = translate("adminFeedbackReplyStatusLabel");
  const replyStatusSelect = document.createElement("select");
  replyStatusSelect.required = true;
  ["pending", "reviewing", "resolved", "rejected"].forEach((status) => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = getFeedbackStatusLabel(status);
    replyStatusSelect.append(option);
  });
  replyStatusSelect.value = record.status;
  replyStatusLabel.append(replyStatusLabelText, replyStatusSelect);
  const replyButton = document.createElement("button");
  replyButton.className = "primary-button";
  replyButton.type = "submit";
  replyButton.textContent = translate("adminFeedbackSendReply");
  replyButton.disabled = !replyInput.value.trim() || adminFeedbackActionInProgress;
  replyInput.addEventListener("input", () => {
    replyButton.disabled = !replyInput.value.trim()
      || replyInput.value.trim() === (record.admin_reply || "")
      || adminFeedbackActionInProgress;
  });
  replyForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const reply = replyInput.value.trim();
    if (reply && reply !== (record.admin_reply || "")) {
      queueAdminFeedbackAction({
        type: "reply",
        value: reply,
        status: replyStatusSelect.value
      });
    }
  });
  replyForm.append(replyLabel, replyStatusLabel, replyButton);
  actions.append(statusForm, replyForm);
  card.append(actions);
  adminFeedbackDetailContent.append(card);
  void loadAdminFeedbackReplyHistory(record, replyHistoryStatus, replyHistoryList);
}

async function loadAdminFeedbackReplyHistory(record, statusElement, listElement) {
  try {
    const context = await getAdminDashboardContext();
    const query = new URLSearchParams({
      select: "id,reply,replied_at",
      feedback_id: `eq.${record.id}`,
      order: "replied_at.desc"
    });
    const rows = await feedbackApiRequest(
      `/rest/v1/feedback_reply_history?${query.toString()}`,
      context,
      {}
    );
    if (!listElement.isConnected || adminFeedbackSelectedRecord?.id !== record.id) return;
    listElement.replaceChildren();
    if (!Array.isArray(rows)) {
      throw new Error("Supabase returned an invalid feedback reply history response");
    }
    if (!rows.length) {
      statusElement.textContent = translate("adminFeedbackReplyHistoryEmpty");
      return;
    }

    rows.forEach((reply) => {
      const entry = document.createElement("article");
      entry.className = "admin-feedback-reply-history-entry";
      const text = document.createElement("p");
      text.textContent = reply.reply;
      const date = document.createElement("time");
      date.dateTime = reply.replied_at;
      date.textContent = `${translate("feedbackReplyDateLabel")}: ${getFeedbackDate(reply.replied_at)}`;
      entry.append(text, date);
      listElement.append(entry);
    });
    statusElement.textContent = "";
  } catch (error) {
    console.error("Could not load administrator feedback reply history.", error);
    if (listElement.isConnected && adminFeedbackSelectedRecord?.id === record.id) {
      statusElement.textContent = translate("adminFeedbackReplyHistoryError");
      statusElement.classList.add("is-error");
    }
  }
}

function openAdminFeedbackRecord(id) {
  const record = adminFeedbackRows.find((candidate) => candidate.id === id);
  if (!record) return;
  adminFeedbackSelectedRecord = record;
  showAdminFeedbackStatus(adminFeedbackDetailStatus, "");
  showAdminFeedbackView("detail");
}

function queueAdminFeedbackAction(action) {
  if (!adminFeedbackSelectedRecord || adminFeedbackActionInProgress) return;
  adminFeedbackPendingAction = action;
  adminFeedbackConfirmMessage.textContent = action.type === "reply"
    ? translate(
      action.status !== adminFeedbackSelectedRecord.status
        ? "adminFeedbackConfirmReplyWithStatus"
        : "adminFeedbackConfirmReply",
      action.status !== adminFeedbackSelectedRecord.status
        ? { status: getFeedbackStatusLabel(action.status) }
        : {}
    )
    : translate("adminFeedbackConfirmStatus", {
      status: getFeedbackStatusLabel(action.value)
    });
  adminFeedbackConfirmDialog.showModal();
}

async function applyAdminFeedbackAction(action) {
  if (!adminFeedbackSelectedRecord || adminFeedbackActionInProgress) return;
  const record = adminFeedbackSelectedRecord;
  adminFeedbackActionInProgress = true;
  adminFeedbackConfirmAccept.disabled = true;
  showAdminFeedbackStatus(adminFeedbackDetailStatus, "adminFeedbackLoading");
  try {
    const context = await getAdminDashboardContext();
    const update = action.type === "status"
      ? { status: action.value }
      : {
        admin_reply: action.value,
        ...(action.status && action.status !== record.status ? { status: action.status } : {})
      };
    const query = new URLSearchParams({
      id: `eq.${record.id}`,
      select: "id,subject,category,message,priority,status,admin_reply,replied_at,created_at,updated_at,attachment_path"
    });
    const refreshedRows = await feedbackApiRequest(
      `/rest/v1/feedback_submissions?${query.toString()}`,
      context,
      { method: "PATCH", body: update, prefer: "return=representation" }
    );
    if (!Array.isArray(refreshedRows) || !refreshedRows.length) {
      throw new Error("The updated feedback could not be reloaded");
    }
    adminFeedbackSelectedRecord = {
      ...refreshedRows[0],
      submitter_email: record.submitter_email,
      submitter_name: record.submitter_name
    };
    renderAdminFeedbackDetail();
    await loadAdminFeedbackPage();
    await loadAdminFeedbackOverview();
    showAdminFeedbackStatus(
      adminFeedbackDetailStatus,
      action.type === "status" ? "adminFeedbackStatusSaved" : "adminFeedbackReplySaved",
      "success"
    );
  } catch (error) {
    handleAdminFeedbackRequestError(error, adminFeedbackDetailStatus);
    if (!adminFeedbackDashboard.hidden) {
      showAdminFeedbackStatus(adminFeedbackDetailStatus, "adminFeedbackActionError", "error");
    }
  } finally {
    adminFeedbackActionInProgress = false;
    adminFeedbackConfirmAccept.disabled = false;
    if (adminFeedbackSelectedRecord && adminFeedbackDashboardView === "detail") {
      renderAdminFeedbackDetail();
    }
  }
}

function updateFeedbackCharacterCount() {
  document.getElementById("feedbackCharacterCount").textContent =
    `${feedbackMessage.value.length} / 4000`;
}

function validateFeedbackScreenshot(file) {
  if (!file) return "";
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    return "feedbackScreenshotTypeError";
  }
  if (file.size > 5 * 1024 * 1024) return "feedbackScreenshotSizeError";
  return "";
}

async function uploadFeedbackScreenshot(file, path, context) {
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  return feedbackApiRequest(
    `/storage/v1/object/feedback-attachments/${encodedPath}`,
    context,
    { method: "POST", body: file, upsert: false }
  );
}

async function removeFeedbackScreenshot(path, context) {
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  return feedbackApiRequest(
    `/storage/v1/object/feedback-attachments/${encodedPath}`,
    context,
    { method: "DELETE" }
  );
}

async function submitFeedback(event) {
  event.preventDefault();
  if (feedbackIsSubmitting || !feedbackForm.reportValidity()) return;

  const nameInput = feedbackName;
  const subjectInput = document.getElementById("feedbackSubject");
  if (!nameInput.value.trim()) {
    nameInput.setCustomValidity(translate("feedbackRequiredText"));
    nameInput.reportValidity();
    nameInput.setCustomValidity("");
    return;
  }
  if (!subjectInput.value.trim()) {
    subjectInput.setCustomValidity(translate("feedbackRequiredText"));
    subjectInput.reportValidity();
    subjectInput.setCustomValidity("");
    return;
  }
  if (!feedbackMessage.value.trim()) {
    feedbackMessage.setCustomValidity(translate("feedbackRequiredText"));
    feedbackMessage.reportValidity();
    feedbackMessage.setCustomValidity("");
    return;
  }

  const file = feedbackScreenshot.files[0] || null;
  const fileError = validateFeedbackScreenshot(file);
  if (fileError) {
    setFeedbackStatus(feedbackStatus, fileError, "error");
    return;
  }

  feedbackIsSubmitting = true;
  sendFeedbackButton.disabled = true;
  setFeedbackStatus(feedbackStatus, "feedbackSubmitLoading", "");
  let uploadedPath = "";
  let context;
  let emailNotificationFailed = false;
  try {
    const submission = {
      submitter_name: nameInput.value.trim(),
      subject: document.getElementById("feedbackSubject").value.trim(),
      category: document.getElementById("feedbackCategory").value,
      priority: document.getElementById("feedbackPriority").value,
      message: feedbackMessage.value.trim()
    };

    context = await getFeedbackAuthContext().catch(() => null);
    if (context) {
      if (!window.crypto || typeof window.crypto.randomUUID !== "function") {
        throw new Error("Secure random UUID generation is not available");
      }
      submission.id = window.crypto.randomUUID();
      submission.attachment_path = null;
      if (file) {
        const extension = file.type === "image/jpeg" ? "jpg" : file.type.slice("image/".length);
        submission.attachment_path = `${context.userId}/${submission.id}/screenshot.${extension}`;
        uploadedPath = submission.attachment_path;
        await uploadFeedbackScreenshot(file, submission.attachment_path, context);
      }
      await feedbackApiRequest("/rest/v1/feedback_submissions", context, {
        method: "POST",
        prefer: "return=minimal",
        body: [submission]
      });
      uploadedPath = "";
      try {
        await notifyFeedbackAdministrator(submission, context);
      } catch (error) {
        console.error("Feedback was saved, but its administrator notification failed.", error);
        emailNotificationFailed = true;
      }
    } else {
      const result = await submitPublicFeedback(submission, file);
      emailNotificationFailed = !result.email_sent;
    }

    feedbackForm.reset();
    updateFeedbackCharacterCount();
    setFeedbackStatus(
      feedbackStatus,
      emailNotificationFailed ? "feedbackEmailWarning" : "feedbackSuccess",
      emailNotificationFailed ? "warning" : "success"
    );
    if (feedbackActiveView === "history") void loadFeedbackHistory();
  } catch (error) {
    console.error("Could not submit feedback.", error);
    if (uploadedPath && context) {
      try {
        await removeFeedbackScreenshot(uploadedPath, context);
      } catch (cleanupError) {
        console.error("Could not remove an unlinked feedback screenshot.", cleanupError);
      }
    }
    const statusKey = error instanceof Error && error.message.includes("HTTP 429")
      ? "feedbackRateLimited"
      : "feedbackError";
    setFeedbackStatus(feedbackStatus, statusKey, "error");
  } finally {
    feedbackIsSubmitting = false;
    sendFeedbackButton.disabled = false;
  }
}

function renderInventoryReports() {
  const query = inventorySearch.value.trim().toLocaleLowerCase();
  const canManageReports = currentUserRole === "admin";
  const visibleReports = inventoryReports.filter((report) =>
    [
      report.barcode,
      report.description,
      report.category,
      report.brand,
      report.quantity,
      report.reason,
      report.solution,
      report.created_at
    ].some((value) => String(value ?? "").toLocaleLowerCase().includes(query))
  );
  const fragment = document.createDocumentFragment();
  visibleReports.forEach((report) => {
    const row = document.createElement("tr");
    const savedAt = new Date(report.created_at);
    const dateText = Number.isNaN(savedAt.getTime())
      ? String(report.created_at || "")
      : savedAt.toLocaleString(currentLanguage === "km" ? "km-KH" : currentLanguage);
    [
      dateText,
      report.barcode,
      report.description,
      report.category,
      report.brand,
      report.quantity,
      report.reason,
      report.solution
    ].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = String(value ?? "");
      row.appendChild(cell);
    });
    if (canManageReports) {
      const actionsCell = document.createElement("td");
      const actions = document.createElement("div");
      actions.className = "inventory-report-actions";
      const editButton = document.createElement("button");
      editButton.className = "secondary-button";
      editButton.type = "button";
      editButton.dataset.inventoryReportAction = "edit";
      editButton.dataset.inventoryReportId = report.id;
      editButton.setAttribute("aria-label", `${translate("inventoryEdit")}: ${report.description}`);
      editButton.textContent = translate("inventoryEdit");
      editButton.disabled = inventoryReportSaveInProgress;
      const deleteButton = document.createElement("button");
      deleteButton.className = "company-condition-action company-condition-delete";
      deleteButton.type = "button";
      deleteButton.dataset.inventoryReportAction = "delete";
      deleteButton.dataset.inventoryReportId = report.id;
      deleteButton.setAttribute("aria-label", `${translate("inventoryDelete")}: ${report.description}`);
      deleteButton.textContent = translate("inventoryDelete");
      deleteButton.disabled = inventoryReportSaveInProgress;
      actions.append(editButton, deleteButton);
      actionsCell.append(actions);
      row.append(actionsCell);
    }
    fragment.appendChild(row);
  });
  if (!visibleReports.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = canManageReports ? 9 : 8;
    cell.textContent = translate(inventoryReports.length ? "inventoryNoSearchResults" : "inventoryNoReports");
    row.appendChild(cell);
    fragment.appendChild(row);
  }
  inventoryReportsActionsHeader.hidden = !canManageReports;
  inventoryReportsRows.replaceChildren(fragment);
}

function loadInventoryScannerLibrary() {
  if (typeof window.Html5Qrcode === "function" && window.Html5QrcodeSupportedFormats) {
    return Promise.resolve();
  }
  if (!inventoryScannerLibraryPromise) {
    inventoryScannerLibraryPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js";
      script.onload = resolve;
      script.onerror = () => reject(new Error("Could not load the barcode scanner library."));
      document.head.appendChild(script);
    }).catch((error) => {
      inventoryScannerLibraryPromise = null;
      throw error;
    });
  }
  return inventoryScannerLibraryPromise;
}

async function loadInventoryCatalogOverrides(forceRefresh = false) {
  if (forceRefresh) inventoryCatalogOverridesPromise = null;
  if (!inventoryCatalogOverridesPromise) {
    const settings = getInventorySupabaseSettings();
    if (!settings) throw new Error("Supabase is not configured");
    const url = new URL(`${settings.projectUrl}/rest/v1/${inventoryCatalogStorageKey}`);
    url.searchParams.set("select", "code,description,category,brand,cost,price,is_deleted");
    inventoryCatalogOverridesPromise = (async () => {
      let response = await fetch(url, {
        headers: { apikey: settings.publishableKey }
      });
      if (!response.ok) {
        const errorText = await response.text();
        if (/PGRST204|42703|Could not find the .*cost.*column|Could not find the .*price.*column|column .*cost|column .*price/i.test(errorText)) {
          url.searchParams.set("select", "code,description,category,brand,is_deleted");
          response = await fetch(url, {
            headers: { apikey: settings.publishableKey }
          });
        } else {
          throw new Error(`Could not load catalog overrides: ${response.status} ${errorText}`);
        }
      }
      if (!response.ok) {
        throw new Error(`Could not load catalog overrides: ${response.status} ${await response.text()}`);
      }
      const rows = await response.json();
      if (!Array.isArray(rows)) throw new Error("Supabase returned an invalid catalog response");
      const overrides = new Map();
      rows.forEach((row) => {
        if (
          !row || typeof row.code !== "string" || !row.code.trim()
          || typeof row.description !== "string"
          || typeof row.category !== "string"
          || typeof row.brand !== "string"
          || typeof row.is_deleted !== "boolean"
        ) {
          throw new Error("Supabase returned an invalid catalog entry");
        }
        overrides.set(row.code, {
          description: row.description,
          category: row.category,
          brand: row.brand,
          cost: Number(row.cost) || 0,
          price: Number(row.price) || 0,
          isDeleted: row.is_deleted
        });
      });
      inventoryCatalogOverrides = overrides;
      inventoryCatalogOverridesLoadError = false;
      inventoryCatalogSyncErrorKey = "";
      return overrides;
    })().catch((error) => {
      inventoryCatalogOverridesPromise = null;
      throw error;
    });
  }
  return inventoryCatalogOverridesPromise;
}

async function loadInventoryProductCatalog(refreshOverrides = false) {
  if (!inventoryProductCatalogPromise) {
    inventoryProductCatalogPromise = fetch("./product-catalog.json?v=report68-full-catalog")
      .then((response) => {
        if (!response.ok) throw new Error(`Product catalog request failed: ${response.status}`);
        return response.json();
      })
      .catch((error) => {
        inventoryProductCatalogPromise = null;
        throw error;
      });
  }
  const catalog = await inventoryProductCatalogPromise;
  if (refreshOverrides || !inventoryCatalogOverridesLoadError) {
    try {
      await loadInventoryCatalogOverrides(refreshOverrides);
    } catch (error) {
      inventoryCatalogOverridesLoadError = true;
      inventoryCatalogOverrides = new Map();
      const errorMessage = String(error);
      inventoryCatalogSyncErrorKey = /PGRST205|Could not find the table/i.test(errorMessage)
        ? "inventoryCatalogMigrationRequired"
        : /PGRST204|Could not find the .*column/i.test(errorMessage)
          ? "inventoryCatalogDeleteMigrationRequired"
          : "inventoryCatalogSyncError";
      console.error("Could not load shared catalog changes.", error);
    }
  }
  inventoryCatalogSyncStatus.textContent = inventoryCatalogOverridesLoadError
    ? translate(inventoryCatalogSyncErrorKey)
    : "";
  const mergedCatalog = { ...catalog };
  inventoryCatalogOverrides.forEach((entry, code) => {
    if (entry.isDeleted) {
      delete mergedCatalog[code];
      return;
    }
    Object.defineProperty(mergedCatalog, code, {
      value: [entry.description, entry.category, entry.brand, entry.cost, entry.price],
      enumerable: true,
      configurable: true,
      writable: true
    });
  });
  return mergedCatalog;
}

function formatCatalogMoney(value) {
  return `$${(Number(value) || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function createInventoryCatalogEntries(catalog) {
  return Object.entries(catalog).map(([code, product]) => {
    if (!Array.isArray(product) || product.length < 3) {
      throw new Error(`Product catalog entry is incomplete for code ${code}.`);
    }
    const [description, category, brand, cost = 0, price = 0] = product;
    return {
      code,
      description,
      category,
      brand,
      cost: Number(cost) || 0,
      price: Number(price) || 0,
      searchText: `${code} ${description} ${category} ${brand}`.toLocaleLowerCase()
    };
  });
}

function updateInventoryCatalogStatsAndFilters() {
  const categories = new Set();
  const brands = new Set();
  inventoryCatalogEntries.forEach((entry) => {
    if (entry.category) categories.add(entry.category.trim());
    if (entry.brand) brands.add(entry.brand.trim());
  });

  inventoryCatalogStatProducts.textContent = inventoryCatalogEntries.length.toLocaleString();
  inventoryCatalogStatCategories.textContent = categories.size.toLocaleString();
  inventoryCatalogStatBrands.textContent = brands.size.toLocaleString();

  const selectedCategory = inventoryCatalogCategoryFilter.value;
  const selectedBrand = inventoryCatalogBrandFilter.value;
  inventoryCatalogCategoryFilter.replaceChildren(
    new Option(translate("inventoryCatalogAllCategories"), "")
  );
  Array.from(categories).sort((a, b) => a.localeCompare(b)).forEach((category) => {
    inventoryCatalogCategoryFilter.add(new Option(category, category));
  });
  inventoryCatalogBrandFilter.replaceChildren(
    new Option(translate("inventoryCatalogAllBrands"), "")
  );
  Array.from(brands).sort((a, b) => a.localeCompare(b)).forEach((brand) => {
    inventoryCatalogBrandFilter.add(new Option(brand, brand));
  });
  inventoryCatalogCategoryFilter.value = selectedCategory;
  inventoryCatalogBrandFilter.value = selectedBrand;
}

function renderInventoryCatalog() {
  updateInventoryCatalogStatsAndFilters();
  const query = inventoryCatalogSearch.value.trim().toLocaleLowerCase();
  const category = inventoryCatalogCategoryFilter.value;
  const brand = inventoryCatalogBrandFilter.value;
  const canManageCatalog = currentUserRole === "admin" && !inventoryCatalogOverridesLoadError;
  let filteredEntries = inventoryCatalogEntries.filter((entry) => {
    if (category && entry.category !== category) return false;
    if (brand && entry.brand !== brand) return false;
    return !query || entry.searchText.includes(query);
  });
  filteredEntries = query
    ? filteredEntries
      .sort((first, second) => {
        const firstCode = first.code.toLocaleLowerCase();
        const secondCode = second.code.toLocaleLowerCase();
        const firstDescription = first.description.toLocaleLowerCase();
        const secondDescription = second.description.toLocaleLowerCase();

        const rank = (entryCode, entryDescription) => {
          if (entryCode === query) return 0;
          if (entryCode.startsWith(query)) return 1;
          if (/^\d+$/.test(query) && entryCode.endsWith(query)) return 2;
          if (entryDescription === query) return 3;
          if (entryDescription.startsWith(query)) return 4;
          return 5;
        };
        const rankDifference = rank(firstCode, firstDescription) - rank(secondCode, secondDescription);
        return rankDifference || firstCode.localeCompare(secondCode);
      })
    : filteredEntries;

  const exactEntry = query
    ? filteredEntries.find((entry) => entry.code.toLocaleLowerCase() === query)
    : null;
  if (exactEntry) {
    inventoryCatalogDetailCode.textContent = exactEntry.code;
    inventoryCatalogDetailDescription.textContent = exactEntry.description || "-";
    inventoryCatalogDetailCategory.textContent = exactEntry.category || "-";
    inventoryCatalogDetailBrand.textContent = exactEntry.brand || "-";
    inventoryCatalogDetailCost.textContent = formatCatalogMoney(exactEntry.cost);
    inventoryCatalogDetailPrice.textContent = formatCatalogMoney(exactEntry.price);
    inventoryCatalogDetail.hidden = false;
    inventoryCatalogDetailEdit.hidden = !canManageCatalog;
    inventoryCatalogDetailEdit.onclick = () => openInventoryCatalogEditor(exactEntry);
  } else {
    inventoryCatalogDetail.hidden = true;
    inventoryCatalogDetailEdit.onclick = null;
  }
  const pageCount = Math.max(1, Math.ceil(filteredEntries.length / inventoryCatalogPageSize));
  inventoryCatalogPage = Math.min(inventoryCatalogPage, pageCount - 1);
  const pageStart = inventoryCatalogPage * inventoryCatalogPageSize;
  const pageEntries = filteredEntries.slice(pageStart, pageStart + inventoryCatalogPageSize);
  const catalogShowingCount = document.getElementById("inventoryCatalogShowingCount");
  const catalogFilteredCount = document.getElementById("inventoryCatalogFilteredCount");
  if (catalogShowingCount) {
    catalogShowingCount.textContent = pageEntries.length
      ? `${pageStart + 1} - ${pageStart + pageEntries.length}`
      : "0";
  }
  if (catalogFilteredCount) catalogFilteredCount.textContent = String(filteredEntries.length);

  inventoryCatalogRows.replaceChildren();
  if (!pageEntries.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = canManageCatalog ? 7 : 6;
    cell.textContent = translate("inventoryCatalogNoResults");
    row.append(cell);
    inventoryCatalogRows.append(row);
  } else {
    pageEntries.forEach((entry) => {
      const row = document.createElement("tr");
      row.dataset.catalogCode = entry.code;
      row.style.cursor = "pointer";
      [entry.code, entry.description, entry.category, entry.brand, formatCatalogMoney(entry.cost), formatCatalogMoney(entry.price)].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      if (canManageCatalog) {
        const actionsCell = document.createElement("td");
        const actions = document.createElement("div");
        actions.className = "catalog-artifact-actions-cell";
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.dataset.catalogAction = "edit";
        editButton.dataset.catalogCode = entry.code;
        editButton.textContent = "✎";
        editButton.title = translate("inventoryCatalogEdit");
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.dataset.catalogAction = "delete";
        deleteButton.dataset.catalogCode = entry.code;
        deleteButton.setAttribute(
          "aria-label",
          `${translate("inventoryCatalogDelete")}: ${entry.code}`
        );
        deleteButton.textContent = "♲";
        actions.append(editButton, deleteButton);
        actionsCell.append(actions);
        row.append(actionsCell);
      }
      inventoryCatalogRows.append(row);
    });
  }

  addInventoryCatalogEntryButton.hidden = !canManageCatalog;
  inventoryCatalogActionsHeader.hidden = !canManageCatalog;
  inventoryCatalogSyncStatus.textContent = inventoryCatalogOverridesLoadError
    ? translate(inventoryCatalogSyncErrorKey)
    : "";
  inventoryCatalogStatus.textContent = translate("inventoryCatalogCount", {
    start: String(pageEntries.length ? pageStart + 1 : 0),
    end: String(pageStart + pageEntries.length),
    count: String(filteredEntries.length),
    total: String(inventoryCatalogEntries.length)
  });
  inventoryCatalogPageStatus.textContent =
    `${inventoryCatalogPage + 1} / ${pageCount} · ${inventoryCatalogPageSize} ជួរ/ទំព័រ`;
  inventoryCatalogPreviousButton.disabled = inventoryCatalogPage === 0;
  inventoryCatalogNextButton.disabled = inventoryCatalogPage >= pageCount - 1;
}

async function loadInventoryCatalogView() {
  inventoryCatalogStatus.textContent = translate("inventoryCatalogLoading");
  try {
    const catalog = await loadInventoryProductCatalog(true);
    inventoryCatalogEntries = createInventoryCatalogEntries(catalog);
    inventoryCatalogPage = 0;
    renderInventoryCatalog();
  } catch (error) {
    console.error("Could not load product catalog for the code search view.", error);
    inventoryCatalogStatus.textContent = translate("inventoryCatalogLoadError");
  }
}

function resetInventoryCatalogEditor() {
  inventoryCatalogEditorForm.reset();
  inventoryCatalogEntryBeingEdited = null;
  inventoryCatalogEditorCode.disabled = false;
  inventoryCatalogEditorCost.value = "0";
  inventoryCatalogEditorPrice.value = "0";
  inventoryCatalogEditorTitle.dataset.i18n = "inventoryCatalogAdd";
  inventoryCatalogEditorTitle.textContent = translate("inventoryCatalogAdd");
  inventoryCatalogEditorStatus.textContent = "";
  saveInventoryCatalogEntryButton.disabled = false;
}

function openInventoryCatalogEditor(entry = null) {
  if (
    currentUserRole !== "admin" || inventoryCatalogOverridesLoadError
    || !inventoryCatalogEntries.length
  ) return;
  resetInventoryCatalogEditor();
  inventoryCatalogEntryBeingEdited = entry ? entry.code : null;
  inventoryCatalogEditorTitle.dataset.i18n = entry ? "inventoryCatalogEdit" : "inventoryCatalogAdd";
  inventoryCatalogEditorTitle.textContent = translate(inventoryCatalogEditorTitle.dataset.i18n);
  if (entry) {
    inventoryCatalogEditorCode.value = entry.code;
    inventoryCatalogEditorCode.disabled = true;
    inventoryCatalogEditorDescription.value = entry.description;
    inventoryCatalogEditorCategory.value = entry.category;
    inventoryCatalogEditorBrand.value = entry.brand;
    inventoryCatalogEditorCost.value = entry.cost ?? 0;
    inventoryCatalogEditorPrice.value = entry.price ?? 0;
  }
  inventoryCatalogEditor.showModal();
  (entry ? inventoryCatalogEditorDescription : inventoryCatalogEditorCode).focus();
}

async function saveInventoryCatalogEntry(event) {
  event.preventDefault();
  if (!inventoryCatalogEditorForm.reportValidity() || inventoryCatalogSaveInProgress) return;
  if (
    currentUserRole !== "admin" || !adminSession || !adminSession.user
    || inventoryCatalogOverridesLoadError
  ) {
    inventoryCatalogEditorStatus.textContent = translate("inventoryCatalogSaveError");
    return;
  }

  const code = inventoryCatalogEntryBeingEdited || inventoryCatalogEditorCode.value.trim();
  const description = inventoryCatalogEditorDescription.value.trim();
  const category = inventoryCatalogEditorCategory.value.trim();
  const brand = inventoryCatalogEditorBrand.value.trim();
  const cost = Math.max(0, Number(inventoryCatalogEditorCost.value) || 0);
  const price = Math.max(0, Number(inventoryCatalogEditorPrice.value) || 0);
  if (!code || !description) return;
  if (
    !inventoryCatalogEntryBeingEdited
    && inventoryCatalogEntries.some((entry) => entry.code.toLocaleLowerCase() === code.toLocaleLowerCase())
  ) {
    inventoryCatalogEditorStatus.textContent = translate("inventoryCatalogDuplicate");
    return;
  }

  inventoryCatalogSaveInProgress = true;
  saveInventoryCatalogEntryButton.disabled = true;
  inventoryCatalogEditorStatus.textContent = "";
  try {
    const settings = getInventorySupabaseSettings();
    if (!settings) throw new Error("Supabase is not configured");
    const accessToken = await getAdminAccessToken();
    const url = new URL(`${settings.projectUrl}/rest/v1/${inventoryCatalogStorageKey}`);
    url.searchParams.set("on_conflict", "code");
    const response = await fetch(url, {
      method: "POST",
      headers: {
        apikey: settings.publishableKey,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal"
      },
      body: JSON.stringify({
        code,
        description,
        category,
        brand,
        cost,
        price,
        is_deleted: false,
        updated_at: new Date().toISOString(),
        updated_by: adminSession.user.id
      })
    });
    if (!response.ok) {
      throw new Error(`Could not save product catalog entry: ${response.status} ${await response.text()}`);
    }

    inventoryCatalogOverrides.set(code, {
      description,
      category,
      brand,
      cost,
      price,
      isDeleted: false
    });
    inventoryCatalogOverridesPromise = Promise.resolve(inventoryCatalogOverrides);
    inventoryCatalogOverridesLoadError = false;
    inventoryCatalogSyncErrorKey = "";
    const catalog = await loadInventoryProductCatalog();
    inventoryCatalogEntries = createInventoryCatalogEntries(catalog);
    inventoryCatalogPage = 0;
    inventoryCatalogEditor.close();
    renderInventoryCatalog();
    inventoryCatalogStatus.textContent = translate("inventoryCatalogSaveSuccess");
  } catch (error) {
    console.error("Could not save product catalog entry.", error);
    inventoryCatalogEditorStatus.textContent = translate("inventoryCatalogSaveError");
  } finally {
    inventoryCatalogSaveInProgress = false;
    saveInventoryCatalogEntryButton.disabled = false;
  }
}

async function deleteInventoryCatalogEntry(entry) {
  if (
    inventoryCatalogSaveInProgress || currentUserRole !== "admin"
    || !adminSession || !adminSession.user
  ) return;
  if (!window.confirm(translate("inventoryCatalogDeleteConfirm", { code: entry.code }))) return;

  inventoryCatalogSaveInProgress = true;
  try {
    const settings = getInventorySupabaseSettings();
    if (!settings) throw new Error("Supabase is not configured");
    const accessToken = await getAdminAccessToken();
    const url = new URL(`${settings.projectUrl}/rest/v1/${inventoryCatalogStorageKey}`);
    url.searchParams.set("on_conflict", "code");
    let response = await fetch(url, {
      method: "POST",
      headers: {
        apikey: settings.publishableKey,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal"
      },
      body: JSON.stringify({
        code: entry.code,
        description: entry.description,
        category: entry.category,
        brand: entry.brand,
        cost: entry.cost,
        price: entry.price,
        is_deleted: true,
        updated_at: new Date().toISOString(),
        updated_by: adminSession.user.id
      })
    });
    if (!response.ok) {
      let errorText = await response.text();
      if (/PGRST204|42703|Could not find the .*cost.*column|Could not find the .*price.*column/i.test(errorText)) {
        response = await fetch(url, {
          method: "POST",
          headers: {
            apikey: settings.publishableKey,
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
            Prefer: "resolution=merge-duplicates,return=minimal"
          },
          body: JSON.stringify({
            code: entry.code,
            description: entry.description,
            category: entry.category,
            brand: entry.brand,
            is_deleted: true,
            updated_at: new Date().toISOString(),
            updated_by: adminSession.user.id
          })
        });
      }
      if (!response.ok) {
        errorText = await response.text();
        if (/PGRST204|Could not find the .*is_deleted.*column/i.test(errorText)) {
          inventoryCatalogSyncErrorKey = "inventoryCatalogDeleteMigrationRequired";
          inventoryCatalogStatus.textContent = translate(inventoryCatalogSyncErrorKey);
          inventoryCatalogOverridesLoadError = true;
          return;
        }
        throw new Error(`Could not delete catalog entry: ${response.status} ${errorText}`);
      }
    }

    inventoryCatalogOverrides.set(entry.code, {
      description: entry.description,
      category: entry.category,
      brand: entry.brand,
      cost: entry.cost,
      price: entry.price,
      isDeleted: true
    });
    inventoryCatalogOverridesPromise = Promise.resolve(inventoryCatalogOverrides);
    const catalog = await loadInventoryProductCatalog();
    inventoryCatalogEntries = createInventoryCatalogEntries(catalog);
    inventoryCatalogPage = 0;
    renderInventoryCatalog();
    inventoryCatalogStatus.textContent = translate("inventoryCatalogDeleteSuccess");
  } catch (error) {
    console.error("Could not delete product catalog entry.", error);
    const errorMessage = String(error);
    inventoryCatalogStatus.textContent = /PGRST204|is_deleted|Could not find the .*column/i.test(errorMessage)
      ? translate("inventoryCatalogDeleteMigrationRequired")
      : translate("inventoryCatalogDeleteError");
  } finally {
    inventoryCatalogSaveInProgress = false;
  }
}

async function clearInventoryCatalog() {
  if (!window.confirm("តើពិតជាចង់សម្អាត Catalog ទាំងអស់មែនទេ?")) return;
  try {
    const settings = getInventorySupabaseSettings();
    if (!settings) throw new Error("Supabase is not configured");
    const accessToken = await getAdminAccessToken();
    const url = new URL(`${settings.projectUrl}/rest/v1/${inventoryCatalogStorageKey}`);
    url.searchParams.set("on_conflict", "code");
    const entries = inventoryCatalogEntries;
    for (let index = 0; index < entries.length; index += 500) {
      const chunk = entries.slice(index, index + 500).map((entry) => ({
        code: entry.code,
        description: entry.description,
        category: entry.category,
        brand: entry.brand,
        cost: entry.cost,
        price: entry.price,
        is_deleted: true,
        updated_at: new Date().toISOString(),
        updated_by: adminSession.user.id
      }));
      const response = await fetch(url, {
        method: "POST",
        headers: {
          apikey: settings.publishableKey,
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal"
        },
        body: JSON.stringify(chunk)
      });
      if (!response.ok) {
        const errorText = await response.text();
        if (/PGRST204|42703|Could not find the .*cost.*column|Could not find the .*price.*column/i.test(errorText)) {
          const fallbackChunk = chunk.map(({ cost, price, ...item }) => item);
          response = await fetch(url, {
            method: "POST",
            headers: {
              apikey: settings.publishableKey,
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
              Prefer: "resolution=merge-duplicates,return=minimal"
            },
            body: JSON.stringify(fallbackChunk)
          });
        }
        if (!response.ok) {
          const fallbackText = await response.text();
          if (/PGRST204|Could not find the .*is_deleted.*column/i.test(fallbackText)) {
            throw new Error(`Clear failed: is_deleted migration required`);
          }
          throw new Error(`Clear failed: ${response.status}`);
        }
      }
    }
    await loadInventoryCatalogView();
    inventoryCatalogStatus.textContent = "បានសម្អាត Catalog ទាំងអស់។";
  } catch (error) {
    console.error("Could not clear catalog.", error);
    inventoryCatalogStatus.textContent = /is_deleted|PGRST204/i.test(String(error))
      ? translate("inventoryCatalogDeleteMigrationRequired")
      : "មិនអាចសម្អាត Catalog បានទេ។";
  }
}

function exportInventoryCatalogToExcel() {
  if (typeof XLSX === "undefined") {
    inventoryCatalogStatus.textContent = "Excel library unavailable.";
    return;
  }
  const rows = inventoryCatalogEntries.map((entry) => ({
    "Product Barcode": entry.code,
    "Description": entry.description,
    "Category": entry.category,
    "Brand": entry.brand,
    "Cost": entry.cost,
    "Price": entry.price
  }));
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Products");
  XLSX.writeFile(workbook, `Product_List_Updated_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

async function importInventoryCatalogFromExcel(event) {
  const file = event.target.files && event.target.files[0];
  if (!file || typeof XLSX === "undefined") return;
  inventoryCatalogStatus.textContent = "កំពុងអាន Excel...";
  const reader = new FileReader();
  reader.onload = async (loadEvent) => {
    try {
      const workbook = XLSX.read(new Uint8Array(loadEvent.target.result), { type: "array" });
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const matrix = XLSX.utils.sheet_to_json(worksheet, {
        header: 1,
        defval: "",
        raw: true
      });
      if (!matrix.length) throw new Error("Excel sheet is empty");

      const normalizeHeader = (value) => String(value ?? "")
        .trim()
        .toLocaleLowerCase()
        .replace(/\s+/g, " ");
      let headerIndex = -1;
      let headers = [];
      for (let rowIndex = 0; rowIndex < Math.min(20, matrix.length); rowIndex += 1) {
        headers = matrix[rowIndex].map(normalizeHeader);
        if (headers.includes("product barcode") || headers.includes("barcode") || headers.includes("code")) {
          headerIndex = rowIndex;
          break;
        }
      }
      if (headerIndex === -1) throw new Error("Product Barcode header not found");

      const findColumn = (aliases) => headers.findIndex((header) =>
        aliases.includes(header) || aliases.some((alias) => header.startsWith(alias))
      );
      const codeColumn = findColumn(["product barcode", "barcode", "code"]);
      const descriptionColumn = findColumn(["description", "name", "product name", "item name"]);
      const categoryColumn = findColumn(["category", "catagory"]);
      const brandColumn = findColumn(["brand"]);
      const costColumn = findColumn(["cost", "cost ($)", "unit cost"]);
      const priceColumn = findColumn(["price", "price ($)", "selling price"]);
      if (codeColumn === -1) throw new Error("Product Barcode header not found");

      const productMap = new Map();
      for (let rowIndex = headerIndex + 1; rowIndex < matrix.length; rowIndex += 1) {
        const row = matrix[rowIndex];
        if (!row || row.length === 0) continue;
        const code = String(row[codeColumn] ?? "").trim();
        if (!code) continue;
        const description = descriptionColumn === -1 ? "" : String(row[descriptionColumn] ?? "").trim();
        const category = categoryColumn === -1 ? "" : String(row[categoryColumn] ?? "").trim();
        const brand = brandColumn === -1 ? "" : String(row[brandColumn] ?? "").trim();
        const cost = costColumn === -1 ? 0 : Math.max(0, Number(row[costColumn]) || 0);
        const price = priceColumn === -1 ? 0 : Math.max(0, Number(row[priceColumn]) || 0);
        productMap.set(code, { code, description, category, brand, cost, price });
      }
      const items = Array.from(productMap.values());
      if (!items.length) throw new Error("No product rows found");

      const settings = getInventorySupabaseSettings();
      if (!settings) throw new Error("Supabase is not configured");
      const accessToken = await getAdminAccessToken();
      for (let index = 0; index < items.length; index += 500) {
        const chunk = items.slice(index, index + 500).map((item) => ({
          ...item,
          is_deleted: false,
          updated_at: new Date().toISOString(),
          updated_by: adminSession.user.id
        }));
        const url = new URL(`${settings.projectUrl}/rest/v1/${inventoryCatalogStorageKey}`);
        url.searchParams.set("on_conflict", "code");
        let response = await fetch(url, {
          method: "POST",
          headers: {
            apikey: settings.publishableKey,
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
            Prefer: "resolution=merge-duplicates,return=minimal"
          },
          body: JSON.stringify(chunk)
        });
        if (!response.ok) {
          const errorText = await response.text();
          if (/PGRST204|42703|Could not find the .*cost.*column|Could not find the .*price.*column|column .*cost|column .*price/i.test(errorText)) {
            const fallbackChunk = chunk.map(({ cost, price, ...item }) => item);
            response = await fetch(url, {
              method: "POST",
              headers: {
                apikey: settings.publishableKey,
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
                Prefer: "resolution=merge-duplicates,return=minimal"
              },
              body: JSON.stringify(fallbackChunk)
            });
          }
          if (!response.ok) throw new Error(`Excel import failed: ${response.status}`);
        }
        inventoryCatalogStatus.textContent = `កំពុងនាំចូល ${Math.min(index + 500, items.length).toLocaleString()} / ${items.length.toLocaleString()}...`;
      }
      await loadInventoryCatalogView();
      inventoryCatalogStatus.textContent = `បាននាំចូល ${items.length.toLocaleString()} កូត។`;
    } catch (error) {
      console.error("Could not import catalog Excel.", error);
      inventoryCatalogStatus.textContent = "មិនអាចនាំចូល Excel បានទេ។";
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsArrayBuffer(file);
}

function hideInventoryBarcodeSuggestions() {
  inventoryBarcodeSuggestions.hidden = true;
  inventoryBarcodeSuggestions.replaceChildren();
  inventoryBarcode.setAttribute("aria-expanded", "false");
}

function findInventoryBarcodeSuffixMatches(catalog, suffix) {
  return Object.entries(catalog)
    .filter(([code]) => /^\d+$/.test(code) && code.length > suffix.length && code.endsWith(suffix))
    .sort(([firstCode], [secondCode]) => firstCode.localeCompare(secondCode));
}

function showInventoryBarcodeSuggestions(matches) {
  inventoryBarcodeSuggestions.replaceChildren();
  matches.forEach(([code, product], index) => {
    const option = document.createElement("button");
    option.type = "button";
    option.id = `inventoryBarcodeSuggestion${index}`;
    option.className = "inventory-code-suggestion";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", "false");

    const name = document.createElement("span");
    name.className = "inventory-code-suggestion-name";
    name.textContent = product[0] || code;

    const barcode = document.createElement("span");
    barcode.className = "inventory-code-suggestion-barcode";
    barcode.textContent = translate("inventoryCodeSuggestionCode", { code });

    option.append(name, barcode);
    option.addEventListener("click", () => {
      inventoryBarcode.value = code;
      inventoryProductDetailsCode = code;
      [inventoryDescription.value, inventoryCategory.value, inventoryBrand.value] = product;
      hideInventoryBarcodeSuggestions();
      inventoryStatus.textContent = translate("inventoryLookupDoneWithCode", { code });
      inventoryBarcode.focus();
    });
    inventoryBarcodeSuggestions.append(option);
  });
  inventoryBarcodeSuggestions.hidden = matches.length === 0;
  inventoryBarcode.setAttribute("aria-expanded", String(matches.length > 0));
}

async function updateInventoryBarcodeSuggestions() {
  const request = ++inventoryBarcodeSuggestionRequest;
  const query = inventoryBarcode.value.trim();
  hideInventoryBarcodeSuggestions();
  if (!/^\d{6,}$/.test(query)) return;

  try {
    const catalog = await loadInventoryProductCatalog();
    if (request !== inventoryBarcodeSuggestionRequest || inventoryBarcode.value.trim() !== query) return;
    if (Array.isArray(catalog[query] || catalog[query.toUpperCase()])) return;
    const matches = findInventoryBarcodeSuffixMatches(catalog, query);
    showInventoryBarcodeSuggestions(matches);
    if (matches.length) inventoryStatus.textContent = translate("inventoryCodeSuggestionPrompt");
  } catch (error) {
    console.error("Could not load product catalog for code suggestions.", error);
    if (request === inventoryBarcodeSuggestionRequest && inventoryBarcode.value.trim() === query) {
      inventoryStatus.textContent = translate("inventoryLookupError");
    }
  }
}

async function loadInventoryReports() {
  const settings = getInventorySupabaseSettings();
  if (!settings) {
    inventoryStatus.textContent = translate("inventoryConfigMissing");
    return false;
  }

  inventoryStatus.textContent = translate("inventoryLoading");
  try {
    const url = new URL(`${settings.projectUrl}/rest/v1/${inventoryStorageKey}`);
    url.searchParams.set("select", "id,barcode,description,category,brand,quantity,reason,solution,created_at");
    url.searchParams.set("order", "created_at.desc");
    const loadedReports = [];
    for (let offset = 0; ; offset += 1000) {
      const response = await fetch(url, {
        headers: {
          apikey: settings.publishableKey,
          "Range-Unit": "items",
          Range: `${offset}-${offset + 999}`
        }
      });
      if (!response.ok) throw new Error(`Supabase list request failed: ${response.status} ${await response.text()}`);
      const page = await response.json();
      if (!Array.isArray(page)) throw new Error("Supabase returned an invalid report list");
      loadedReports.push(...page);
      if (page.length < 1000) break;
    }
    inventoryReports = loadedReports;
    renderInventoryReports();
    inventoryStatus.textContent = translate("inventoryLoaded", { count: String(inventoryReports.length) });
    return true;
  } catch (error) {
    console.error("Could not load shared inventory reports.", error);
    inventoryStatus.textContent = translate("inventoryLoadError");
    return false;
  }
}

async function lookupInventoryBarcode() {
  if (!inventoryBarcode.reportValidity()) return;
  const barcode = inventoryBarcode.value.trim();
  inventoryProductDetailsCode = "";
  inventoryDescription.value = "";
  inventoryCategory.value = "";
  inventoryBrand.value = "";
  hideInventoryBarcodeSuggestions();
  inventoryStatus.textContent = translate("inventoryLookingUp");

  let catalog;
  let catalogProduct;
  try {
    catalog = await loadInventoryProductCatalog();
    catalogProduct = catalog[barcode] || catalog[barcode.toUpperCase()];
  } catch (error) {
    console.error("Could not load the supplied product catalog.", error);
  }
  if (inventoryBarcode.value.trim() !== barcode) return;
  if (Array.isArray(catalogProduct)) {
    [inventoryDescription.value, inventoryCategory.value, inventoryBrand.value] = catalogProduct;
    inventoryProductDetailsCode = barcode;
    inventoryStatus.textContent = translate("inventoryLookupDone");
    return;
  }

  if (/^\d{6,}$/.test(barcode) && catalog) {
    const matches = findInventoryBarcodeSuffixMatches(catalog, barcode);
    if (matches.length) {
      showInventoryBarcodeSuggestions(matches);
      inventoryStatus.textContent = translate("inventoryCodeSuggestionPrompt");
      return;
    }
  }

  if (!/^\d{8,14}$/.test(barcode)) {
    inventoryStatus.textContent = translate("inventoryLookupNotFound");
    return;
  }

  try {
    const response = await fetch(
      `https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(barcode)}.json?fields=product_name,product_name_en,brands,categories`
    );
    if (!response.ok) throw new Error(`Barcode lookup request failed: ${response.status}`);
    const result = await response.json();
    if (inventoryBarcode.value.trim() !== barcode) return;
    const product = result.product;
    if (result.status !== 1 || !product) {
      inventoryStatus.textContent = translate("inventoryLookupNotFound");
      return;
    }
    inventoryDescription.value = product.product_name || product.product_name_en || "";
    inventoryCategory.value = (product.categories || "").split(",")[0].trim();
    inventoryBrand.value = (product.brands || "").split(",")[0].trim();
    inventoryProductDetailsCode = barcode;
    inventoryStatus.textContent = translate("inventoryLookupDone");
  } catch (error) {
    console.error("Could not look up product barcode.", error);
    inventoryStatus.textContent = translate("inventoryLookupError");
  }
}

function getInventoryScannerErrorKey(error) {
  const errorName = error && typeof error.name === "string" ? error.name : "";
  if (errorName === "NotAllowedError" || errorName === "PermissionDeniedError" || errorName === "SecurityError") {
    return "inventoryScannerPermission";
  }
  if (errorName === "NotFoundError") return "inventoryScannerNoCamera";
  return "inventoryScannerError";
}

async function stopInventoryBarcodeScanner(scanner) {
  const activeScanner = scanner || inventoryBarcodeScanner;
  if (!activeScanner || (scanner && inventoryBarcodeScanner !== scanner)) return;
  if (inventoryScannerStopPromise) {
    await inventoryScannerStopPromise;
    return;
  }

  const stopPromise = (async () => {
    let stopFailed = false;
    try {
      if (activeScanner.isScanning) await activeScanner.stop();
    } catch (error) {
      stopFailed = true;
      console.error("Could not stop the inventory barcode camera.", error);
    }
    try {
      activeScanner.clear();
    } catch (error) {
      stopFailed = true;
      console.error("Could not clear the inventory barcode camera.", error);
    }
    if (inventoryBarcodeScanner === activeScanner) inventoryBarcodeScanner = null;
    if (stopFailed) {
      inventoryScannerStatus.textContent = translate("inventoryScannerStopError");
      inventoryStatus.textContent = translate("inventoryScannerStopError");
    }
  })();
  inventoryScannerStopPromise = stopPromise;
  try {
    await stopPromise;
  } finally {
    if (inventoryScannerStopPromise === stopPromise) inventoryScannerStopPromise = null;
  }
}

async function startInventoryBarcodeScanner() {
  if (inventoryScannerDialog.open || inventoryBarcodeScanner || inventoryScannerStopPromise
    || inventoryScannerLibraryIsLoading) return;
  if (!window.isSecureContext || !navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
    inventoryStatus.textContent = translate("inventoryScannerError");
    return;
  }
  inventoryScannerLibraryIsLoading = true;
  try {
    await loadInventoryScannerLibrary();
  } catch (error) {
    console.error(error);
    inventoryStatus.textContent = translate("inventoryScannerUnavailable");
    return;
  } finally {
    inventoryScannerLibraryIsLoading = false;
  }
  if (typeof window.Html5Qrcode !== "function" || !window.Html5QrcodeSupportedFormats) {
    inventoryStatus.textContent = translate("inventoryScannerUnavailable");
    return;
  }

  const supportedFormats = window.Html5QrcodeSupportedFormats;
  const formatsToSupport = [
    supportedFormats.EAN_13,
    supportedFormats.EAN_8,
    supportedFormats.UPC_A,
    supportedFormats.UPC_E,
    supportedFormats.ITF,
    supportedFormats.CODE_128,
    supportedFormats.CODE_39
  ].filter((format) => format !== undefined);
  if (!formatsToSupport.length) {
    inventoryStatus.textContent = translate("inventoryScannerUnavailable");
    return;
  }

  inventoryScannerDialog.showModal();
  inventoryScannerStatus.textContent = translate("inventoryScannerStarting");
  inventoryScannerStopRequested = false;

  let scanner;
  try {
    scanner = new window.Html5Qrcode("inventoryScannerReader", {
      formatsToSupport,
      verbose: false
    });
    inventoryBarcodeScanner = scanner;
    inventoryScannerIsStarting = true;
    await scanner.start(
      { facingMode: "environment" },
      {
        fps: 10,
        qrbox: (viewfinderWidth, viewfinderHeight) => ({
          width: Math.min(viewfinderWidth, 520),
          height: Math.max(80, Math.min(Math.floor(viewfinderHeight * 0.3), 140))
        })
      },
      async (decodedText) => {
        if (inventoryScannerStopRequested || inventoryBarcodeScanner !== scanner) return;
        const barcode = String(decodedText).trim();
        if (!barcode || barcode.length > 50) {
          inventoryScannerStatus.textContent = translate("inventoryScannerInvalid");
          return;
        }

        inventoryScannerStopRequested = true;
        inventoryBarcode.value = barcode;
        inventoryBarcode.dispatchEvent(new Event("input", { bubbles: true }));
        await stopInventoryBarcodeScanner(scanner);
        if (inventoryScannerDialog.open) inventoryScannerDialog.close();
        await lookupInventoryBarcode();
      },
      () => {}
    );
    inventoryScannerIsStarting = false;
    if (inventoryScannerStopRequested || !inventoryScannerDialog.open) {
      await stopInventoryBarcodeScanner(scanner);
      return;
    }
    inventoryScannerStatus.textContent = translate("inventoryScannerReady");
  } catch (error) {
    inventoryScannerIsStarting = false;
    console.error("Could not start the inventory barcode camera.", error);
    const message = translate(getInventoryScannerErrorKey(error));
    if (inventoryScannerDialog.open) inventoryScannerStatus.textContent = message;
    else inventoryStatus.textContent = message;
    await stopInventoryBarcodeScanner(scanner);
  }
}

const giftSetSlowMoveDraftKey = "gift-set-slow-move-report-draft-v1";

function addGiftSetReportRow(values = {}) {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td class="gift-set-row-number"></td>
    <td><input class="gift-set-cell-input" name="barcode" type="text" maxlength="50" value="${escapeGiftSetValue(values.barcode)}"></td>
    <td><input class="gift-set-cell-input" name="description" type="text" maxlength="250" value="${escapeGiftSetValue(values.description)}"></td>
    <td><input class="gift-set-cell-input" name="category" type="text" maxlength="120" value="${escapeGiftSetValue(values.category)}"></td>
    <td><input class="gift-set-cell-input" name="brand" type="text" maxlength="120" value="${escapeGiftSetValue(values.brand)}"></td>
    <td><input class="gift-set-cell-input" name="quantity" type="number" min="0" step="any" value="${escapeGiftSetValue(values.quantity)}"></td>
    <td><textarea class="gift-set-cell-input" name="reason" rows="2" maxlength="500">${escapeGiftSetValue(values.reason)}</textarea></td>
    <td><textarea class="gift-set-cell-input" name="action" rows="2" maxlength="500">${escapeGiftSetValue(values.action)}</textarea></td>
    <td><button class="company-condition-action company-condition-delete gift-set-remove-row" type="button" aria-label="Remove">×</button></td>`;
  giftSetSlowMoveRows.appendChild(row);
  updateGiftSetReportRowNumbers();
  saveGiftSetSlowMoveDraft();
}

function escapeGiftSetValue(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function updateGiftSetReportRowNumbers() {
  Array.from(giftSetSlowMoveRows.children).forEach((row, index) => {
    row.querySelector(".gift-set-row-number").textContent = String(index + 1);
  });
}

function saveGiftSetSlowMoveDraft() {
  if (!giftSetSlowMoveForm) return false;
  try {
    const items = Array.from(giftSetSlowMoveRows.children).map((row) =>
      Object.fromEntries(Array.from(row.querySelectorAll("[name]")).map((input) => [input.name, input.value]))
    );
    const draft = {
      date: giftSetReportDate.value,
      branch: giftSetReportBranch.value,
      preparedBy: giftSetReportPreparedBy.value,
      note: giftSetReportNote.value,
      items
    };
    window.localStorage.setItem(giftSetSlowMoveDraftKey, JSON.stringify(draft));
    return true;
  } catch (error) {
    console.error("Could not save the Gift Set report draft.", error);
    giftSetSlowMoveStatus.textContent = translate("giftSetDraftSaveError");
    return false;
  }
}

function restoreGiftSetSlowMoveDraft() {
  try {
    const draft = JSON.parse(window.localStorage.getItem(giftSetSlowMoveDraftKey) || "null");
    if (!draft) return;
    giftSetReportDate.value = draft.date || "";
    giftSetReportBranch.value = draft.branch || "";
    giftSetReportPreparedBy.value = draft.preparedBy || "";
    giftSetReportNote.value = draft.note || "";
    if (Array.isArray(draft.items)) {
      giftSetSlowMoveRows.replaceChildren();
      draft.items.forEach((item) => addGiftSetReportRow(item));
    }
  } catch (error) {
    console.warn("Could not restore Gift Set report draft.", error);
  }
}

function exportGiftSetSlowMovePdf() {
  if (!giftSetSlowMoveForm.reportValidity()) return;
  if (!giftSetSlowMoveRows.children.length) addGiftSetReportRow();
  if (!saveGiftSetSlowMoveDraft()) return;
  giftSetSlowMoveStatus.textContent = translate("giftSetPdfHint");
  window.requestAnimationFrame(() => window.print());
}

function exportInventoryReports() {
  if (!inventoryReports.length) {
    inventoryStatus.textContent = translate("inventoryNothingToExport");
    return;
  }
  const headers = [
    "inventoryCreatedAt",
    "inventoryBarcode",
    "inventoryProductDescription",
    "inventoryCategory",
    "inventoryBrand",
    "inventoryQuantity",
    "inventoryReason",
    "inventorySolution"
  ].map((key) => translate(key));
  const rows = inventoryReports.map((report) => [
    report.created_at,
    report.barcode,
    report.description,
    report.category,
    report.brand,
    report.quantity,
    report.reason,
    report.solution
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map((value) => {
      const text = String(value ?? "");
      const safeText = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
      return `"${safeText.replace(/"/g, '""')}"`;
    }).join(","))
    .join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = `item-information-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  inventoryStatus.textContent = translate("inventoryExported");
}

function resetInventoryReportForm() {
  inventoryReportForm.reset();
  inventoryReportBeingEdited = null;
  inventoryProductDetailsCode = "";
  saveInventoryReportButton.textContent = translate("inventorySave");
  cancelInventoryReportEditButton.hidden = true;
  hideInventoryBarcodeSuggestions();
  inventoryStatus.textContent = "";
}

function isInventoryReportAccessError(error) {
  return error instanceof Error
    && /(?:\b401\b|\b403\b|\b42501\b|Admin sign-in is required)/i.test(error.message);
}

function editInventoryReport(report) {
  if (currentUserRole !== "admin" || !adminSession || !adminSession.user) return;
  inventoryReportBeingEdited = report.id;
  inventoryProductDetailsCode = "";
  inventoryBarcode.value = report.barcode;
  inventoryDescription.value = report.description;
  inventoryCategory.value = report.category;
  inventoryBrand.value = report.brand;
  inventoryQuantity.value = String(report.quantity);
  inventoryReason.value = report.reason;
  inventorySolution.value = report.solution;
  saveInventoryReportButton.textContent = translate("inventoryUpdate");
  cancelInventoryReportEditButton.hidden = false;
  inventoryStatus.textContent = translate("inventoryEditing");
  hideInventoryBarcodeSuggestions();
  inventoryReportForm.scrollIntoView({ behavior: "smooth", block: "start" });
  inventoryBarcode.focus();
}

async function saveInventoryReport(event) {
  event.preventDefault();
  if (inventoryReportSaveInProgress || !inventoryReportForm.reportValidity()) return;
  const isEditing = Boolean(inventoryReportBeingEdited);
  if (isEditing && (currentUserRole !== "admin" || !adminSession || !adminSession.user)) {
    inventoryStatus.textContent = translate("inventoryUpdateError");
    return;
  }
  const settings = getInventorySupabaseSettings();
  if (!settings) {
    inventoryStatus.textContent = translate("inventoryConfigMissing");
    return;
  }

  const report = {
    barcode: inventoryBarcode.value.trim(),
    description: inventoryDescription.value.trim(),
    category: inventoryCategory.value.trim(),
    brand: inventoryBrand.value.trim(),
    quantity: Number(inventoryQuantity.value),
    reason: inventoryReason.value.trim(),
    solution: inventorySolution.value.trim()
  };
  if (!Number.isFinite(report.quantity) || report.quantity <= 0) {
    inventoryQuantity.setCustomValidity("Quantity must be greater than zero.");
    inventoryQuantity.reportValidity();
    inventoryQuantity.setCustomValidity("");
    return;
  }

  inventoryReportSaveInProgress = true;
  saveInventoryReportButton.disabled = true;
  inventoryStatus.textContent = translate("inventorySaving");
  try {
    const url = new URL(`${settings.projectUrl}/rest/v1/${inventoryStorageKey}`);
    const headers = {
      apikey: settings.publishableKey,
      "Content-Type": "application/json",
      Prefer: isEditing ? "return=representation" : "return=minimal"
    };
    if (isEditing) {
      const accessToken = await getAdminAccessToken();
      url.searchParams.set("id", `eq.${inventoryReportBeingEdited}`);
      headers.Authorization = `Bearer ${accessToken}`;
    }
    const response = await fetch(url, {
      method: isEditing ? "PATCH" : "POST",
      headers,
      body: JSON.stringify(report)
    });
    if (!response.ok) {
      throw new Error(`Supabase report ${isEditing ? "update" : "insert"} failed: ${response.status} ${await response.text()}`);
    }
    if (isEditing) {
      const updatedReports = await response.json();
      if (!Array.isArray(updatedReports) || updatedReports.length !== 1) {
        throw new Error("Supabase did not update the requested inventory report.");
      }
    }
    resetInventoryReportForm();
    const refreshed = await loadInventoryReports();
    const successKey = isEditing
      ? (refreshed ? "inventoryUpdated" : "inventoryUpdatedRefreshError")
      : (refreshed ? "inventorySaved" : "inventorySavedRefreshError");
    inventoryStatus.textContent = translate(successKey);
  } catch (error) {
    console.error(`Could not ${isEditing ? "update" : "save"} shared inventory report.`, error);
    const errorKey = isEditing && isInventoryReportAccessError(error)
      ? "inventoryAdminPermissionError"
      : (isEditing ? "inventoryUpdateError" : "inventorySaveError");
    inventoryStatus.textContent = translate(errorKey);
  } finally {
    inventoryReportSaveInProgress = false;
    saveInventoryReportButton.disabled = false;
    renderInventoryReports();
  }
}

async function deleteInventoryReport(report) {
  if (
    inventoryReportSaveInProgress || currentUserRole !== "admin"
    || !adminSession || !adminSession.user
  ) return;
  if (!window.confirm(translate("inventoryDeleteConfirm", {
    description: report.description,
    barcode: report.barcode
  }))) return;
  const settings = getInventorySupabaseSettings();
  if (!settings) {
    inventoryStatus.textContent = translate("inventoryConfigMissing");
    return;
  }

  inventoryReportSaveInProgress = true;
  saveInventoryReportButton.disabled = true;
  inventoryStatus.textContent = translate("inventoryDeleting");
  renderInventoryReports();
  try {
    const accessToken = await getAdminAccessToken();
    const url = new URL(`${settings.projectUrl}/rest/v1/${inventoryStorageKey}`);
    url.searchParams.set("id", `eq.${report.id}`);
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        apikey: settings.publishableKey,
        Authorization: `Bearer ${accessToken}`,
        Prefer: "return=representation"
      }
    });
    if (!response.ok) {
      throw new Error(`Supabase report delete failed: ${response.status} ${await response.text()}`);
    }
    const deletedReports = await response.json();
    if (!Array.isArray(deletedReports) || deletedReports.length !== 1) {
      throw new Error("Supabase did not delete the requested inventory report.");
    }
    inventoryReports = inventoryReports.filter((item) => item.id !== report.id);
    if (inventoryReportBeingEdited === report.id) resetInventoryReportForm();
    renderInventoryReports();
    inventoryStatus.textContent = translate("inventoryDeleted");
  } catch (error) {
    console.error("Could not delete shared inventory report.", error);
    inventoryStatus.textContent = translate(
      isInventoryReportAccessError(error) ? "inventoryAdminPermissionError" : "inventoryDeleteError"
    );
  } finally {
    inventoryReportSaveInProgress = false;
    saveInventoryReportButton.disabled = false;
    renderInventoryReports();
  }
}

document.getElementById("discountForm").addEventListener("submit", (event) => {
  event.preventDefault();
});
document.getElementById("targetForm").addEventListener("submit", (event) => {
  event.preventDefault();
});
document.getElementById("profitForm").addEventListener("submit", (event) => {
  event.preventDefault();
});

[originalPrice, discountRate].forEach((input) => {
  input.addEventListener("input", updateDiscount);
});
[salesTarget, actualSales].forEach((input) => {
  input.addEventListener("input", updateTarget);
});
[purchasePrice, salePrice, profitDiscountRate, profitDiscountAmount].forEach((input) => {
  input.addEventListener("input", updateProfitLoss);
});
profitDiscountModes.forEach((input) => {
  input.addEventListener("change", updateProfitDiscountMode);
});
languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});
roleDialog.addEventListener("cancel", (event) => event.preventDefault());
let userEntryFallbackTimer = null;

function playAdminHoverAnimation() {
  if (!adminHoverVideo || !adminHoverVideo.paused) return;
  adminHoverVideo.currentTime = 0;
  adminHoverVideo.playbackRate = 1;
  void adminHoverVideo.play().catch((error) => {
    console.error("Could not play the admin hover animation.", error);
  });
}

function stopAdminHoverAnimation() {
  if (!adminHoverVideo) return;
  adminHoverVideo.pause();
}

function playUserEntryAnimation() {
  clearTimeout(userEntryFallbackTimer);
  intro.classList.remove("dismissed", "leaving");
  intro.classList.add("entering-user");
  const fadeDurationMs = 240;
  const playbackDurationMs = 1000 - fadeDurationMs;
  const animationDurationSeconds = introAnimation.getDuration(false);
  introAnimation.setSpeed(
    animationDurationSeconds > 0 ? animationDurationSeconds * 1000 / playbackDurationMs : 2
  );

  let animationFinished = false;
  const handleAnimationFailure = () => {
    console.error("Could not load the welcome animation.");
    finishUserEntryAnimation();
  };
  const finishUserEntryAnimation = () => {
    if (animationFinished) return;
    animationFinished = true;
    clearTimeout(userEntryFallbackTimer);
    introAnimation.removeEventListener("complete", finishUserEntryAnimation);
    introAnimation.removeEventListener("data_failed", handleAnimationFailure);
    intro.classList.add("leaving");
    window.setTimeout(() => {
      intro.classList.remove("leaving", "entering-user");
      intro.classList.add("dismissed");
    }, fadeDurationMs);
  };
  introAnimation.addEventListener("complete", finishUserEntryAnimation);
  introAnimation.addEventListener("data_failed", handleAnimationFailure);
  userEntryFallbackTimer = window.setTimeout(finishUserEntryAnimation, playbackDurationMs);
  try {
    introAnimation.goToAndPlay(0, true);
  } catch (error) {
    console.error("Could not play the welcome animation.", error);
    finishUserEntryAnimation();
  }
}

regularUserButton.addEventListener("click", () => {
  roleChoices.hidden = true;
  normalLoginForm.hidden = false;
  roleStatus.textContent = "";
  normalLoginStatus.textContent = "";
  normalName.focus();
});
adminUserButton.addEventListener("click", () => {
  roleChoices.hidden = true;
  adminLoginForm.hidden = false;
  roleStatus.textContent = "";
  adminLoginStatus.textContent = "";
  adminUsername.focus();
});
adminUserButton.addEventListener("mouseenter", playAdminHoverAnimation);
adminUserButton.addEventListener("mouseleave", stopAdminHoverAnimation);
adminUserButton.addEventListener("focus", playAdminHoverAnimation);
adminUserButton.addEventListener("blur", stopAdminHoverAnimation);
document.getElementById("backToRoleChoices").addEventListener("click", () => {
  adminLoginForm.hidden = true;
  roleChoices.hidden = false;
  adminLoginStatus.textContent = "";
});
adminPasswordToggle.addEventListener("click", () => {
  adminPassword.type = adminPassword.type === "password" ? "text" : "password";
  updateAdminPasswordToggle();
});
adminLoginForm.addEventListener("submit", submitAdminLogin);
normalBackToRoleChoices.addEventListener("click", () => {
  normalLoginForm.hidden = true;
  roleChoices.hidden = false;
  normalLoginStatus.textContent = "";
});
normalPasswordToggle.addEventListener("click", () => {
  normalPassword.type = normalPassword.type === "password" ? "text" : "password";
  const isVisible = normalPassword.type === "text";
  normalPasswordToggle.setAttribute("aria-pressed", String(isVisible));
  normalPasswordToggle.textContent = translate(isVisible ? "hidePassword" : "showPassword");
});
normalLoginForm.addEventListener("submit", submitNormalLogin);
normalLoginRequestSubmit.addEventListener("click", submitNormalLoginRequest);
adminPasswordSetupForm.addEventListener("submit", submitAdminPasswordSetup);
adminPasswordChangeForm.addEventListener("submit", submitAdminPasswordChange);
document.getElementById("closeAdminPasswordChange").addEventListener("click", () => {
  adminPasswordChangeDialog.close();
});
document.getElementById("cancelAdminPasswordChange").addEventListener("click", () => {
  adminPasswordChangeDialog.close();
});
adminPasswordChangeDialog.addEventListener("close", () => {
  adminPasswordChangeForm.reset();
  adminPasswordChangeStatus.classList.remove("is-success");
  adminPasswordChangeStatus.textContent = "";
});
adminPasswordChangeDialog.addEventListener("click", (event) => {
  if (event.target === adminPasswordChangeDialog) adminPasswordChangeDialog.close();
});
addCompanyConditionButton.addEventListener("click", () => openCompanyConditionEditor());
companyConditionsRows.addEventListener("click", (event) => {
  const actionButton = event.target.closest("button[data-condition-action]");
  if (!actionButton) return;
  const { conditionAction, conditionId } = actionButton.dataset;
  if (conditionAction === "edit") openCompanyConditionEditor(conditionId);
  else if (conditionAction === "delete") {
    void deleteCompanyCondition(conditionId).catch((error) => {
      console.error("Could not delete company condition.", error);
      companyAdminStatus.textContent = translate("companyAdminSaveError");
    });
  }
});
companyConditionEditorForm.addEventListener("submit", saveCompanyConditionFromEditor);
document.getElementById("closeCompanyConditionEditor").addEventListener("click", () => {
  companyConditionEditor.close();
});
document.getElementById("cancelCompanyConditionEdit").addEventListener("click", () => {
  companyConditionEditor.close();
});
companyConditionEditor.addEventListener("click", (event) => {
  if (event.target === companyConditionEditor) companyConditionEditor.close();
});
mobileAppNavigation.addEventListener("click", (event) => {
  const button = event.target instanceof Element
    ? event.target.closest("[data-mobile-nav]")
    : null;
  if (!button) return;
  const section = button.dataset.mobileNav;
  if (section === "profile") {
    event.stopPropagation();
    setSidebarUserMenuOpen(sidebarUserMenu.hidden);
  } else {
    navigateMobileSection(section);
  }
});
mobileHomeActions.forEach((button) => {
  button.addEventListener("click", () => navigateMobileSection(button.dataset.mobileHomeAction));
});
sidebarCollapseToggle.addEventListener("click", () => {
  setSidebarCollapsed(!calculatorLayout.classList.contains("sidebar-collapsed"));
});
sidebarUserButton.addEventListener("click", () => {
  setSidebarUserMenuOpen(sidebarUserMenu.hidden);
});
sidebarAdminFeedbackButton.addEventListener("click", () => {
  void openAdminFeedbackDashboard();
});
sidebarAdminPasswordButton.addEventListener("click", () => {
  setSidebarUserMenuOpen(false);
  adminPasswordChangeForm.reset();
  adminPasswordChangeStatus.classList.remove("is-success");
  adminPasswordChangeStatus.textContent = "";
  adminPasswordChangeDialog.showModal();
  adminCurrentPassword.focus();
});
function openUserManagementFromSidebar() {
  setSidebarUserMenuOpen(false);
  userManagementDialog.showModal();
  void loadUserManagementUsers();
  void loadLoginRequests();
}
sidebarUserManagementButton.addEventListener("click", openUserManagementFromSidebar);
sidebarUserManagementSidebarButton.addEventListener("click", openUserManagementFromSidebar);
sidebarAdminLogoutButton.addEventListener("click", () => {
  setSidebarUserMenuOpen(false);
  if (currentUserRole === "normal") void signOutNormal();
  else void signOutAdmin();
});
userManagementCreateForm.addEventListener("submit", createUserManagementUser);
userPasswordResetForm.addEventListener("submit", resetUserManagementPassword);
document.getElementById("closeUserPasswordReset").addEventListener("click", () => {
  userPasswordResetDialog.close();
});
document.getElementById("cancelUserPasswordReset").addEventListener("click", () => {
  userPasswordResetDialog.close();
});
userPasswordResetDialog.addEventListener("close", () => {
  userManagementResetTarget = null;
  userPasswordResetForm.reset();
  userPasswordResetStatus.textContent = "";
});
userPasswordResetDialog.addEventListener("click", (event) => {
  if (event.target === userPasswordResetDialog) userPasswordResetDialog.close();
});
document.getElementById("closeUserManagement").addEventListener("click", () => {
  userManagementDialog.close();
});
userManagementDialog.addEventListener("click", (event) => {
  if (event.target === userManagementDialog) userManagementDialog.close();
});
document.querySelectorAll("[data-admin-feedback-view]").forEach((button) => {
  button.addEventListener("click", () => {
    showAdminFeedbackView(button.dataset.adminFeedbackView);
  });
});
document.getElementById("adminFeedbackReturn").addEventListener("click", closeAdminFeedbackDashboard);
document.getElementById("adminFeedbackRefresh").addEventListener("click", () => {
  adminFeedbackCurrentPage = 1;
  void loadAdminFeedbackPage();
});
adminStorageRefresh.addEventListener("click", () => {
  void loadAdminStorageUsage();
});
adminFeedbackSearch.addEventListener("input", () => {
  window.clearTimeout(adminFeedbackSearchTimer);
  adminFeedbackCurrentPage = 1;
  adminFeedbackSearchTimer = window.setTimeout(() => {
    void loadAdminFeedbackPage();
  }, 250);
});
[adminFeedbackCategory, adminFeedbackPriority, adminFeedbackStatus, adminFeedbackSort].forEach((filter) => {
  filter.addEventListener("change", () => {
    adminFeedbackCurrentPage = 1;
    void loadAdminFeedbackPage();
  });
});
document.getElementById("adminFeedbackPrevious").addEventListener("click", () => {
  if (adminFeedbackCurrentPage <= 1) return;
  adminFeedbackCurrentPage -= 1;
  void loadAdminFeedbackPage();
});
document.getElementById("adminFeedbackNext").addEventListener("click", () => {
  const pageCount = Math.max(1, Math.ceil(adminFeedbackTotalCount / adminFeedbackPageSize));
  if (adminFeedbackCurrentPage >= pageCount) return;
  adminFeedbackCurrentPage += 1;
  void loadAdminFeedbackPage();
});
adminFeedbackRecordList.addEventListener("click", (event) => {
  const button = event.target instanceof Element
    ? event.target.closest("[data-admin-feedback-open]")
    : null;
  if (button) openAdminFeedbackRecord(button.dataset.adminFeedbackOpen);
});
document.getElementById("adminFeedbackDetailBack").addEventListener("click", () => {
  showAdminFeedbackView("list");
});
document.getElementById("adminFeedbackConfirmCancel").addEventListener("click", () => {
  adminFeedbackPendingAction = null;
  adminFeedbackConfirmDialog.close();
});
document.getElementById("adminFeedbackConfirmAccept").addEventListener("click", () => {
  const action = adminFeedbackPendingAction;
  adminFeedbackPendingAction = null;
  adminFeedbackConfirmDialog.close();
  if (action) void applyAdminFeedbackAction(action);
});
adminFeedbackConfirmDialog.addEventListener("cancel", () => {
  adminFeedbackPendingAction = null;
});
adminFeedbackConfirmDialog.addEventListener("click", (event) => {
  if (event.target === adminFeedbackConfirmDialog) {
    adminFeedbackPendingAction = null;
    adminFeedbackConfirmDialog.close();
  }
});
document.addEventListener("click", (event) => {
  if (event.target instanceof Node && !sidebarUserSection.contains(event.target)) {
    setSidebarUserMenuOpen(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setSidebarUserMenuOpen(false);
});
window.addEventListener("resize", () => {
  updateSidebarSubmenus();
  updateSettingsSubmenu();
});
sidebarThemeButton.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
});
sidebarNatureThemeButton.addEventListener("click", () => setTheme("nature"));
sidebarKhmerThemeButton.addEventListener("click", () => setTheme("khmer"));
sidebarGalaxyThemeButton.addEventListener("click", () => setTheme("galaxy"));
themeChoiceButtons.forEach((button) => {
  button.addEventListener("click", () => setTheme(button.dataset.themeChoice));
});

homeClockModeButtons.forEach((button) => {
  button.addEventListener("click", () => setHomeClockMode(button.dataset.homeClockMode));
});
homeClockFormatButton.addEventListener("click", () => {
  homeClockIs24Hour = !homeClockIs24Hour;
  updateHomeClock();
});
homeClockSecondsButton.addEventListener("click", () => {
  homeClockShowsSeconds = !homeClockShowsSeconds;
  updateHomeClock();
});

calculateTab.addEventListener("click", () => {
  const isDesktop = window.matchMedia("(min-width: 761px)").matches;
  if (isDesktop && calculateTab.classList.contains("active")) {
    toggleSidebarSubmenu(calculateTab, calculatorSubmenu);
    return;
  }

  selectTool(calculateTab);
  if (!isDesktop) openCalculatorChooser();
});
sidebarCalculatorItems.forEach((item) => {
  item.addEventListener("click", () => {
    selectTool(calculateTab);
    selectCalculator(item.dataset.calculatorTarget);
  });
});
changeCalculatorButton.addEventListener("click", openCalculatorChooser);
calculatorOptions.forEach((option) => {
  option.addEventListener("click", () => {
    const cardId = option.dataset.calculatorTarget;
    calculatorDialog.close();
    selectCalculator(cardId);
  });
});
document.getElementById("closeCalculatorDialog").addEventListener("click", () => {
  calculatorDialog.close();
});
calculatorDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") calculatorDialog.close();
});
calculatorDialog.addEventListener("click", (event) => {
  if (event.target === calculatorDialog) calculatorDialog.close();
});
appsTab.addEventListener("click", () => {
  const isDesktop = window.matchMedia("(min-width: 761px)").matches;
  if (isDesktop && appsTab.classList.contains("active")) {
    toggleSidebarSubmenu(appsTab, appsSubmenu);
    return;
  }

  showAppChoices();
  selectTool(appsTab);
});
openStockAppButton.addEventListener("click", () => {
  showAppView(stockSupervisorView, openStockAppButton);
  showStockFeature(incomingExpView, openIncomingExpButton);
});
openExpGuideAppButton.addEventListener("click", () => {
  showAppView(expGuideView, openExpGuideAppButton);
  void loadExpGuideDocument();
});
editExpGuideButton.addEventListener("click", openExpGuideEditor);
document.getElementById("closeExpGuideEditor").addEventListener("click", () => expGuideEditorDialog.close());
document.getElementById("cancelExpGuideEditor").addEventListener("click", () => expGuideEditorDialog.close());
document.getElementById("addExpGuideBlock").addEventListener("click", () => {
  expGuideEditorDraft = readExpGuideEditorDraft();
  expGuideEditorDraft.push({ type: "paragraph", text: "" });
  renderExpGuideEditor();
  expGuideEditorBlocks.lastElementChild.querySelector("textarea").focus();
});
expGuideEditorForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (expGuideSaveInProgress) return;
  const blocks = readExpGuideEditorDraft().map((block) => ({ ...block, text: block.text.trim() }));
  if (!isValidExpGuideDocument(blocks)) {
    expGuideEditorStatus.textContent = translate("expGuideInvalidContent");
    return;
  }

  expGuideSaveInProgress = true;
  saveExpGuideEditorButton.disabled = true;
  expGuideEditorStatus.textContent = translate("expGuideSaving");
  try {
    await persistExpGuideDocument(blocks);
    expGuideBlocks = blocks;
    expGuideDocumentLoaded = true;
    renderExpGuideContent();
    expGuideStatus.textContent = translate("expGuideSaveSuccess");
    expGuideEditorDialog.close();
  } catch (error) {
    console.error("Could not save the EXP guide.", error);
    expGuideEditorStatus.textContent = translate("expGuideSaveError");
  } finally {
    expGuideSaveInProgress = false;
    saveExpGuideEditorButton.disabled = false;
  }
});
openInventoryCatalogAppButton.addEventListener("click", () => {
  openInventoryCatalog(inventoryCatalogMenuItem);
});
openGiftSetSlowMoveAppButton.addEventListener("click", () => {
  openGiftSetSlowMove(openGiftSetSlowMoveAppButton);
});
openBabyArtworkStudioButton.addEventListener("click", () => {
  selectTool(appsTab);
  showAppView(babyArtworkStudioView, openBabyArtworkStudioButton);
  babyArtworkStudioView.querySelector("h2").focus();
});
sidebarAppItems.forEach((item) => {
  item.addEventListener("click", () => {
    document.getElementById(item.dataset.appTarget).click();
  });
});
inventoryReportsButton.addEventListener("click", () => toggleSidebarSubmenu(inventoryReportsButton, inventorySubmenu));
gamesMenuButton.addEventListener("click", () => toggleSidebarSubmenu(gamesMenuButton, gamesSubmenu));
let klaKloukWasFullscreen = false;
function updateKlaKloukFullscreenButton() {
  const isFullscreen = document.fullscreenElement === klaKloukGameFrame;
  const labelKey = isFullscreen ? "exitGameFullscreen" : "enterGameFullscreen";
  klaKloukFullscreenButton.setAttribute("aria-pressed", String(isFullscreen));
  klaKloukFullscreenLabel.dataset.i18n = labelKey;
  klaKloukFullscreenLabel.textContent = translate(labelKey);
  if (isFullscreen) klaKloukFullscreenStatus.hidden = true;
  if (klaKloukWasFullscreen && !isFullscreen) showAppChoices();
  klaKloukWasFullscreen = isFullscreen;
}

async function toggleKlaKloukFullscreen() {
  klaKloukFullscreenStatus.hidden = true;
  try {
    if (document.fullscreenElement === klaKloukGameFrame) {
      await document.exitFullscreen();
      return;
    }
    if (typeof klaKloukGameFrame.requestFullscreen !== "function") {
      throw new Error("Fullscreen API is not supported in this browser.");
    }
    await klaKloukGameFrame.requestFullscreen();
  } catch (error) {
    console.error("Could not toggle the Kla Klouk game fullscreen mode.", error);
    klaKloukFullscreenStatus.textContent = translate("gameFullscreenUnavailable");
    klaKloukFullscreenStatus.hidden = false;
  }
}

klaKloukFullscreenButton.addEventListener("click", () => {
  void toggleKlaKloukFullscreen();
});
document.addEventListener("fullscreenchange", updateKlaKloukFullscreenButton);
function isKlaKloukGameLoaded() {
  const expectedUrl = new URL(klaKloukGameFrame.dataset.src, document.baseURI).href;
  try {
    const gameDocument = klaKloukGameFrame.contentDocument;
    return Boolean(
      gameDocument &&
      gameDocument.URL === expectedUrl &&
      gameDocument.readyState === "complete" &&
      gameDocument.getElementById("roundNumber")
    );
  } catch {
    return false;
  }
}

function finishKlaKloukGameLoad() {
  if (klaKloukGameFrame.dataset.loading !== "true") return;
  const loaded = isKlaKloukGameLoaded();
  klaKloukGameFrame.dataset.loaded = String(loaded);
  klaKloukGameFrame.dataset.loading = "false";
  klaKloukFullscreenStatus.hidden = loaded;
  if (!loaded) klaKloukFullscreenStatus.textContent = translate("gameLoadFailed");
}

klaKloukGameFrame.addEventListener("load", finishKlaKloukGameLoad);
klaKloukGameFrame.addEventListener("error", finishKlaKloukGameLoad);
function updateLuckySpinFullscreenButton() {
  const isFullscreen = document.fullscreenElement === luckySpinGameView;
  const labelKey = isFullscreen ? "exitGameFullscreen" : "enterGameFullscreen";
  luckySpinFullscreenButton.setAttribute("aria-pressed", String(isFullscreen));
  luckySpinFullscreenLabel.dataset.i18n = labelKey;
  luckySpinFullscreenLabel.textContent = translate(labelKey);
  luckySpinGameView.classList.toggle("is-fullscreen", isFullscreen);
  if (isFullscreen) luckySpinFullscreenStatus.hidden = true;
}

function attachLuckySpinFullscreenEscapeHandler() {
  try {
    const gameDocument = luckySpinGameFrame.contentDocument;
    if (!gameDocument || gameDocument.URL === "about:blank") return;
    gameDocument.addEventListener("keydown", handleLuckySpinFullscreenEscape, true);
  } catch (error) {
    console.warn("Could not attach ESC handling inside the lucky spin frame.", error);
  }
}

function handleLuckySpinFullscreenEscape(event) {
  if (event.key !== "Escape" || document.fullscreenElement !== luckySpinGameView) return;
  event.preventDefault();
  void document.exitFullscreen().catch((error) => {
    console.error("Could not exit lucky spin fullscreen mode.", error);
    luckySpinFullscreenStatus.textContent = translate("gameFullscreenUnavailable");
    luckySpinFullscreenStatus.hidden = false;
  });
}

async function toggleLuckySpinFullscreen() {
  luckySpinFullscreenStatus.hidden = true;
  try {
    if (document.fullscreenElement === luckySpinGameView) {
      await document.exitFullscreen();
      return;
    }
    attachLuckySpinFullscreenEscapeHandler();
    if (typeof luckySpinGameView.requestFullscreen !== "function") {
      throw new Error("Fullscreen API is not supported in this browser.");
    }
    await luckySpinGameView.requestFullscreen();
  } catch (error) {
    console.error("Could not toggle lucky spin fullscreen mode.", error);
    luckySpinFullscreenStatus.textContent = translate("gameFullscreenUnavailable");
    luckySpinFullscreenStatus.hidden = false;
  }
}

luckySpinFullscreenButton.addEventListener("click", () => {
  void toggleLuckySpinFullscreen();
});
document.addEventListener("keydown", handleLuckySpinFullscreenEscape, true);
document.addEventListener("fullscreenchange", updateLuckySpinFullscreenButton);
luckySpinGameFrame.addEventListener("load", () => {
  luckySpinFullscreenButton.disabled = false;
  attachLuckySpinFullscreenEscapeHandler();
  if (!luckySpinGameView.hidden) luckySpinGameFrame.focus();
});
luckySpinGameMenuItem.addEventListener("click", () => {
  if (!luckySpinGameFrame.hasAttribute("src") || luckySpinGameFrame.getAttribute("src") === "about:blank") {
    luckySpinGameFrame.src = luckySpinGameFrame.dataset.src;
  }
  selectTool(appsTab);
  showAppView(luckySpinGameView, luckySpinGameMenuItem);
  luckySpinGameFrame.focus();
});
klaKloukGameMenuItem.addEventListener("click", () => {
  if (!isKlaKloukGameLoaded() && klaKloukGameFrame.dataset.loading !== "true") {
    klaKloukFullscreenStatus.hidden = true;
    klaKloukGameFrame.dataset.loading = "true";
    klaKloukGameFrame.src = klaKloukGameFrame.dataset.src;
  }
  selectTool(appsTab);
  showAppView(klaKloukGameView, klaKloukGameMenuItem);
  klaKloukGameHeading.focus();
});

function isTypingGameLoaded() {
  const expectedUrl = new URL(typingGameFrame.dataset.src, document.baseURI).href;
  try {
    const gameDocument = typingGameFrame.contentDocument;
    return Boolean(
      gameDocument &&
      gameDocument.URL === expectedUrl &&
      gameDocument.readyState === "complete" &&
      gameDocument.getElementById("menuView")
    );
  } catch {
    return false;
  }
}

function finishTypingGameFrameLoad() {
  if (typingGameFrame.dataset.loading !== "true") return;
  const loaded = isTypingGameLoaded();
  typingGameFrame.dataset.loaded = String(loaded);
  typingGameFrame.dataset.loading = "false";
  typingGameFrameStatus.hidden = loaded;
  typingGameFullscreenButton.disabled = !loaded;
  typingGameLoading.hidden = true;
  if (loaded) {
    attachTypingGameFullscreenEscapeHandler();
    if (!typingGameView.hidden) typingGameFrame.focus();
  } else {
    typingGameFrameStatus.textContent = translate("typingGameLoadFailed");
  }
}

function unloadTypingGameFrame() {
  typingGameFrame.dataset.loaded = "false";
  typingGameFrame.dataset.loading = "false";
  typingGameFullscreenButton.disabled = true;
  typingGameLoading.hidden = true;
  if (typingGameFrame.hasAttribute("src") && typingGameFrame.getAttribute("src") !== "about:blank") {
    typingGameFrame.src = "about:blank";
  }
  typingGameFrameStatus.hidden = true;
}

function preloadTypingGameFrame() {
  if (typingGameFrame.dataset.loading === "true" || isTypingGameLoaded()) return;
  typingGameFrameStatus.hidden = true;
  typingGameFullscreenStatus.hidden = true;
  typingGameFullscreenButton.disabled = true;
  typingGameLoading.hidden = false;
  typingGameFrame.dataset.loading = "true";
  typingGameFrame.src = typingGameFrame.dataset.src;
}

function updateTypingGameFullscreenButton() {
  const isFullscreen = document.fullscreenElement === typingGameFrame;
  const labelKey = isFullscreen ? "exitGameFullscreen" : "enterGameFullscreen";
  typingGameFullscreenButton.setAttribute("aria-pressed", String(isFullscreen));
  typingGameFullscreenLabel.dataset.i18n = labelKey;
  typingGameFullscreenLabel.textContent = translate(labelKey);
  if (isFullscreen) typingGameFullscreenStatus.hidden = true;
}

function handleTypingGameFullscreenEscape(event) {
  if (event.key !== "Escape" || document.fullscreenElement !== typingGameFrame) return;
  event.preventDefault();
  void document.exitFullscreen().catch((error) => {
    console.error("Could not exit the typing game fullscreen mode.", error);
    typingGameFullscreenStatus.textContent = translate("gameFullscreenUnavailable");
    typingGameFullscreenStatus.hidden = false;
  });
}

function attachTypingGameFullscreenEscapeHandler() {
  const gameDocument = typingGameFrame.contentDocument;
  if (!gameDocument || gameDocument.URL === "about:blank") return;
  gameDocument.addEventListener("keydown", handleTypingGameFullscreenEscape, true);
}

async function toggleTypingGameFullscreen() {
  typingGameFullscreenStatus.hidden = true;
  try {
    if (document.fullscreenElement === typingGameFrame) {
      await document.exitFullscreen();
      return;
    }
    attachTypingGameFullscreenEscapeHandler();
    if (typeof typingGameFrame.requestFullscreen !== "function") {
      throw new Error("Fullscreen API is not supported in this browser.");
    }
    await typingGameFrame.requestFullscreen();
  } catch (error) {
    console.error("Could not toggle the typing game fullscreen mode.", error);
    typingGameFullscreenStatus.textContent = translate("gameFullscreenUnavailable");
    typingGameFullscreenStatus.hidden = false;
  }
}

typingGameFullscreenButton.addEventListener("click", () => {
  void toggleTypingGameFullscreen();
});
document.addEventListener("keydown", handleTypingGameFullscreenEscape, true);
document.addEventListener("fullscreenchange", updateTypingGameFullscreenButton);
typingGameFrame.addEventListener("load", finishTypingGameFrameLoad);
typingGameFrame.addEventListener("error", finishTypingGameFrameLoad);
typingGameMenuItem.addEventListener("pointerenter", preloadTypingGameFrame);
typingGameMenuItem.addEventListener("focus", preloadTypingGameFrame);
typingGameMenuItem.addEventListener("click", () => {
  preloadTypingGameFrame();
  selectTool(appsTab);
  showAppView(typingGameView, typingGameMenuItem);
  typingGameFrame.focus();
});

sidebarInventoryItems.forEach((item) => {
  item.addEventListener("click", () => {
    if (item.dataset.inventoryTarget === "reports") openInventoryReports(item);
    else if (item.dataset.inventoryTarget === "catalog") openInventoryCatalog(item);
  else if (item.dataset.inventoryTarget === "stock-alerts") openStockAlerts(item);
  });
});
document.getElementById("refreshInventoryReports").addEventListener("click", loadInventoryReports);
inventoryReportsRows.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-inventory-report-action]");
  if (!actionButton || currentUserRole !== "admin" || inventoryReportSaveInProgress) return;
  const report = inventoryReports.find((item) => item.id === actionButton.dataset.inventoryReportId);
  if (!report) return;
  if (actionButton.dataset.inventoryReportAction === "edit") editInventoryReport(report);
  else if (actionButton.dataset.inventoryReportAction === "delete") void deleteInventoryReport(report);
});
cancelInventoryReportEditButton.addEventListener("click", resetInventoryReportForm);
document.getElementById("stockAlertsRefresh").addEventListener("click", () => {
  void loadStockWithdrawals();
});
stockWithdrawalForm.addEventListener("submit", saveStockWithdrawal);
cancelStockWithdrawalEditButton.addEventListener("click", resetStockWithdrawalForm);
stockWithdrawalList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-stock-withdrawal-action]");
  if (!actionButton || currentUserRole !== "admin" || stockWithdrawalSaveInProgress) return;
  const { stockWithdrawalAction: action, stockWithdrawalId: id } = actionButton.dataset;
  if (action === "edit") editStockWithdrawal(id);
  else if (action === "delete") void deleteStockWithdrawal(id);
});
stockWithdrawalList.addEventListener("change", (event) => {
  const reviewSelect = event.target.closest("[data-stock-withdrawal-review]");
  if (!reviewSelect) return;
  void updateStockWithdrawalReviewStatus(
    reviewSelect.dataset.stockWithdrawalId,
    reviewSelect.value,
    reviewSelect
  );
});
stockWithdrawalSearch.addEventListener("input", renderStockWithdrawals);
stockWithdrawalTypeFilter.addEventListener("change", renderStockWithdrawals);
stockExpiryNoticeDays.addEventListener("change", saveStockExpiryNoticeDays);
stockProductSelect.addEventListener("change", handleStockProductSelection);
stockInventoryForm.addEventListener("submit", saveStockInventoryBatch);
cancelStockBatchEditButton.addEventListener("click", resetStockInventoryForm);
inventoryCatalogSearch.addEventListener("input", () => {
  inventoryCatalogPage = 0;
  if (inventoryCatalogEntries.length) renderInventoryCatalog();
});
inventoryCatalogCategoryFilter.addEventListener("change", () => {
  inventoryCatalogPage = 0;
  if (inventoryCatalogEntries.length) renderInventoryCatalog();
});
inventoryCatalogBrandFilter.addEventListener("change", () => {
  inventoryCatalogPage = 0;
  if (inventoryCatalogEntries.length) renderInventoryCatalog();
});
inventoryCatalogImportButton.addEventListener("click", () => inventoryCatalogExcelInput.click());
inventoryCatalogExportButton.addEventListener("click", exportInventoryCatalogToExcel);
inventoryCatalogExcelInput.addEventListener("change", importInventoryCatalogFromExcel);
inventoryCatalogClearButton.addEventListener("click", clearInventoryCatalog);
addInventoryCatalogEntryButton.addEventListener("click", () => openInventoryCatalogEditor());
inventoryCatalogRows.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-catalog-action]");
  if (actionButton) {
    if (currentUserRole !== "admin") return;
    const entry = inventoryCatalogEntries.find((item) => item.code === actionButton.dataset.catalogCode);
    if (!entry) return;
    if (actionButton.dataset.catalogAction === "edit") openInventoryCatalogEditor(entry);
    else if (actionButton.dataset.catalogAction === "delete") void deleteInventoryCatalogEntry(entry);
    return;
  }

  const row = event.target.closest("tr[data-catalog-code]");
  if (!row) return;
  const entry = inventoryCatalogEntries.find((item) => item.code === row.dataset.catalogCode);
  if (!entry) return;
  const canManageCatalog = currentUserRole === "admin" && !inventoryCatalogOverridesLoadError;
  inventoryCatalogDetailCode.textContent = entry.code;
  inventoryCatalogDetailDescription.textContent = entry.description || "-";
  inventoryCatalogDetailCategory.textContent = entry.category || "-";
  inventoryCatalogDetailBrand.textContent = entry.brand || "-";
  inventoryCatalogDetailCost.textContent = formatCatalogMoney(entry.cost);
  inventoryCatalogDetailPrice.textContent = formatCatalogMoney(entry.price);
  inventoryCatalogDetail.hidden = false;
  inventoryCatalogDetailEdit.hidden = !canManageCatalog;
  inventoryCatalogDetailEdit.onclick = () => openInventoryCatalogEditor(entry);
  inventoryCatalogDetail.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
inventoryCatalogEditorForm.addEventListener("submit", saveInventoryCatalogEntry);
document.getElementById("closeInventoryCatalogEditor").addEventListener("click", () => {
  inventoryCatalogEditor.close();
});
document.getElementById("cancelInventoryCatalogEdit").addEventListener("click", () => {
  inventoryCatalogEditor.close();
});
inventoryCatalogEditor.addEventListener("close", resetInventoryCatalogEditor);
inventoryCatalogPreviousButton.addEventListener("click", () => {
  inventoryCatalogPage -= 1;
  renderInventoryCatalog();
});
inventoryCatalogNextButton.addEventListener("click", () => {
  inventoryCatalogPage += 1;
  renderInventoryCatalog();
});
document.getElementById("lookupInventoryBarcode").addEventListener("click", lookupInventoryBarcode);
scanInventoryBarcodeButton.addEventListener("click", startInventoryBarcodeScanner);
document.getElementById("closeInventoryScanner").addEventListener("click", () => inventoryScannerDialog.close());
inventoryScannerDialog.addEventListener("cancel", () => {
  inventoryScannerStopRequested = true;
});
inventoryScannerDialog.addEventListener("close", () => {
  inventoryScannerStopRequested = true;
  if (!inventoryScannerIsStarting) stopInventoryBarcodeScanner();
  if (activeMobileNavigation === "scan") setMobileNavigation("reports");
});
inventoryScannerDialog.addEventListener("click", (event) => {
  if (event.target === inventoryScannerDialog) inventoryScannerDialog.close();
});
inventoryBarcode.addEventListener("input", () => {
  if (inventoryProductDetailsCode && inventoryBarcode.value.trim() !== inventoryProductDetailsCode) {
    inventoryDescription.value = "";
    inventoryCategory.value = "";
    inventoryBrand.value = "";
    inventoryProductDetailsCode = "";
    inventoryStatus.textContent = "";
  } else if (inventoryStatus.textContent === translate("inventoryCodeSuggestionPrompt")) {
    inventoryStatus.textContent = "";
  }
  updateInventoryBarcodeSuggestions();
});
inventoryBarcode.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" && !inventoryBarcodeSuggestions.hidden) {
    const firstSuggestion = inventoryBarcodeSuggestions.querySelector(".inventory-code-suggestion");
    if (firstSuggestion) {
      event.preventDefault();
      firstSuggestion.focus();
    }
    return;
  }
  if (event.key === "Enter") {
    event.preventDefault();
    const suggestions = inventoryBarcodeSuggestions.querySelectorAll(".inventory-code-suggestion");
    if (suggestions.length === 1) {
      suggestions[0].click();
    } else if (suggestions.length > 1) {
      suggestions[0].focus();
    } else {
      lookupInventoryBarcode();
    }
  }
});
inventoryReportForm.addEventListener("submit", saveInventoryReport);
inventorySearch.addEventListener("input", renderInventoryReports);
document.getElementById("exportInventoryReports").addEventListener("click", exportInventoryReports);
openIncomingExpButton.addEventListener("click", () => showStockFeature(incomingExpView, openIncomingExpButton));
openCompanyCategoryDialogButton.addEventListener("click", () => {
  companyCategoryDialog.showModal();
  openCompanyCategoryDialogButton.setAttribute("aria-expanded", "true");
});
closeCompanyCategoryDialogButton.addEventListener("click", () => companyCategoryDialog.close());
companyCategoryDialog.addEventListener("close", () => {
  openCompanyCategoryDialogButton.setAttribute("aria-expanded", "false");
});
companyCategoryDialog.addEventListener("click", (event) => {
  if (event.target === companyCategoryDialog) companyCategoryDialog.close();
});
companyCategoryOptions.forEach((option) => {
  option.addEventListener("click", () => selectCompanyCategory(option));
});
companyConditionSearch.addEventListener("input", filterCompanyConditions);
document.querySelectorAll("[data-app-back]").forEach((button) => {
  button.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 760px)").matches) {
      showLandingPanel();
      document.querySelector(".mobile-home-dashboard")?.scrollIntoView({ block: "start" });
      return;
    }
    let selectedButton = luckySpinGameMenuItem;
    if (button.closest("#stockSupervisorView")) selectedButton = openStockAppButton;
    if (button.closest("#expGuideView")) selectedButton = openExpGuideAppButton;
    if (button.closest("#inventoryReportsView")) selectedButton = inventoryReportsButton;
    if (button.closest("#giftSetSlowMoveView")) selectedButton = openGiftSetSlowMoveAppButton;
    if (button.closest("#stockAlertsView")) selectedButton = inventoryReportsButton;
    if (button.closest("#babyArtworkStudioView")) {
      selectedButton = window.matchMedia("(min-width: 761px)").matches
        ? babyArtworkStudioMenuItem
        : openBabyArtworkStudioButton;
    }
    if (button.closest("#inventoryCatalogView")) {
      selectedButton = window.matchMedia("(min-width: 761px)").matches
        ? inventoryReportsButton
        : openInventoryCatalogAppButton;
    }
    if (button.closest("#klaKloukGameView")) selectedButton = klaKloukGameMenuItem;
    if (button.closest("#typingGameView")) selectedButton = typingGameMenuItem;
    if (button.closest("#luckySpinGameView")) selectedButton = luckySpinGameMenuItem;
    showAppChoices();
    selectedButton.focus();
  });
});

window.addEventListener("message", (event) => {
  if (event.source !== giftSetSlowMoveView?.querySelector("iframe")?.contentWindow) return;
  if (event.data?.type !== "gift-set-back-to-apps") return;

  if (window.matchMedia("(max-width: 760px)").matches) {
    showLandingPanel();
    document.querySelector(".mobile-home-dashboard")?.scrollIntoView({ block: "start" });
  } else {
    showAppChoices();
    openGiftSetSlowMoveAppButton?.focus();
  }
});


function formatExpDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const month = monthNames[date.getMonth()];
  return `${day}-${month}-${date.getFullYear()}`;
}

function readExpDateParts(dateFields) {
  if (!dateFields || !dateFields.day || !dateFields.month || !dateFields.year) return null;
  const day = Number(dateFields.day.value);
  const month = Number(dateFields.month.value);
  const year = Number(dateFields.year.value);
  if (!day || !month || !year) return null;
  return [year, month, day];
}

function initializeExpYearSelect(select, selectedYear = 2026) {
  if (!select) return;

  const fragment = document.createDocumentFragment();
  for (let year = 1900; year <= 2100; year += 1) {
    const option = document.createElement("option");
    option.value = String(year);
    option.textContent = String(year);
    option.selected = year === selectedYear;
    fragment.appendChild(option);
  }
  select.replaceChildren(fragment);
}

const expDirectForm = document.getElementById("expDirectForm");
const expDirectManufactureDate = {
  day: document.getElementById("expDirectDay"),
  month: document.getElementById("expDirectMonth"),
  year: document.getElementById("expDirectYear")
};
initializeExpYearSelect(expDirectManufactureDate.year, 2026);
const expDirectYears = document.getElementById("expDirectYears");
const expDirectMonths = document.getElementById("expDirectMonths");
const expDirectResultDate = document.getElementById("expDirectResultDate");
const expDirectCalculationDetail = document.getElementById("expDirectCalculationDetail");

function updateDirectExpExpiration() {
  if (!expDirectManufactureDate || !expDirectYears || !expDirectMonths) return;

  const dateParts = readExpDateParts(expDirectManufactureDate);
  const years = Math.max(0, Number(expDirectYears.value) || 0);
  const months = Math.max(0, Number(expDirectMonths.value) || 0);
  if (!dateParts) return;

  const originalMonth = dateParts[1] - 1;
  const originalDay = dateParts[2];
  const totalMonths = years * 12 + months;
  const targetMonthIndex = originalMonth + totalMonths;
  const targetYear = dateParts[0] + Math.floor(targetMonthIndex / 12);
  const targetMonth = ((targetMonthIndex % 12) + 12) % 12;
  const lastDay = new Date(targetYear, targetMonth + 1, 0).getDate();
  const expiration = new Date(targetYear, targetMonth, Math.min(originalDay, lastDay));

  expDirectResultDate.textContent = formatExpDate(expiration);
  expDirectCalculationDetail.textContent =
    `${formatExpDate(new Date(dateParts[0], originalMonth, originalDay))} + ` +
    `${years ? `${years} ${translate("expYearLabel")} ` : ""}` +
    `${months ? `${months} ${translate("expMonthLabel")}` : ""}`.trim();
}

expDirectForm?.addEventListener("input", updateDirectExpExpiration);
expDirectForm?.addEventListener("change", updateDirectExpExpiration);
expDirectForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  updateDirectExpExpiration();
});
document.getElementById("aboutButton").addEventListener("click", () => {
  aboutDialog.showModal();
});
document.getElementById("feedbackButton").addEventListener("click", () => {
  feedbackDialog.showModal();
  void openFeedbackWorkspace();
});
document.getElementById("closeFeedback").addEventListener("click", () => {
  feedbackDialog.close();
});
feedbackForm.addEventListener("submit", submitFeedback);
document.getElementById("feedbackSignOut").addEventListener("click", () => {
  void signOutFeedbackUser();
});
document.getElementById("feedbackSubmitTab").addEventListener("click", () => {
  setFeedbackView("submit");
});
document.getElementById("feedbackHistoryTab").addEventListener("click", () => {
  setFeedbackView("history");
});
feedbackNotificationButton.addEventListener("click", () => {
  void toggleFeedbackNotificationDropdown();
});
feedbackNotificationMarkAll.addEventListener("click", () => {
  void markFeedbackNotificationRead(null, true);
});
document.addEventListener("click", (event) => {
  if (!feedbackNotificationContainer.contains(event.target)) {
    feedbackNotificationDropdown.hidden = true;
    feedbackNotificationButton.setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !feedbackNotificationDropdown.hidden) {
    feedbackNotificationDropdown.hidden = true;
    feedbackNotificationButton.setAttribute("aria-expanded", "false");
    feedbackNotificationButton.focus();
  }
});
window.addEventListener("resize", () => {
  if (!feedbackNotificationDropdown.hidden) positionFeedbackNotificationDropdown();
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && hasFeedbackNotificationSession()) {
    void loadFeedbackNotifications({ silent: true });
  }
});
window.addEventListener("focus", () => {
  if (hasFeedbackNotificationSession()) void loadFeedbackNotifications({ silent: true });
});
window.setInterval(() => {
  if (document.visibilityState === "visible" && hasFeedbackNotificationSession()) {
    void loadFeedbackNotifications({ silent: true });
  }
}, 60000);
document.getElementById("feedbackDetailBack").addEventListener("click", () => {
  setFeedbackView("history");
});
document.getElementById("feedbackSearch").addEventListener("input", renderFeedbackHistory);
document.getElementById("feedbackCategoryFilter").addEventListener("change", renderFeedbackHistory);
document.getElementById("feedbackStatusFilter").addEventListener("change", renderFeedbackHistory);
feedbackMessage.addEventListener("input", updateFeedbackCharacterCount);
document.getElementById("feedbackSubject").addEventListener("input", (event) => {
  event.currentTarget.setCustomValidity("");
});
feedbackDialog.addEventListener("click", (event) => {
  if (event.target === feedbackDialog) feedbackDialog.close();
});
settingsButton.addEventListener("click", () => {
  if (window.matchMedia("(min-width: 761px)").matches) {
    settingsButton.setAttribute("aria-expanded", String(settingsSubmenu.hidden));
    updateSettingsSubmenu();
    return;
  }
  settingsDialog.showModal();
});
document.getElementById("closeAbout").addEventListener("click", () => {
  aboutDialog.close();
});
document.getElementById("closeSettings").addEventListener("click", () => {
  settingsDialog.close();
});
aboutDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") aboutDialog.close();
});
aboutDialog.addEventListener("click", (event) => {
  if (event.target === aboutDialog) aboutDialog.close();
});
settingsDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") settingsDialog.close();
});
settingsDialog.addEventListener("click", (event) => {
  if (event.target === settingsDialog) settingsDialog.close();
});
window.setTimeout(() => {
  if (!intro.classList.contains("entering-user")) {
    intro.classList.add("dismissed");
  }
}, 250);

renderExpGuideContent();
setLanguage("km");
initializeHomeClock();
initializeStockExpiryNoticeDays();
const savedTheme = localStorage.getItem("dragon-calculator-theme");
setTheme(["light", "nature", "khmer", "galaxy", "dark"].includes(savedTheme) ? savedTheme : "dark");
void loadCompanyConditionsDocument();
void initializeUserAccess();
updateSidebarSubmenus(true);
updateSettingsSubmenu();
setSidebarCollapsed(localStorage.getItem("dragon-calculator-sidebar-collapsed") === "true");
updateDirectExpExpiration();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // The app still works normally if offline caching is unavailable.
    });
  });
}
