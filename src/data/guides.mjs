// Step-by-step guides. The words of each guide are in src/page-content; titles
// and descriptions for search are in the locale data.
export const GUIDES = {
  guideOldIphoneCamera: {
    cover: "old-iphone-security-camera",
    published: "2026-12-25",
    updated: "2026-12-25",
    socialImage: "/assets/social/og-image-lens.jpg",
  },
  guidePassportPhoto: {
    cover: "passport-photo-at-home",
    published: "2026-12-25",
    updated: "2026-12-25",
    socialImage: "/assets/social/og-image-idphoto.jpg",
  },
};

// Drawn by scripts/build-guide-covers.mjs.
export const guideCover = (cover, width) => `/assets/guides/${cover}-${width}.webp`;

const texts = {
  en: {
    menu: "Guides",
    heading: "Simple how-tos.",
    lead: "Step-by-step help with the things our apps are made for, including when you need something else.",
    // {date} becomes the date in the page's language.
    updated: "Updated {date}",
    read: "Read the guide",
    guideLabel: "Guide:",
    artNote: "The person in the pictures is AI-generated, not a real person.",
    guideOldIphoneCamera: {
      heading: "How to use an old iPhone as a security camera",
      summary: "Which iPhones still work, how to set one up over Wi-Fi without an account, and what it can’t do.",
    },
    guidePassportPhoto: {
      heading: "How to take a passport photo at home with your iPhone",
      summary: "How to light and frame the photo, what the US, UK, Canada and Australia accept, and which edits get a photo refused.",
    },
  },
  "es-419": {
    menu: "Guías",
    heading: "Guías sencillas.",
    lead: "Ayuda paso a paso con aquello para lo que sirven nuestras apps, y también para saber cuándo necesitas otra cosa.",
    updated: "Actualizado el {date}",
    read: "Leer la guía",
    guideLabel: "Guía:",
    artNote: "La persona de las imágenes fue generada con IA; no es una persona real.",
    guideOldIphoneCamera: {
      heading: "Cómo usar un iPhone viejo como cámara de seguridad",
      summary: "Qué iPhone todavía sirven, cómo configurar uno por Wi-Fi sin cuenta y qué no puede hacer.",
    },
    guidePassportPhoto: {
      heading: "Cómo tomar una foto para pasaporte en casa con tu iPhone",
      summary: "Cómo iluminar y encuadrar la foto, qué piden México, Estados Unidos y otros países, y qué ediciones hacen que la rechacen.",
    },
  },
  "pt-BR": {
    menu: "Guias",
    heading: "Guias simples.",
    lead: "Ajuda passo a passo com aquilo que nossos apps fazem, e também para saber quando você precisa de outra coisa.",
    updated: "Atualizado em {date}",
    read: "Ler o guia",
    guideLabel: "Guia:",
    artNote: "A pessoa nas imagens foi gerada por IA; não é uma pessoa real.",
    guideOldIphoneCamera: {
      heading: "Como usar um iPhone antigo como câmera de segurança",
      summary: "Quais iPhones ainda servem, como configurar um pelo Wi-Fi sem conta e o que ele não faz.",
    },
    guidePassportPhoto: {
      heading: "Como tirar foto de passaporte em casa com o iPhone",
      summary: "Como iluminar e enquadrar a foto, as regras do Brasil, dos EUA e de outros países, e quais edições causam recusa.",
    },
  },
  de: {
    menu: "Anleitungen",
    heading: "Einfache Anleitungen.",
    lead: "Schritt für Schritt durch das, wofür unsere Apps gemacht sind, und auch, wann du etwas anderes brauchst.",
    updated: "Aktualisiert am {date}",
    read: "Anleitung lesen",
    guideLabel: "Anleitung:",
    artNote: "Die Person auf den Bildern wurde mit KI erzeugt und ist keine echte Person.",
    guideOldIphoneCamera: {
      heading: "Ein altes iPhone als Überwachungskamera nutzen",
      summary: "Welche iPhones noch funktionieren, wie du eines ohne Konto über WLAN einrichtest und was es nicht kann.",
    },
    guidePassportPhoto: {
      heading: "Passfoto zu Hause mit dem iPhone aufnehmen",
      summary: "Licht und Bildausschnitt, wo ein selbst gemachtes Foto erlaubt ist und wo nicht (etwa in Deutschland), und welche Bearbeitungen zur Ablehnung führen.",
    },
  },
  fr: {
    menu: "Guides",
    heading: "Des guides simples.",
    lead: "Une aide pas à pas pour ce que font nos applications, et pour savoir quand il vous faut autre chose.",
    updated: "Mis à jour le {date}",
    read: "Lire le guide",
    guideLabel: "Guide :",
    artNote: "La personne visible sur les images a été générée par IA ; ce n’est pas une personne réelle.",
    guideOldIphoneCamera: {
      heading: "Utiliser un ancien iPhone comme caméra de surveillance",
      summary: "Quels iPhone fonctionnent encore, comment en installer un en Wi-Fi sans compte, et ce qu’il ne peut pas faire.",
    },
    guidePassportPhoto: {
      heading: "Prendre une photo d’identité à la maison avec un iPhone",
      summary: "La lumière et le cadrage, les pays qui acceptent une photo faite à la maison et ceux qui la refusent, dont la France, et les retouches à éviter.",
    },
  },
  ja: {
    menu: "ガイド",
    heading: "かんたんな使い方ガイド。",
    lead: "アプリでできることを手順に沿って説明します。ほかの方法が必要な場合もお伝えします。",
    updated: "更新日：{date}",
    read: "ガイドを読む",
    guideLabel: "ガイド：",
    artNote: "画像の人物はAIで生成したもので、実在の人物ではありません。",
    guideOldIphoneCamera: {
      heading: "古いiPhoneを防犯カメラとして使う方法",
      summary: "今も使えるiPhone、アカウントなしでWi-Fiにつなぐ設定手順、そしてできないこと。",
    },
    guidePassportPhoto: {
      heading: "iPhoneを使って自宅でパスポート用写真を撮る方法",
      summary: "光の当て方と構図、日本やアメリカなど各国の規定、受理されない加工について。",
    },
  },
  id: {
    menu: "Panduan",
    heading: "Panduan sederhana.",
    lead: "Bantuan langkah demi langkah untuk hal-hal yang dikerjakan aplikasi kami, termasuk saat Anda memerlukan cara lain.",
    updated: "Diperbarui {date}",
    read: "Baca panduan",
    guideLabel: "Panduan:",
    artNote: "Orang dalam gambar dibuat dengan AI, bukan orang sungguhan.",
    guideOldIphoneCamera: {
      heading: "Cara memakai iPhone lama sebagai kamera keamanan",
      summary: "iPhone mana yang masih bisa dipakai, cara menyiapkannya lewat Wi-Fi tanpa akun, dan apa yang tidak bisa dilakukannya.",
    },
    guidePassportPhoto: {
      heading: "Cara mengambil foto paspor di rumah dengan iPhone",
      summary: "Cara mengatur cahaya dan bingkai foto, aturan Indonesia, AS, dan negara lain, serta editan yang membuat foto ditolak.",
    },
  },
  tr: {
    menu: "Rehberler",
    heading: "Basit rehberler.",
    lead: "Uygulamalarımızın yaptığı işler için adım adım yardım; başka bir çözüm gerektiğinde onu da söyleriz.",
    updated: "Güncelleme: {date}",
    read: "Rehberi okuyun",
    guideLabel: "Rehber:",
    artNote: "Resimlerdeki kişi yapay zekâ ile oluşturulmuştur, gerçek bir kişi değildir.",
    guideOldIphoneCamera: {
      heading: "Eski iPhone güvenlik kamerası olarak nasıl kullanılır",
      summary: "Hangi iPhone’lar hâlâ uygun, hesap açmadan Wi-Fi üzerinden nasıl kurulur ve neleri yapamaz.",
    },
    guidePassportPhoto: {
      heading: "iPhone ile evde pasaport fotoğrafı nasıl çekilir",
      summary: "Işık ve kadraj, Türkiye, ABD ve diğer ülkelerin kuralları ve fotoğrafın reddedilmesine yol açan düzenlemeler.",
    },
  },
  ar: {
    menu: "الأدلة",
    heading: "أدلة بسيطة.",
    lead: "مساعدة خطوة بخطوة في ما صُممت له تطبيقاتنا، وفي معرفة متى تحتاج إلى حل آخر.",
    updated: "آخر تحديث: {date}",
    read: "اقرأ الدليل",
    guideLabel: "الدليل:",
    artNote: "الشخص في الصور مولّد بالذكاء الاصطناعي وليس شخصًا حقيقيًا.",
    guideOldIphoneCamera: {
      heading: "كيف تستخدم iPhone قديمًا كاميرا مراقبة",
      summary: "أجهزة iPhone التي ما زالت مناسبة، وكيفية إعداد أحدها عبر Wi-Fi دون حساب، وما لا يستطيع فعله.",
    },
    guidePassportPhoto: {
      heading: "كيف تلتقط صورة جواز السفر في المنزل بجهاز iPhone",
      summary: "الإضاءة وتأطير الصورة، وما تقبله الولايات المتحدة والمملكة المتحدة وكندا وأستراليا، والتعديلات التي تؤدي إلى الرفض.",
    },
  },
};

export function getGuides(locale = "en") {
  if (!texts[locale]) throw new Error(`Missing guides text for ${locale}`);
  return texts[locale];
}

export function guideDate(date, locale = "en") {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(locale, { dateStyle: "long", timeZone: "UTC" });
}
