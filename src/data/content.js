export const CURRENCIES = {
  USD: { code: "USD", label: "USD ($)", symbol: "$", rate: 1 },
  IDR: { code: "IDR", label: "IDR (Rp)", symbol: "Rp", rate: 16000 },
  JPY: { code: "JPY", label: "JPY (¥)", symbol: "¥", rate: 152 },
};

export function formatPrice(usdAmount, currencyCode = "USD") {
  if (currencyCode === "IDR") {
    const idr = Math.round((usdAmount * CURRENCIES.IDR.rate) / 1000) * 1000;
    return `Rp ${idr.toLocaleString("id-ID")}`;
  }
  if (currencyCode === "JPY") {
    const jpy = Math.round((usdAmount * CURRENCIES.JPY.rate) / 100) * 100;
    return `¥${jpy.toLocaleString("ja-JP")}`;
  }
  return `$${usdAmount.toFixed(2)}`;
}

export const I18N = {
  en: {
    nav: {
      reservation: "Reservation",
      gift: "Gift",
    },
    cue: {
      scroll: "Scroll",
    },
    sidebar: {
      finest: "JAPAN’S FINEST",
    },
    home: {
      heroSubtitle: "Fire Tradition & Exclusive Wagyu Beef",
      historyEyebrow: "歴史",
      historyTitle: "HISTORY",
      historyCopy:
        "Born from the quiet lantern-lit alleys of Kyoto, Aozora honors centuries of Japanese culinary discipline. From intimate hinoki counters to certified A5 Matsusaka Beef sourced directly from family ranches, every evening is composed around purity, seasonal rhythm, and open-flame craft.",
      founderEyebrow: "創業者",
      founderCopy:
        "Trained in the austere traditions of Kappo and sumibiyaki kitchens, Master Masayoshi Takeshi believes true hospitality is unspoken. Each cut is rested with patience, kissed by binchotan charcoal, and served at the exact heartbeat of warmth and fragrance.",
      videoEyebrow: "おまかせ",
      videoTitle: "Omakase Video",
      videoCaption:
        "An intimate glimpse behind our counter — where flame, knife, and season move in silence.",
    },
    locations: {
      explore: "Explore →",
      backToTop: "Back to top ↑",
    },
    restaurant: {
      watchStory: "Watch our Story",
      chefEyebrow: "料理長",
      videoEyebrow: "映像",
      menuEyebrow: "お品書き",
      menuTitle: "TASTING MENUS",
      recEyebrow: "受賞歴",
      recTitle: "RECOGNITIONS",
      resEyebrow: "ご予約",
      resTitle: "MAKE A RESERVATION",
      chooseLocationEyebrow: "ご予約 · SELECT LOCATION",
      chooseLocationTitle: "Choose Your Aozora",
      chooseLocationLead:
        "Select a sanctuary to reserve your intimate counter seating.",
    },
    res: {
      guests: "Number of people",
      time: "Time",
      bookNow: "Book Now",
    },
  },
  jp: {
    nav: {
      reservation: "ご予約",
      gift: "ギフト",
    },
    cue: {
      scroll: "スクロール",
    },
    sidebar: {
      finest: "日本の至宝",
    },
    home: {
      heroSubtitle: "炭火の伝統と厳選和牛の美学",
      historyEyebrow: "歴史",
      historyTitle: "歴史 — HISTORY",
      historyCopy:
        "京都の静かな灯りの路地から生まれた青空（Aozora）。檜のカウンターと生産者直送の松阪牛A5ランクを軸に、四季の移ろいと炭火の技を一皿ずつ丁寧にお届けします。",
      founderEyebrow: "創業者",
      founderCopy:
        "割烹と炭火焼の厳しい修行を積んだ創業者・マサヨシ タケシ。「真のもてなしは言葉を超えたところにある」を信条に、備長炭の香りと最適な火入れを追求しています。",
      videoEyebrow: "おまかせ",
      videoTitle: "おまかせ映像",
      videoCaption:
        "炎と包丁、季節が静かに調和するカウンターの裏側をご覧ください。",
    },
    locations: {
      explore: "詳細を見る →",
      backToTop: "トップへ戻る ↑",
    },
    restaurant: {
      watchStory: "ストーリーを観る",
      chefEyebrow: "料理長",
      videoEyebrow: "映像",
      menuEyebrow: "お品書き",
      menuTitle: "コースメニュー",
      recEyebrow: "受賞歴",
      recTitle: "受賞・認定",
      resEyebrow: "ご予約",
      resTitle: "お席のご予約",
      chooseLocationEyebrow: "ご予約 · 店舗選択",
      chooseLocationTitle: "店舗をお選びください",
      chooseLocationLead: "ご希望のカウンター店舗をお選びください。",
    },
    res: {
      guests: "人数",
      time: "お時間",
      bookNow: "予約を確定する",
    },
  },
};

