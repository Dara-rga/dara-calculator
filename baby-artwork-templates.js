(() => {
  const categories = [
    { id: "discount-sale", label: { km: "បញ្ចុះតម្លៃ", en: "Discount Sale", zh: "折扣促销" } },
    { id: "buy-one-get-one", label: { km: "ទិញ ១ ថែម ១", en: "Buy 1 Get 1 Free", zh: "买一送一" } },
    { id: "special-offer", label: { km: "ការផ្តល់ជូនពិសេស", en: "Special Offer", zh: "特别优惠" } },
    { id: "new-arrival", label: { km: "ទំនិញថ្មី", en: "New Arrival", zh: "新品上市" } },
    { id: "clearance-sale", label: { km: "បញ្ចុះតម្លៃស្តុកចុងក្រោយ", en: "Clearance Sale", zh: "清仓特卖" } },
    { id: "flash-sale", label: { km: "ប្រូម៉ូសិនរយៈពេលខ្លី", en: "Flash Sale", zh: "限时抢购" } },
    { id: "special-bundle", label: { km: "ឈុតផលិតផលពិសេស", en: "Special Bundle", zh: "超值组合" } }
  ];

  const categoryCopy = {
    "discount-sale": {
      km: { eyebrow: "ប្រូម៉ូសិនពិសេស", footer: "របស់ល្អៗ សម្រាប់កូនតូចរបស់អ្នក" },
      en: { eyebrow: "SPECIAL SAVINGS", footer: "Lovely finds for your little one" },
      zh: { eyebrow: "精选优惠", footer: "为您的小宝贝挑选好物" }
    },
    "buy-one-get-one": {
      km: { eyebrow: "ថែមជូនពិសេស", footer: "ចែករំលែកភាពទន់ភ្លន់ជាមួយគ្នា" },
      en: { eyebrow: "A LITTLE EXTRA LOVE", footer: "Share a little softness" },
      zh: { eyebrow: "加倍宠爱", footer: "分享柔软与温暖" }
    },
    "special-offer": {
      km: { eyebrow: "ការផ្តល់ជូនពិសេស", footer: "ផ្តល់ភាពកក់ក្តៅរាល់ថ្ងៃ" },
      en: { eyebrow: "MADE WITH CARE", footer: "A little comfort for every day" },
      zh: { eyebrow: "贴心精选", footer: "每天都多一点温柔" }
    },
    "new-arrival": {
      km: { eyebrow: "មកដល់ថ្មី", footer: "រកឃើញអ្វីដែលកូនអ្នកចូលចិត្ត" },
      en: { eyebrow: "JUST ARRIVED", footer: "Find a new little favorite" },
      zh: { eyebrow: "新品到店", footer: "发现宝宝的新欢" }
    },
    "clearance-sale": {
      km: { eyebrow: "ឱកាសចុងក្រោយ", footer: "ទំនិញមានកំណត់ · កុំឱ្យរំលង" },
      en: { eyebrow: "LAST CHANCE", footer: "Limited pieces · Shop while they last" },
      zh: { eyebrow: "最后机会", footer: "数量有限 · 售完即止" }
    },
    "flash-sale": {
      km: { eyebrow: "ប្រូម៉ូសិនភ្លាមៗ", footer: "ប្រញាប់ឡើង · មានពេលកំណត់" },
      en: { eyebrow: "QUICK LITTLE DEAL", footer: "Hurry · Available for a limited time" },
      zh: { eyebrow: "限时优惠", footer: "抓紧时间 · 限时供应" }
    },
    "special-bundle": {
      km: { eyebrow: "ឈុតពិសេសសម្រាប់កូនតូច", footer: "ជម្រើសតូចៗ តម្លៃកាន់តែល្អ" },
      en: { eyebrow: "A LITTLE BUNDLE OF JOY", footer: "More little essentials, better value" },
      zh: { eyebrow: "宝宝精选组合", footer: "更多必需好物，更超值" }
    }
  };

  const variations = {
    "discount-sale": [
      {
        km: { headline: "របស់ចាំបាច់ តម្លៃកាន់តែស្រួល", description: "ថែទាំកូនតូចដោយក្តីស្រឡាញ់", offer: "បញ្ចុះតម្លៃ ៣០%" },
        en: { headline: "Little essentials, lighter prices.", description: "Thoughtful care for tiny days", offer: "SAVE UP TO 30%" },
        zh: { headline: "宝宝必需好物，价格更贴心", description: "用心呵护每一个小日常", offer: "最高立省 30%" }
      },
      {
        km: { headline: "ផ្តល់រង្វាន់តូចៗ ដល់កូនសម្លាញ់", description: "ជ្រើសរើសរបស់ល្អៗ សម្រាប់គ្រួសារ", offer: "បញ្ចុះ ២០%" },
        en: { headline: "A little treat for your little one.", description: "Lovely picks for growing families", offer: "20% OFF" },
        zh: { headline: "给小宝贝一份甜蜜惊喜", description: "为成长中的家庭精心挑选", offer: "立减 20%" }
      },
      {
        km: { headline: "ថែទាំទន់ភ្លន់ តម្លៃកាន់តែល្អ", description: "របស់ប្រើប្រាស់ប្រចាំថ្ងៃសម្រាប់កូន", offer: "សន្សំបាន ២៥%" },
        en: { headline: "Soft care, sweeter prices.", description: "Everyday favorites for little ones", offer: "SAVE 25%" },
        zh: { headline: "温柔呵护，优惠价格", description: "宝宝日常喜爱的贴心好物", offer: "优惠 25%" }
      }
    ],
    "buy-one-get-one": [
      {
        km: { headline: "ទទួលបានភាពកក់ក្តៅទ្វេដង", description: "របស់ដែលកូនចូលចិត្ត ថែមជូនមួយទៀត", offer: "ទិញ ១ ថែម ១ ឥតគិតថ្លៃ" },
        en: { headline: "More cuddles, more care.", description: "Get another little favorite on us", offer: "BUY 1 · GET 1 FREE" },
        zh: { headline: "加倍拥抱，加倍呵护", description: "再送一件宝宝喜爱的好物", offer: "买一件 · 送一件" }
      },
      {
        km: { headline: "ពីរយ៉ាងដែលកូនតូចស្រឡាញ់", description: "ជ្រើសរើសមួយ ហើយទទួលបានមួយទៀត", offer: "២ សម្រាប់តម្លៃ ១" },
        en: { headline: "Two tiny favorites, one lovely deal.", description: "Pick one and get one more", offer: "2 FOR THE PRICE OF 1" },
        zh: { headline: "两件宝宝心头好，一份暖心优惠", description: "选一件，再带走一件", offer: "两件只需一件价" }
      },
      {
        km: { headline: "មួយសម្រាប់កូន មួយសម្រាប់ចែករំលែក", description: "រីករាយជាមួយរបស់ទន់ៗពីរឈុត", offer: "ទិញមួយ ថែមមួយ" },
        en: { headline: "One to keep, one to share.", description: "Double the softness for your family", offer: "BUY ONE · GET ONE" },
        zh: { headline: "一份留给宝宝，一份分享温暖", description: "为家人加倍准备柔软好物", offer: "买一送一" }
      }
    ],
    "special-offer": [
      {
        km: { headline: "កាដូតូចៗ ពិសេសសម្រាប់កូន", description: "ការផ្តល់ជូនដែលបង្កើតឡើងដោយយកចិត្តទុកដាក់", offer: "បញ្ចុះបន្ថែម ១៥%" },
        en: { headline: "A little something special.", description: "Thoughtful picks, made with care", offer: "EXTRA 15% OFF" },
        zh: { headline: "为小宝贝准备一份特别心意", description: "用心挑选，温柔相伴", offer: "额外优惠 15%" }
      },
      {
        km: { headline: "រីករាយជាមួយពេលវេលាដ៏ស្រស់ស្អាត", description: "របស់ល្អៗ សម្រាប់ថ្ងៃពិសេសរបស់គ្រួសារ", offer: "ទទួលបានការផ្តល់ជូនពិសេស" },
        en: { headline: "Made for little moments.", description: "Lovely finds for your family's special days", offer: "A SPECIAL OFFER" },
        zh: { headline: "珍藏每一个美好小瞬间", description: "为家庭的特别时刻精心挑选", offer: "专属特别优惠" }
      },
      {
        km: { headline: "ថ្ងៃនេះកាន់តែមានន័យ", description: "របស់ថែទាំទន់ភ្លន់ សម្រាប់កូនសម្លាញ់", offer: "សន្សំថ្ងៃនេះ" },
        en: { headline: "Make today a little sweeter.", description: "Gentle essentials for little loves", offer: "SAVE TODAY" },
        zh: { headline: "让今天多一份甜蜜", description: "为心爱的小宝贝准备温柔好物", offer: "今日专享优惠" }
      }
    ],
    "new-arrival": [
      {
        km: { headline: "របស់ថ្មីៗ សម្រាប់ស្នាមញញឹមតូចៗ", description: "ស្វែងយល់ពីផលិតផលថ្មីរបស់យើង", offer: "មកដល់ថ្មី" },
        en: { headline: "Fresh arrivals for tiny smiles.", description: "Meet the newest little essentials", offer: "JUST ARRIVED" },
        zh: { headline: "为宝宝的笑容带来全新选择", description: "认识最新上市的贴心好物", offer: "新品到店" }
      },
      {
        km: { headline: "សូមស្វាគមន៍ សំណព្វចិត្តថ្មីរបស់កូន", description: "ស្វែងរកផលិតផលដែលកូនអ្នកនឹងស្រឡាញ់", offer: "មើល Collection ថ្មី" },
        en: { headline: "Meet their new favorite.", description: "Discover something made for little days", offer: "NEW COLLECTION" },
        zh: { headline: "认识宝宝的新宠", description: "发现专为小小日常打造的好物", offer: "全新系列" }
      },
      {
        km: { headline: "ចាប់ផ្ដើមរដូវកាលថ្មី ដោយភាពទន់ភ្លន់", description: "ជម្រើសថ្មីៗ សម្រាប់កូនតូចរបស់អ្នក", offer: "ស្វែងយល់ផលិតផលថ្មី" },
        en: { headline: "A softer start to a new season.", description: "New essentials for your little one", offer: "EXPLORE WHAT'S NEW" },
        zh: { headline: "以柔软开启新的季节", description: "为您的小宝贝准备全新必需品", offer: "探索新品" }
      }
    ],
    "clearance-sale": [
      {
        km: { headline: "ឱកាសចុងក្រោយ សម្រាប់របស់សំណព្វ", description: "ជ្រើសរើសរបស់ល្អៗ មុនពេលអស់ពីស្តុក", offer: "បញ្ចុះតម្លៃរហូតដល់ ៥០%" },
        en: { headline: "One last chance for lovely finds.", description: "Shop favorites before they're gone", offer: "UP TO 50% OFF" },
        zh: { headline: "最后机会，带走心仪好物", description: "精选商品，售完即止", offer: "最高优惠 50%" }
      },
      {
        km: { headline: "របស់ទន់ៗ តម្លៃចុងក្រោយ", description: "ទំនិញមានកំណត់សម្រាប់កូនតូច", offer: "ការលក់បញ្ចុះតម្លៃចុងក្រោយ" },
        en: { headline: "Soft little finds, final prices.", description: "Limited pieces for little ones", offer: "FINAL SALE" },
        zh: { headline: "柔软好物，最后优惠价", description: "宝宝精选，数量有限", offer: "最后特卖" }
      },
      {
        km: { headline: "រៀបចំកន្លែងសម្រាប់សំណព្វចិត្តថ្មី", description: "ឱកាសពិសេសលើទំនិញដែលនៅសល់", offer: "បញ្ចុះតម្លៃស្តុកចុងក្រោយ" },
        en: { headline: "Make room for new little favorites.", description: "A special price on the last few pieces", offer: "CLEARANCE" },
        zh: { headline: "为新的小惊喜腾出空间", description: "精选库存最后优惠", offer: "清仓特惠" }
      }
    ],
    "flash-sale": [
      {
        km: { headline: "ប្រូម៉ូសិនភ្លាមៗ សម្រាប់តម្រូវការតូចៗ", description: "ឱកាសសន្សំពិសេសក្នុងរយៈពេលខ្លី", offer: "FLASH SALE" },
        en: { headline: "A quick treat for tiny needs.", description: "A little savings moment, just for today", offer: "FLASH SALE" },
        zh: { headline: "宝宝小需求，限时小惊喜", description: "只在今天享受特别优惠", offer: "限时抢购" }
      },
      {
        km: { headline: "របស់ល្អៗ មានពេលកំណត់", description: "កុំរង់ចាំយូរ ឱកាសល្អកំពុងរង់ចាំ", offer: "សម្រាប់ថ្ងៃនេះប៉ុណ្ណោះ" },
        en: { headline: "Good things, gone soon.", description: "Don't wait too long for this little deal", offer: "TODAY ONLY" },
        zh: { headline: "好物优惠，转瞬即逝", description: "别错过这份限时小惊喜", offer: "仅限今日" }
      },
      {
        km: { headline: "ប្រញាប់ឡើង ដើម្បីទទួលបានភាពសន្សំ", description: "ប្រូម៉ូសិនពិសេសបញ្ចប់នៅពាក់កណ្តាលអធ្រាត្រ", offer: "បញ្ចប់ម៉ោង ១២ យប់" },
        en: { headline: "Hurry for extra-soft savings.", description: "This little deal ends at midnight", offer: "ENDS AT MIDNIGHT" },
        zh: { headline: "快来享受柔软好物的限时优惠", description: "这份小惊喜午夜结束", offer: "午夜截止" }
      }
    ],
    "special-bundle": [
      {
        km: { headline: "របស់ចាំបាច់គ្រប់យ៉ាង សម្រាប់កូនតូច", description: "ជ្រើសរើសទាំងអស់ក្នុងឈុតតែមួយ", offer: "ទិញជាឈុត សន្សំបានច្រើន" },
        en: { headline: "Everything little ones need.", description: "A thoughtful collection in one set", offer: "BUNDLE & SAVE" },
        zh: { headline: "宝宝日常所需，一套轻松备齐", description: "精心搭配的实用组合", offer: "组合购买更优惠" }
      },
      {
        km: { headline: "ឈុតកក់ក្តៅ តម្លៃកាន់តែពិសេស", description: "ផលិតផលសមស្រប សម្រាប់ថ្ងៃដ៏ទន់ភ្លន់", offer: "សន្សំ ២០% ពេលទិញជាឈុត" },
        en: { headline: "A cozy set, a sweeter price.", description: "Matching essentials for gentle days", offer: "SAVE 20% IN A SET" },
        zh: { headline: "温馨组合，价格更贴心", description: "为柔软日常搭配的实用好物", offer: "组合立省 20%" }
      },
      {
        km: { headline: "កាដូទន់ភ្លន់ សម្រាប់ថ្ងៃពិសេស", description: "ជ្រើសរើសឈុតដែលគ្រួសារអ្នកនឹងស្រឡាញ់", offer: "ឈុតពិសេស" },
        en: { headline: "Give every day a softer touch.", description: "A lovely bundle for someone special", offer: "SPECIAL BUNDLE" },
        zh: { headline: "为每一天增添一份柔软", description: "送给特别之人的贴心组合", offer: "特别组合" }
      }
    ]
  };

  const templates = [
    { id: "discount-skyburst", category: "discount-sale", name: { km: "បញ្ចុះតម្លៃលើមេឃស្រទន់", en: "Soft Sky Savings", zh: "柔云折扣" }, layout: "discount-skyburst", product: "baby-bottle.svg", palette: ["#dcedf8", "#e7aebc", "#405e73"], variant: 0 },
    { id: "discount-petal-banner", category: "discount-sale", name: { km: "បដាផ្កាតូច", en: "Petal Price Drop", zh: "花瓣降价" }, layout: "discount-petal-banner", product: "baby-wipes.svg", palette: ["#fae7ec", "#d892a4", "#654c5c"], variant: 1 },
    { id: "discount-price-stack", category: "discount-sale", name: { km: "កាតតម្លៃពណ៌ក្រែម", en: "Creamy Price Cards", zh: "奶油价签" }, layout: "discount-price-stack", product: "gift-set.svg", palette: ["#fff1d9", "#d99b70", "#66533f"], variant: 2 },
    { id: "bogo-cloud-pair", category: "buy-one-get-one", name: { km: "ពពកគូស្នេហ៍", en: "Cloud Pair Deal", zh: "云朵双享" }, layout: "bogo-cloud-pair", product: "soft-toy.svg", palette: ["#e6f3fb", "#d98fa5", "#40566e"], variant: 0 },
    { id: "bogo-ribbon-split", category: "buy-one-get-one", name: { km: "ខ្សែបូបញ្ចុះតម្លៃ", en: "Ribbon Duo", zh: "缎带双赠" }, layout: "bogo-ribbon-split", product: "baby-bottle.svg", palette: ["#f8e5e9", "#c8758c", "#65434f"], variant: 1 },
    { id: "bogo-twin-circles", category: "buy-one-get-one", name: { km: "រង្វង់ពីររីករាយ", en: "Twin Circle Treat", zh: "双圆惊喜" }, layout: "bogo-twin-circles", product: "baby-wipes.svg", palette: ["#fff0d9", "#d99c67", "#625040"], variant: 2 },
    { id: "offer-pearl-frame", category: "special-offer", name: { km: "ស៊ុមគុជទន់", en: "Pearl Frame Offer", zh: "珍珠边框礼遇" }, layout: "offer-pearl-frame", product: "gift-set.svg", palette: ["#e8f4ec", "#83a98f", "#3f5b4b"], variant: 0 },
    { id: "offer-star-seal", category: "special-offer", name: { km: "ត្រាផ្កាយពិសេស", en: "Star Seal Surprise", zh: "星星惊喜" }, layout: "offer-star-seal", product: "soft-toy.svg", palette: ["#e8eafa", "#9d96c9", "#514d71"], variant: 1 },
    { id: "offer-corner-note", category: "special-offer", name: { km: "កំណត់ចំណាំជ្រុង", en: "Corner Note Treat", zh: "角落心意" }, layout: "offer-corner-note", product: "baby-bottle.svg", palette: ["#f9e9df", "#d99071", "#664b43"], variant: 2 },
    { id: "arrival-sunrise", category: "new-arrival", name: { km: "ថ្ងៃរះសម្រាប់របស់ថ្មី", en: "New Day Sunrise", zh: "新品晨曦" }, layout: "arrival-sunrise", product: "soft-toy.svg", palette: ["#fff0d8", "#e3ae72", "#5b5143"], variant: 0 },
    { id: "arrival-soft-frame", category: "new-arrival", name: { km: "ស៊ុមស្វាគមន៍ទន់ភ្លន់", en: "Soft Welcome Frame", zh: "柔光上新框" }, layout: "arrival-soft-frame", product: "baby-wipes.svg", palette: ["#e4f1f8", "#85b8d1", "#3c5a70"], variant: 1 },
    { id: "arrival-product-spotlight", category: "new-arrival", name: { km: "ពន្លឺលើផលិតផលថ្មី", en: "Little Product Spotlight", zh: "新品聚光" }, layout: "arrival-product-spotlight", product: "gift-set.svg", palette: ["#f6e8f0", "#ce93b1", "#61475c"], variant: 2 },
    { id: "clearance-diagonal-tape", category: "clearance-sale", name: { km: "បន្ទាត់បញ្ចុះតម្លៃ", en: "Diagonal Deal Tape", zh: "斜纹清仓带" }, layout: "clearance-diagonal-tape", product: "baby-bottle.svg", palette: ["#fce9e4", "#d87970", "#654844"], variant: 0 },
    { id: "clearance-stacked-tags", category: "clearance-sale", name: { km: "ស្លាកតម្លៃជាន់ៗ", en: "Stacked Sale Tags", zh: "叠层折扣签" }, layout: "clearance-stacked-tags", product: "baby-wipes.svg", palette: ["#e8f3ec", "#76a589", "#405e4c"], variant: 1 },
    { id: "clearance-corner-burst", category: "clearance-sale", name: { km: "ពន្លឺឱកាសចុងក្រោយ", en: "Last-Chance Burst", zh: "最后机会放射" }, layout: "clearance-corner-burst", product: "soft-toy.svg", palette: ["#e9edf8", "#828fbe", "#48516f"], variant: 2 },
    { id: "flash-bolt-card", category: "flash-sale", name: { km: "កាតពន្លឺរហ័ស", en: "Quick Bolt Deal", zh: "闪电快抢卡" }, layout: "flash-bolt-card", product: "gift-set.svg", palette: ["#e4f2f8", "#e1a85b", "#43566a"], variant: 0 },
    { id: "flash-time-stripe", category: "flash-sale", name: { km: "ឆ្នូតម៉ោងពិសេស", en: "Limited-Time Stripe", zh: "限时条纹" }, layout: "flash-time-stripe", product: "baby-bottle.svg", palette: ["#f8e7ed", "#d7809a", "#644753"], variant: 1 },
    { id: "flash-radial-seal", category: "flash-sale", name: { km: "ត្រាប្រូម៉ូសិនភ្លាមៗ", en: "Instant Deal Seal", zh: "即刻优惠章" }, layout: "flash-radial-seal", product: "baby-wipes.svg", palette: ["#fff1dc", "#d79555", "#67513a"], variant: 2 },
    { id: "bundle-gift-stack", category: "special-bundle", name: { km: "ឈុតកាដូស្រទន់", en: "Soft Gift Stack", zh: "柔软礼盒组合" }, layout: "bundle-gift-stack", product: "gift-set.svg", palette: ["#e7f2eb", "#91b5a0", "#405b4c"], variant: 0 },
    { id: "bundle-trio-grid", category: "special-bundle", name: { km: "ក្រឡាចត្រង្គរបស់តូចៗ", en: "Tiny Trio Collection", zh: "宝宝三件组合" }, layout: "bundle-trio-grid", product: "soft-toy.svg", palette: ["#e5eff9", "#8baed1", "#40546a"], variant: 1 },
    { id: "bundle-cloud-shelf", category: "special-bundle", name: { km: "ធ្នើពពកកក់ក្តៅ", en: "Cozy Cloud Bundle", zh: "云朵温馨组合" }, layout: "bundle-cloud-shelf", product: "baby-bottle.svg", palette: ["#f8e8ed", "#d99aab", "#634c57"], variant: 2 }
  ].map((template) => ({
    ...template,
    image: `assets/baby-artwork-products/${template.product}`,
    palette: {
      background: template.palette[0],
      accent: template.palette[1],
      text: template.palette[2]
    },
    copy: Object.fromEntries(
      ["km", "en", "zh"].map((language) => [
        language,
        {
          ...categoryCopy[template.category][language],
          ...variations[template.category][template.variant][language]
        }
      ])
    )
  }));

  window.BabyArtworkStudioLibrary = Object.freeze({ categories, templates });
})();
