(() => {
  const categories = [
    { id: "discount-sale", label: { km: "បញ្ចុះតម្លៃ", en: "Discount", zh: "折扣" } },
    { id: "price", label: { km: "តម្លៃទំនិញ", en: "Price", zh: "商品价格" } },
    { id: "buy-two-get-one", label: { km: "ទិញ ២ ថែម ១", en: "Buy 2 Get 1", zh: "买二送一" } }
  ];

  const templates = [
    {
      id: "user-save-price",
      category: "discount-sale",
      name: { km: "សន្សំលើតម្លៃ", en: "Save on Price", zh: "优惠价格" },
      layout: "user-save-price",
      ratio: "A4",
      palette: { background: "#ffffff", accent: "#ed1c24", text: "#ed1c24" },
      decorations: false,
      copy: {
        km: { headline: "", description: "សន្សំ", eyebrow: "", offer: "$1.50", footer: "", originalPrice: "$27.99", promotionPrice: "$25.99" },
        en: { headline: "", description: "Save", eyebrow: "", offer: "$1.50", footer: "", originalPrice: "$27.99", promotionPrice: "$25.99" },
        zh: { headline: "", description: "立省", eyebrow: "", offer: "$1.50", footer: "", originalPrice: "$27.99", promotionPrice: "$25.99" }
      },
      elementLayouts: [
        { id: "original-price", field: "originalPrice", x: 8, y: 17, width: 84, height: 29, fontSize: 470, fontWeight: 700, fontFamily: "english", align: "center", color: "#ffffff" },
        { id: "save-label", field: "subtitle", x: 11, y: 57, width: 49, height: 12, fontSize: 240, fontWeight: 400, fontFamily: "english", italic: true, align: "right", color: "#777777" },
        { id: "save-amount", field: "offer", x: 61, y: 57, width: 28, height: 12, fontSize: 220, fontWeight: 500, fontFamily: "english", align: "left", color: "#ed1c24", backgroundColor: "transparent" },
        { id: "sale-price", field: "promotionPrice", x: 12, y: 74, width: 76, height: 17, fontSize: 520, fontWeight: 500, fontFamily: "english", align: "center", color: "#ed1c24", backgroundColor: "transparent" }
      ]
    },
    {
      id: "user-price",
      category: "price",
      name: { km: "តម្លៃជា $", en: "Dollar Price", zh: "美元价格" },
      layout: "user-price",
      ratio: "A4",
      palette: { background: "#ed1c24", accent: "#ba111a", text: "#ffffff" },
      decorations: false,
      copy: {
        km: { headline: "$10.90", description: "", eyebrow: "", offer: "", footer: "" },
        en: { headline: "$10.90", description: "", eyebrow: "", offer: "", footer: "" },
        zh: { headline: "$10.90", description: "", eyebrow: "", offer: "", footer: "" }
      },
      elementLayouts: [
        { id: "price-top", field: "headline", x: 5, y: 8, width: 90, height: 37, fontSize: 580, fontWeight: 800, fontFamily: "english", align: "center", color: "#ffffff" },
        { id: "price-bottom", field: "headline", x: 5, y: 58, width: 90, height: 37, fontSize: 580, fontWeight: 800, fontFamily: "english", align: "center", color: "#ffffff" }
      ]
    },
    {
      id: "user-percent-off",
      category: "discount-sale",
      name: { km: "បញ្ចុះតម្លៃ ៦០%", en: "60% Off", zh: "六折优惠" },
      layout: "user-percent-off",
      ratio: "A4",
      palette: { background: "#ed1c24", accent: "#ba111a", text: "#ffffff" },
      decorations: false,
      copy: {
        km: { headline: "60", description: "OFF", eyebrow: "", offer: "%", footer: "" },
        en: { headline: "60", description: "OFF", eyebrow: "", offer: "%", footer: "" },
        zh: { headline: "60", description: "OFF", eyebrow: "", offer: "%", footer: "" }
      },
      elementLayouts: [
        { id: "discount-value", field: "headline", x: 5, y: 36, width: 64, height: 28, fontSize: 980, fontWeight: 900, fontFamily: "english", align: "right", color: "#ffffff" },
        { id: "discount-percent", field: "offer", x: 69, y: 38, width: 18, height: 12, fontSize: 390, fontWeight: 700, fontFamily: "english", align: "left", color: "#ffffff" },
        { id: "discount-off", field: "subtitle", x: 69, y: 52, width: 30, height: 13, fontSize: 260, fontWeight: 500, fontFamily: "english", align: "left", color: "#ffffff" }
      ]
    },
    {
      id: "user-buy-two-get-one",
      category: "buy-two-get-one",
      name: { km: "ទិញ ២ ថែម ១", en: "Buy 2 Get 1", zh: "买二送一" },
      layout: "user-buy-two-get-one",
      ratio: "A4",
      palette: { background: "#ed1c24", accent: "#ba111a", text: "#ffffff" },
      decorations: false,
      copy: {
        km: { headline: "ទិញ 2 ថែម 1", description: "", eyebrow: "", offer: "", footer: "" },
        en: { headline: "BUY 2 GET 1", description: "", eyebrow: "", offer: "", footer: "" },
        zh: { headline: "买二送一", description: "", eyebrow: "", offer: "", footer: "" }
      },
      elementLayouts: [
        { id: "offer-top", field: "headline", x: 5, y: 7, width: 90, height: 38, fontSize: 410, fontWeight: 900, fontFamily: "khmer", align: "center", color: "#ffffff" },
        { id: "offer-bottom", field: "headline", x: 5, y: 57, width: 90, height: 38, fontSize: 410, fontWeight: 900, fontFamily: "khmer", align: "center", color: "#ffffff" }
      ]
    }
  ];

  const blankTemplate = {
    id: "custom-blank",
    name: { km: "Artwork ផ្ទាល់ខ្លួន", en: "Custom artwork", zh: "自定义作品" },
    layout: "custom-blank",
    ratio: "4:5",
    palette: { background: "#ffffff", accent: "#e6aebc", text: "#333333" },
    decorations: false,
    copy: { km: {}, en: {}, zh: {} },
    elementLayouts: []
  };

  window.BabyArtworkStudioLibrary = Object.freeze({ categories, templates, blankTemplate });
})();