export const RESTAURANTS = {
  marie: {
    id: "marie",
    name: "Marie Aozora",
    wordmark: "MARIE AOZORA",
    city: "JAKARTA",
    country: "Indonesia",
    cityDisplay: "Jakarta, Indonesia",
    kanjiLocation: "店舗・ジャカルタ",
    heroImage: "/images/hero-marie-jakarta.jpg",
    storyTitleEn: ["MARIE AOZORA,", "A RESTAURANT FROM JAPAN"],
    storyTitleJp: ["マリー青空", "ジャカルタの隠れ家"],
    storyLeadEn:
      "An intimate Jakarta sanctuary bringing Kyoto’s quiet precision and certified Matsusaka Wagyu to the heart of Senopati.",
    storyLeadJp:
      "京都の静謐な美意識と認定松阪牛をジャカルタへ届ける、わずか14席の空間。",
    chefName: "KAKASHI SARUTOBI",
    chefKana: "カカシ サルトビ",
    chefImage: "/images/chef-kakashi-sarutobi.jpg",
    chefCopyEn:
      "With over two decades dedicated to open-flame sumibiyaki and seasonal kaiseki, Chef Kakashi Sarutobi unites classical Japanese restraint with vibrant Southeast Asian hospitality.",
    chefCopyJp:
      "20年以上にわたり炭火焼と懐石に打ち込んだ料理長・カカシ サルトビが、日本の伝統美と洗練されたおもてなしを融合させます。",
    videoSrc: "/images/video-omakase-marie.webm",
    videoTitleEn: "MARIE AOZORA VIDEO",
    videoTitleJp: "マリー青空 映像",
    videoCaptionEn: "Step inside our 14-seat hinoki counter in Jakarta.",
    videoCaptionJp: "ジャカルタ中心部に佇む14席のカウンターをご案内します。",
    recognitionsEn: [
      "First authentic sumibiyaki counter in Jakarta",
      "Featured in Asia’s Finest Dining Guide",
      "First restaurant in Indonesia serving certified Matsusaka Beef",
      "Official Ito Ranch Partner License “ID No. 01”",
    ],
    recognitionsJp: [
      "ジャカルタ初の本格炭火焼カウンター",
      "アジア最高峰ダイニングガイド掲載",
      "インドネシア初の認定松阪牛取扱店",
      "伊藤牧場 公式パートナー「ID No. 01」取得",
    ],
  },
  carlota: {
    id: "carlota",
    name: "Carlota Aozora",
    wordmark: "CARLOTA AOZORA",
    city: "SURABAYA",
    country: "Indonesia",
    cityDisplay: "Surabaya, Indonesia",
    kanjiLocation: "店舗・スラバヤ",
    heroImage: "/images/hero-carlota-surabaya.jpg",
    storyTitleEn: ["CARLOTA AOZORA,", "CRAFTED IN SURABAYA"],
    storyTitleJp: ["カルロタ青空", "スラバヤの炭火空間"],
    storyLeadEn:
      "Set within a serene architectural courtyard in West Surabaya, Carlota Aozora pairs coastal warmth with disciplined Japanese charcoal mastery.",
    storyLeadJp:
      "スラバヤ西部の静かな空間で、備長炭の香りと四季の懐石をご堪能いただけます。",
    chefName: "RENJI TAKAHASHI",
    chefKana: "レンジ タカハシ",
    chefImage: "/images/chef-renji-takahashi.jpg",
    chefCopyEn:
      "Chef Renji Takahashi honed his craft across Osaka and Kyoto before leading Surabaya’s most intimate omakase counter, balancing smoky binchotan notes with delicate dashi clarity.",
    chefCopyJp:
      "大阪と京都で研鑽を積んだ料理長・レンジ タカハシが、備長炭の芳香と澄み渡る出汁の調和を追求します。",
    videoSrc: "/images/video-omakase-carlota.webm",
    videoTitleEn: "CARLOTA AOZORA VIDEO",
    videoTitleJp: "カルロタ青空 映像",
    videoCaptionEn: "Discover our tranquil open-fire counter in Surabaya.",
    videoCaptionJp: "スラバヤの静穏なオープンファイヤー・カウンターをご覧ください。",
    recognitionsEn: [
      "Best Japanese Fine Dining — East Java",
      "Signature 12-seat omakase & wagyu counter in Surabaya",
      "Direct seasonal Toyosu air-freight selection",
      "Official Ito Ranch Partner License “ID No. 02”",
    ],
    recognitionsJp: [
      "東ジャワ最優秀日本料理ファインダイニング",
      "スラバヤ屈指の12席おまかせ＆和牛カウンター",
      "豊洲市場から直送される旬の鮮魚",
      "伊藤牧場 公式パートナー「ID No. 02」取得",
    ],
  },
  pilar: {
    id: "pilar",
    name: "Pilar Aozora",
    wordmark: "PILAR AOZORA",
    city: "TOKYO",
    country: "Japan",
    cityDisplay: "Tokyo, Japan",
    kanjiLocation: "店舗・東京",
    heroImage: "/images/hero-pilar-tokyo.jpg",
    storyTitleEn: ["PILAR AOZORA,", "FLAGSHIP IN TOKYO"],
    storyTitleJp: ["ピラール青空", "東京・本店"],
    storyLeadEn:
      "Tucked beneath the quiet lights of Minami-Aoyama, our Tokyo flagship preserves the original spirit of Aozora with rare vintage sake and A5 Matsusaka cuts.",
    storyLeadJp:
      "南青山の静かな灯りの下に佇む東京本店。希少な日本酒と松阪牛A5の真髄をお届けします。",
    chefName: "HARUTO WATANABE",
    chefKana: "ハルト ワタナベ",
    chefImage: "/images/chef-haruto-watanabe.jpg",
    chefCopyEn:
      "Born in Mie Prefecture, Chef Haruto Watanabe maintains lifelong relationships with the ranching families of Matsusaka, honoring every cut with quiet reverence and razor-sharp precision.",
    chefCopyJp:
      "三重県出身の料理長・ハルト ワタナベが、松阪の生産者との絆を大切に、一皿一皿に敬意を込めて仕上げます。",
    videoSrc: "/images/video-omakase-pilar.webm",
    videoTitleEn: "PILAR AOZORA VIDEO",
    videoTitleJp: "ピラール青空 映像",
    videoCaptionEn: "Experience our original flagship sanctuary in Tokyo.",
    videoCaptionJp: "東京・南青山の本店で過ごす静謐なひととき。",
    recognitionsEn: [
      "Flagship sanctuary in Minami-Aoyama, Tokyo",
      "Two-Star equivalent seasonal kaiseki craftsmanship",
      "Home of the original Ito Ranch Matsusaka selection",
      "Private vintage sake cellar with 120+ rare labels",
    ],
    recognitionsJp: [
      "東京・南青山のフラッグシップ本店",
      "四季折々の伝統懐石と炭火焼の極み",
      "伊藤牧場・松阪牛の本家セレクト店",
      "120種以上の希少日本酒を揃える専用セラー",
    ],
  },
};

export const RESTAURANT_ORDER = ["marie", "carlota", "pilar"];

export const MENUS = [
  {
    id: "aozora",
    name: "AOZORA MENU",
    eyebrow: "お品書き · AOZORA MENU",
    title: "Aozora Signature Course",
    image: "/images/menu-aozora-ramen.jpg",
    priceUsd: 85,
    descEn:
      "Artisanal wagyu ramen, seasonal starters, and binchotan tasting bites.",
    descJp: "和牛ラーメン、季節の先付、備長炭の一口料理。",
    detail:
      "A comforting yet refined introduction to Aozora’s broth craft and charcoal-kissed wagyu.",
    courses: [
      ["Seasonal Sakizuke", "Chilled dashi jelly & yuzu"],
      ["Binchotan Skewers", "Wagyu tongue & spring scallion"],
      ["Signature Aozora Ramen", "18-hour golden broth, soft ajitama, wagyu chashu"],
      ["Matcha Sorbet", "Uji ceremonial grade"],
    ],
  },
  {
    id: "fukuroi",
    name: "FUKUROI MENU",
    eyebrow: "お品書き · FUKUROI MENU",
    title: "Fukuroi Omakase Selection",
    image: "/images/menu-fukuroi-sushi.jpg",
    priceUsd: 145,
    descEn:
      "Twelve-course Edomae nigiri progression with dry-aged Atlantic and Toyosu fish.",
    descJp: "豊洲と大西洋の熟成魚を用いた江戸前握り12貫コース。",
    detail:
      "A twelve-piece Edomae progression balancing aged tuna, Hokkaido scallop, and delicate red-vinegar shari.",
    courses: [
      ["Chef’s Crudo Trio", "Tai, hamachi & caviar"],
      ["12-Piece Nigiri Progression", "Toyosu & Atlantic dry-aged catch"],
      ["Hand Roll Finale", "Negitoro with toasted Ariake nori"],
      ["White Miso Soup & Yuzu Sorbet", "Seasonal finish"],
    ],
  },
  {
    id: "sansekai",
    name: "SANSEKAI MENU",
    eyebrow: "お品書き · SANSEKAI MENU",
    title: "Sansekai Grand Kaiseki",
    image: "/images/menu-sansekai-kaiseki.jpg",
    priceUsd: 220,
    descEn:
      "Grand kaiseki tasting featuring A5 Ito Ranch Matsusaka Beef and Crown Melon.",
    descJp: "伊藤牧場・松阪牛A5とクラウンメロンを含む至高の懐石。",
    detail:
      "Our flagship nine-course journey centered on certified A5 Ito Ranch Matsusaka Beef cooked over Kishu binchotan.",
    courses: [
      ["Hassun Seasonal Platter", "Five miniature delicacies"],
      ["Nigiri & Otsukuri", "Bluefin otoro & sea urchin"],
      ["Ito Ranch Matsusaka A5", "Charcoal-seared sirloin with smoked salt"],
      ["Shizuoka Crown Melon", "Peak-harvest musk melon"],
    ],
  },
];

export const FINEST_ITEMS = [
  {
    id: "ito-ranch",
    label: "Ito Ranch",
    eyebrow: "日本の至宝 · PROVENANCE",
    title: "Ito Ranch — Mie Prefecture",
    image: "/images/finest-ito-ranch.jpg",
    text: "Established in 1953, Ito Ranch raises only the rarest virgin female Tajima-lineage cattle for up to 42 months. Aozora partners directly with the ranch to serve authentic Matsusaka Beef across Jakarta, Surabaya, and Tokyo.",
  },
  {
    id: "matsusaka",
    label: "Matsusaka Beef",
    eyebrow: "日本の至宝 · A5 WAGYU",
    title: "Matsusaka Beef",
    image: "/images/finest-matsusaka-beef.jpg",
    text: "Revered as the pinnacle of marbling and umami, Matsusaka Beef melts gently at room temperature. At Aozora, each cut is rested and seared exclusively over high-density Kishu binchotan charcoal.",
  },
  {
    id: "kobe",
    label: "Kobe Beef",
    eyebrow: "日本の至宝 · HERITAGE BEEF",
    title: "Kobe Beef",
    image: "/images/finest-kobe-beef.jpg",
    text: "Sourced exclusively from certified Tajima breeders in Hyogo Prefecture, our Kobe cuts offer a velvety sweetness balanced with fresh grated Hon-Wasabi from Shizuoka and aged tamari.",
  },
  {
    id: "melon",
    label: "Crown Melon",
    eyebrow: "日本の至宝 · FRUIT ARTISTRY",
    title: "Shizuoka Crown Melon",
    image: "/images/finest-crown-melon.jpg",
    text: "Grown one single fruit per vine under careful glasshouse sunlight, the Crown Melon delivers crystalline sweetness and a delicate floral perfume — the timeless final note to our kaiseki progression.",
  },
];

export const LEGAL = {
  cookies: {
    eyebrow: "POLICY",
    title: "Cookies Policy",
    text: "This experience uses minimal essential browser preferences solely to remember your selected language (EN / JP), currency (USD / IDR / JPY), and reservation draft during your session.",
  },
  privacy: {
    eyebrow: "POLICY",
    title: "Privacy Policy",
    text: "We respect the privacy of every guest. Any reservation request details submitted on this demonstration website remain strictly in your browser and are never transmitted to third parties.",
  },
  legal: {
    eyebrow: "NOTICE",
    title: "Legal Notice",
    text: "Aozora Restaurant — Jakarta, Surabaya & Tokyo. Built with React, Vite, Framer Motion, and IBM Plex Serif typography.",
  },
};

export const GIFT_TIERS_USD = [
  { amountUsd: 150, label: "Aozora Tasting" },
  { amountUsd: 300, label: "Couple Omakase" },
  { amountUsd: 500, label: "Grand Kaiseki" },
];
