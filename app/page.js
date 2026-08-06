"use client";

import { useEffect, useState } from "react";

const content = {
  en: {
    nav: ["Home", "Services", "About Us", "Why Choose Us", "Contact"],
    heroKicker: "CLEAN HOMES · CARED-FOR GARDENS",
    heroTitle: <>Professional care, <em>inside & out.</em></>,
    heroText: "Reliable cleaning and garden maintenance for homes and properties across Northern Cyprus.",
    quote: "Get a free quote",
    servicesCta: "View our services",
    coverage: "Serving all cities & areas across KKTC",
    servicesEyebrow: "What we do",
    servicesTitle: "Complete property care from one trusted team.",
    servicesIntro: "From everyday freshness to detailed garden work, choose the service your property needs.",
    services: [
      ["House Cleaning", "Thoughtful cleaning for apartments, villas and houses of every size — from 1+1 to 4+1 and beyond.", "home"],
      ["Deep Cleaning", "A detailed top-to-bottom clean for properties that need extra time, care and attention.", "sparkles"],
      ["Sofa & Upholstery", "Professional care for sofas and upholstered furniture to help them feel clean and refreshed.", "sofa"],
      ["Window Cleaning", "Careful window cleaning that leaves glass clear and your property looking brighter.", "window"],
      ["Move-In / Move-Out", "A thorough clean to help make moving into or leaving a property feel simpler.", "key"],
      ["Garden Care", "Garden cleaning, maintenance, planting, landscaping, trimming, weed control and general care.", "leaf"]
    ],
    dualEyebrow: "INDOORS TO OUTDOORS",
    dualTitle: "One call for a property that feels cared for.",
    dualText: "A clean interior and a well-kept garden make a property feel its best. Our flexible services can be tailored to your home, schedule and priorities.",
    indoors: "Indoor cleaning",
    outdoors: "Outdoor care",
    indoorList: ["Homes of all sizes", "Deep & detailed cleaning", "Furniture & windows", "Moving cleans"],
    outdoorList: ["Garden cleaning", "Trimming & weed control", "Planting & landscaping", "Ongoing maintenance"],
    aboutEyebrow: "About Sunburst",
    aboutTitle: "Professional service, grounded in care.",
    aboutText1: "Sunburst Temizlik provides cleaning and garden maintenance services throughout Northern Cyprus. We approach every property with professionalism, reliability and close attention to detail.",
    aboutText2: "Every home and garden is different. That is why we listen first, understand what you need and shape the service around your property.",
    values: [["Reliable", "Clear communication and a professional approach."], ["Detail-minded", "Careful work tailored to your property."], ["Flexible", "Services for different spaces and requirements."], ["Customer-focused", "Your needs guide the work from the start."]],
    pricingEyebrow: "Personalised pricing",
    pricingTitle: "A quote that fits the work.",
    pricingText: "Pricing depends on the service, property size and condition, garden work required, and your specific needs. For specific pricing, please contact us for a personalised quote.",
    includedTitle: "Included in general cleaning",
    includedBadge: "Included",
    includedServices: ["Vacuuming and mopping all rooms", "Cleaning doors, windowsills, electrical outlets, skirting boards and wall edges", "Interior and exterior window cleaning", "Dusting curtains and washing and rehanging them when requested", "Cleaning under beds and sofas and between wardrobes", "Dusting all surfaces (shelves, tables, coffee tables, TV units and more)", "Cleaning the outside of kitchen cabinets", "Cleaning the outside of the refrigerator", "Cleaning the oven, extractor hood and hob", "Detailed bathroom and WC cleaning, including wall tiles, the sink, toilet and shower enclosure", "Cleaning doors, mirrors, glass and frames", "Balcony cleaning", "Cleaning air conditioners and chandeliers", "Terrace cleaning, when applicable", "Lifting rugs, vacuuming and shaking them out, then putting them back in place"],
    extrasTitle: "Available for an extra charge",
    extrasBadge: "Priced separately",
    extraServices: ["Ironing", "On-site sofa and carpet cleaning", "On-site roller blind cleaning", "Wardrobe interior organisation and cleaning", "Shutter cleaning", "Bed and mattress cleaning"],
    extrasNote: "Add-on prices depend on quantity, dimensions and condition. Contact us for an exact quote.",
    contactEyebrow: "Let’s talk",
    contactTitle: "Tell us what your property needs.",
    contactText: "Call, message us on WhatsApp, or send a quick request. We’ll get back to you to discuss the details.",
    call: "Call us",
    whatsapp: "WhatsApp us",
    form: { name: "Your name", phone: "Phone number", service: "Preferred service", select: "Select a service", message: "Tell us a little about what you need", send: "Request my quote", privacy: "Your details are only used to respond to your enquiry." },
    footerText: "Professional cleaning and garden maintenance across Northern Cyprus.",
    follow: "Follow Sunburst Trading",
    rights: "All rights reserved.",
    sent: "Thank you! Your message is ready to send via WhatsApp.",
    trust: [["Home & garden", "One team, inside and out"], ["KKTC-wide", "Serving all cities"], ["Clear quotes", "Based on your property"], ["Direct contact", "Call or WhatsApp"]],
    processEyebrow: "Simple from the start",
    processTitle: "From first message to a cared-for property.",
    processText: "No complicated booking system. Tell us what you need and we will discuss the details directly with you.",
    steps: [["Tell us about your property", "Choose a service and share the size, location and condition."], ["Receive a personal quote", "We clarify the work and provide pricing shaped around your needs."], ["Choose a suitable time", "Once agreed, we arrange a convenient day for the service."]],
    areasEyebrow: "Across Northern Cyprus",
    areasTitle: "Local care, wherever your property is.",
    areasText: "We welcome cleaning and garden-care enquiries from all cities and surrounding areas across KKTC.",
    areas: ["Lefkoşa", "Girne", "Gazimağusa", "İskele", "Güzelyurt", "Lefke"],
    allAreas: "All cities, towns & villages",
    mapNote: "Northern Cyprus service area · Map illustration not to scale",
    faqEyebrow: "Good to know",
    faqTitle: "Frequently asked questions.",
    faqs: [
      ["How do I receive a quote?", "Complete the short form or message us on WhatsApp. Share the service, location, property size and condition so we can understand the work."],
      ["Do you cover my area?", "We accept enquiries from cities and surrounding areas across Northern Cyprus. Send your location and we will confirm availability."],
      ["What affects the price?", "Pricing depends on the service, property size and condition, access, garden work required and any special requests."],
      ["Can I request indoor and outdoor work together?", "Yes. Cleaning and garden-care needs can be discussed together and included in a personalised quote."],
      ["What should I send before booking?", "Your location, preferred service, approximate property size and a few photos or a short video can help us assess the work more accurately."]
    ],
    city: "City / area",
    date: "Preferred date (optional)",
    navAria: "Main navigation", languageAria: "Choose language", menuAria: "Toggle menu", highlightsAria: "Service highlights", imageAlt: "Professional cleaning at a Mediterranean home with a maintained garden"
  },
  tr: {
    nav: ["Ana Sayfa", "Hizmetler", "Hakkımızda", "Neden Biz", "İletişim"],
    heroKicker: "TERTEMİZ EVLER · BAKIMLI BAHÇELER",
    heroTitle: <>İçeride ve dışarıda <em>profesyonel bakım.</em></>,
    heroText: "Kuzey Kıbrıs genelinde evler ve mülkler için güvenilir temizlik ve bahçe bakım hizmetleri.",
    quote: "Ücretsiz teklif alın",
    servicesCta: "Hizmetlerimizi inceleyin",
    coverage: "KKTC’nin tüm şehir ve bölgelerinde hizmet",
    servicesEyebrow: "Neler yapıyoruz",
    servicesTitle: "Tüm mülk bakım ihtiyaçlarınız için güvenilir tek ekip.",
    servicesIntro: "Günlük temizlikten detaylı bahçe işlerine kadar mülkünüzün ihtiyaç duyduğu hizmeti seçin.",
    services: [
      ["Ev Temizliği", "1+1’den 4+1’e ve daha büyüğüne; her ölçekte daire, villa ve mülk için özenli temizlik.", "home"],
      ["Detaylı Temizlik", "Daha fazla zaman, özen ve dikkat gerektiren mülkler için baştan sona kapsamlı temizlik.", "sparkles"],
      ["Koltuk & Döşeme", "Koltuk ve döşemeli mobilyalarınızın temiz ve ferah olması için profesyonel bakım.", "sofa"],
      ["Cam Temizliği", "Camları berraklaştıran, mülkünüze daha aydınlık bir görünüm kazandıran özenli temizlik.", "window"],
      ["Taşınma Temizliği", "Taşınma öncesi veya sonrası süreci kolaylaştıran kapsamlı temizlik hizmeti.", "key"],
      ["Bahçe Bakımı", "Bahçe temizliği, bakım, dikim, peyzaj, budama, yabani ot kontrolü ve genel bakım.", "leaf"]
    ],
    dualEyebrow: "İÇERİDEN DIŞARIYA",
    dualTitle: "Özenle bakılan bir mülk için tek telefon yeter.",
    dualText: "Temiz bir iç mekân ve bakımlı bir bahçe, mülkünüzü en iyi hâline getirir. Esnek hizmetlerimizi evinize, programınıza ve önceliklerinize göre şekillendiriyoruz.",
    indoors: "İç mekân temizliği",
    outdoors: "Dış alan bakımı",
    indoorList: ["Her ölçekte ev", "Derinlemesine temizlik", "Mobilya ve camlar", "Taşınma temizliği"],
    outdoorList: ["Bahçe temizliği", "Budama ve yabani ot kontrolü", "Dikim ve peyzaj", "Düzenli bakım"],
    aboutEyebrow: "Sunburst Hakkında",
    aboutTitle: "Özenli ve profesyonel hizmet.",
    aboutText1: "Sunburst Temizlik, Kuzey Kıbrıs genelinde temizlik ve bahçe bakım hizmetleri sunar. Her mülke profesyonellik, güvenilirlik ve ayrıntılara gösterdiğimiz özenle yaklaşırız.",
    aboutText2: "Her ev ve bahçe farklıdır. Bu nedenle önce sizi dinler, ihtiyacınızı anlar ve hizmeti mülkünüze göre şekillendiririz.",
    values: [["Güvenilir", "Açık iletişim ve profesyonel yaklaşım."], ["Özenli", "Mülkünüze göre planlanan dikkatli çalışma."], ["Esnek", "Farklı alan ve ihtiyaçlara uygun hizmetler."], ["Müşteri odaklı", "İhtiyaçlarınız, çalışmalarımıza en başından yön verir."]],
    pricingEyebrow: "Kişiye özel fiyatlandırma",
    pricingTitle: "İşe uygun, size özel teklif.",
    pricingText: "Fiyatlar; hizmet türüne, mülkün büyüklüğüne ve durumuna, gerekli bahçe işlerine ve özel ihtiyaçlarınıza göre değişir. Net fiyat bilgisi için lütfen bizimle iletişime geçerek size özel teklif alın.",
    includedTitle: "Genel temizliğe dahil hizmetler",
    includedBadge: "Fiyata dahil",
    includedServices: ["Tüm odaların süpürülüp silinmesi", "Kapı, pervaz, priz, süpürgelik ve duvar kenarlarının silinmesi", "Camların iç ve dış temizliği", "Perdelerin tozunun alınması, talep edilirse yıkanıp asılması", "Yatak ve koltuk altları ile dolap aralarının temizlenmesi", "Tüm yüzeylerin tozunun alınması (raf, masa, sehpa, TV ünitesi vb.)", "Mutfak dolaplarının dış temizliği", "Buzdolabı dış temizliği", "Fırın, aspiratör ve ocak temizliği", "Banyo ve tuvaletin detaylı temizliği (duvar fayansları, lavabo, klozet ve duşakabin dahil)", "Kapıların, aynaların, camların ve çerçevelerin silinmesi", "Balkonların temizliği", "Klimaların ve avizelerin temizliği", "Varsa terasların temizliği", "Halıların kaldırılıp süpürülmesi, silkelenip tekrar yerleştirilmesi"],
    extrasTitle: "Ekstra ücrete tabi hizmetler",
    extrasBadge: "Ayrı fiyatlandırılır",
    extraServices: ["Ütü", "Yerinde koltuk ve halı yıkama hizmeti", "Yerinde stor perde yıkama hizmeti", "Dolap içi düzenleme ve temizleme", "Panjur temizliği", "Yatak ve şilte temizliği"],
    extrasNote: "Ek hizmetlerin fiyatı adet, ölçü ve mevcut duruma göre belirlenir. Net fiyat için bizimle iletişime geçin.",
    contactEyebrow: "Görüşelim",
    contactTitle: "Mülkünüzün neye ihtiyacı olduğunu anlatın.",
    contactText: "Bizi arayın, WhatsApp’tan yazın veya kısa formu gönderin. Detayları görüşmek için size dönüş yapalım.",
    call: "Bizi arayın",
    whatsapp: "WhatsApp’tan yazın",
    form: { name: "Adınız", phone: "Telefon numaranız", service: "Tercih edilen hizmet", select: "Hizmet seçin", message: "İhtiyacınızı kısaca anlatın", send: "Teklif iste", privacy: "Bilgileriniz yalnızca talebinize yanıt vermek için kullanılır." },
    footerText: "Kuzey Kıbrıs genelinde profesyonel temizlik ve bahçe bakımı.",
    follow: "Sunburst Trading’i takip edin",
    rights: "Tüm hakları saklıdır.",
    sent: "Teşekkürler! Mesajınız WhatsApp üzerinden gönderilmeye hazır.",
    trust: [["Ev ve bahçe", "İçeride ve dışarıda tek ekip"], ["KKTC geneli", "Tüm şehirlerde hizmet"], ["Net teklifler", "Mülkünüze göre fiyat"], ["Doğrudan iletişim", "Telefon veya WhatsApp"]],
    processEyebrow: "Başından itibaren kolay",
    processTitle: "İlk mesajdan özenle bakılmış bir mülke.",
    processText: "Karmaşık rezervasyon sistemi yok. İhtiyacınızı anlatın, detayları sizinle doğrudan görüşelim.",
    steps: [["Mülkünüzü anlatın", "Hizmeti seçin; büyüklük, konum ve durum bilgilerini paylaşın."], ["Size özel teklif alın", "İşi netleştirip ihtiyaçlarınıza göre fiyat sunalım."], ["Uygun zamanı seçin", "Anlaştıktan sonra hizmet için uygun bir gün planlayalım."]],
    areasEyebrow: "Kuzey Kıbrıs genelinde",
    areasTitle: "Mülkünüz nerede olursa olsun, aynı özenli hizmet.",
    areasText: "KKTC genelindeki tüm şehir ve çevre bölgelerden temizlik ve bahçe bakımı taleplerinizi bekliyoruz.",
    areas: ["Lefkoşa", "Girne", "Gazimağusa", "İskele", "Güzelyurt", "Lefke"],
    allAreas: "Tüm şehir, kasaba ve köyler",
    mapNote: "Kuzey Kıbrıs hizmet bölgesi · Harita temsili olup ölçekli değildir",
    faqEyebrow: "Bilmeniz faydalı",
    faqTitle: "Sık sorulan sorular.",
    faqs: [
      ["Nasıl teklif alabilirim?", "Kısa formu doldurun veya WhatsApp’tan yazın. İşi anlayabilmemiz için hizmet, konum, mülk büyüklüğü ve durumunu paylaşın."],
      ["Bölgeme hizmet veriyor musunuz?", "Kuzey Kıbrıs genelindeki şehir ve çevre bölgelerden talep alıyoruz. Konumunuzu gönderin, uygunluğu teyit edelim."],
      ["Fiyatı neler etkiler?", "Fiyat; hizmete, mülkün büyüklüğüne ve durumuna, erişime, gerekli bahçe işlerine ve özel taleplere bağlıdır."],
      ["İç ve dış alan hizmetlerini birlikte alabilir miyim?", "Evet. Temizlik ve bahçe bakımı ihtiyaçlarını birlikte görüşebilir ve kişiye özel teklife dahil edebiliriz."],
      ["Rezervasyondan önce ne göndermeliyim?", "Konum, tercih edilen hizmet, yaklaşık mülk büyüklüğü ve birkaç fotoğraf veya kısa video işi daha doğru değerlendirmemize yardımcı olur."]
    ],
    city: "Şehir / bölge",
    date: "Tercih edilen tarih (isteğe bağlı)",
    navAria: "Ana menü", languageAria: "Dil seçin", menuAria: "Menüyü aç veya kapat", highlightsAria: "Hizmet özellikleri", imageAlt: "Bakımlı bahçesi olan bir Akdeniz evinde profesyonel temizlik"
  }
};

const iconPaths = {
  home: <><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10M9 20v-6h6v6"/></>,
  sparkles: <><path d="m12 3 1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3Z"/><path d="m5 14 .9 2.1L8 17l-2.1.9L5 20l-.9-2.1L2 17l2.1-.9L5 14Z"/><path d="m19 13 .8 1.7 1.7.8-1.7.8L19 18l-.8-1.7-1.7-.8 1.7-.8L19 13Z"/></>,
  sofa: <><path d="M4 12V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v4"/><path d="M4 11a2 2 0 0 0-2 2v4h20v-4a2 2 0 0 0-2-2M5 17v2M19 17v2"/></>,
  window: <><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16"/></>,
  key: <><circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M15 8l3 3M17 6l2 2"/></>,
  leaf: <><path d="M20 4C12 4 5 8 5 15c0 3 2 5 5 5 7 0 10-8 10-16Z"/><path d="M4 21c2-5 6-9 12-12"/></>
};

function Icon({ name }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{iconPaths[name]}</svg>;
}

function HouseLogo() {
  return <svg className="house-logo" viewBox="0 0 64 54" aria-hidden="true">
    <path className="logo-roof" d="M17 28V16l13-10 13 10v12M14 18 30 5l17 13"/>
    <path className="logo-house" d="M21 16v14h18V16M27 30v-8h7v8M23 18h5v5h-5M34 18h4v5h-4"/>
    <path className="logo-swoosh" d="M4 36c14-6 31-5 51 3M9 41c14-4 29-3 43 1"/>
    <path className="logo-leaf" d="M15 35C8 34 5 30 5 24c6 1 10 4 10 11ZM16 35c0-7 4-11 10-13 0 7-3 11-10 13Z"/>
    <path className="logo-spark" d="m49 8 1.2 3.2L53 12.5l-2.8 1.2L49 17l-1.2-3.3-2.8-1.2 2.8-1.3L49 8Z"/>
  </svg>;
}

export default function Home() {
  const [lang, setLang] = useState("en");
  const [menu, setMenu] = useState(false);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    const observer = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);

  const submit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = `${lang === "tr" ? "Merhaba, teklif almak istiyorum." : "Hello, I would like a quote."}%0A%0A${t.form.name}: ${d.get("name")}%0A${t.form.phone}: ${d.get("phone")}%0A${t.city}: ${d.get("city")}%0A${t.form.service}: ${d.get("service")}%0A${t.date}: ${d.get("date") || "-"}%0A${t.form.message}: ${d.get("message")}`;
    window.open(`https://wa.me/905338639693?text=${encodeURI(msg)}`, "_blank");
  };

  const navIds = ["home", "services", "about", "why", "contact"];
  return <>
    <header className="header">
      <a href="#home" className="brand" aria-label="Sunburst Temizlik home">
        <span className="brand-mark"><HouseLogo /></span>
        <span><b>SUNBURST</b><small>TEMİZLİK</small></span>
      </a>
      <nav className={menu ? "nav open" : "nav"} aria-label={t.navAria}>
        {t.nav.map((n, i) => <a key={n} href={`#${navIds[i]}`} onClick={() => setMenu(false)}>{n}</a>)}
        <div className="mobile-social"><a href="https://instagram.com/sunburst.ltd1">Instagram</a><a href="https://facebook.com/search/top?q=Sunburst%20Trading">Facebook</a></div>
      </nav>
      <div className="header-actions">
        <div className="language" aria-label={t.languageAria}>
          <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button><span>/</span>
          <button className={lang === "tr" ? "active" : ""} onClick={() => setLang("tr")}>TR</button>
        </div>
        <a className="btn btn-small" href="#contact">{t.quote}<span>→</span></a>
        <button className={menu ? "hamburger active" : "hamburger"} onClick={() => setMenu(!menu)} aria-label={t.menuAria}><i></i><i></i><i></i></button>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-shade"></div>
        <div className="hero-content">
          <p className="eyebrow light">{t.heroKicker}</p>
          <h1>{t.heroTitle}</h1>
          <p className="hero-copy">{t.heroText}</p>
          <div className="hero-buttons">
            <a className="btn" href="#contact">{t.quote}<span>→</span></a>
            <a className="text-link" href="#services">{t.servicesCta}<span>↓</span></a>
          </div>
        </div>
        <div className="coverage"><span className="pin">⌖</span><span>{t.coverage}</span></div>
        <div className="scroll-line"></div>
      </section>

      <section className="trust-strip" aria-label={t.highlightsAria}>
        {t.trust.map(([title, text], i) => <div key={title}><span>0{i + 1}</span><p><b>{title}</b><small>{text}</small></p></div>)}
      </section>

      <section className="section services" id="services">
        <div className="section-head reveal">
          <div><p className="eyebrow">{t.servicesEyebrow}</p><h2>{t.servicesTitle}</h2></div>
          <p>{t.servicesIntro}</p>
        </div>
        <div className="service-grid">
          {t.services.map(([title, desc, icon], i) => <article className="service-card reveal" style={{"--delay": `${i * 60}ms`}} key={title}>
            <div className="icon"><Icon name={icon}/></div><span className="card-num">0{i + 1}</span>
            <h3>{title}</h3><p>{desc}</p><a href="#contact" aria-label={`${t.quote}: ${title}`}>↗</a>
          </article>)}
        </div>
      </section>

      <section className="dual" id="why">
        <div className="dual-copy reveal"><p className="eyebrow light">{t.dualEyebrow}</p><h2>{t.dualTitle}</h2><p>{t.dualText}</p><a className="btn btn-white" href="#contact">{t.quote}<span>→</span></a></div>
        <div className="dual-panels reveal">
          <div><div className="icon white"><Icon name="sparkles"/></div><h3>{t.indoors}</h3><ul>{t.indoorList.map(x => <li key={x}>{x}</li>)}</ul></div>
          <div><div className="icon white"><Icon name="leaf"/></div><h3>{t.outdoors}</h3><ul>{t.outdoorList.map(x => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </section>

      <section className="section process">
        <div className="process-intro reveal">
          <p className="eyebrow">{t.processEyebrow}</p>
          <h2>{t.processTitle}</h2>
          <p>{t.processText}</p>
        </div>
        <div className="process-steps">
          {t.steps.map(([title, text], i) => <article className="reveal" style={{"--delay": `${i * 80}ms`}} key={title}>
            <span>0{i + 1}</span><h3>{title}</h3><p>{text}</p>
          </article>)}
        </div>
      </section>

      <section className="areas">
        <div className="areas-copy reveal"><p className="eyebrow light">{t.areasEyebrow}</p><h2>{t.areasTitle}</h2><p>{t.areasText}</p><a className="btn btn-white" href="#contact">{t.quote}<span>→</span></a></div>
        <div className="coverage-map reveal">
          <svg viewBox="0 0 720 330" role="img" aria-label={t.allAreas}>
            <defs>
              <linearGradient id="mapFill" x1="0" x2="1">
                <stop offset="0" stopColor="#f47721"/>
                <stop offset="1" stopColor="#ffad58"/>
              </linearGradient>
              <filter id="mapGlow"><feGaussianBlur stdDeviation="12"/></filter>
            </defs>
            <path className="map-glow" d="M62 225 78 214 94 216 108 204 116 181 115 148 111 132 127 142 148 153 181 158 220 160 262 157 299 146 326 133 357 132 382 123 410 109 439 101 465 88 494 76 521 62 548 57 565 45 586 43 603 31 633 25 629 43 607 51 589 64 565 70 545 84 522 91 500 108 481 123 466 144 460 167 465 190 482 211 458 205 441 194 421 212 397 217 378 207 360 219 338 211 325 194 306 207 282 204 265 193 245 207 220 213 197 202 178 215 154 217 138 207 121 225 98 232 82 228Z"/>
            <path className="map-shape" d="M62 225 78 214 94 216 108 204 116 181 115 148 111 132 127 142 148 153 181 158 220 160 262 157 299 146 326 133 357 132 382 123 410 109 439 101 465 88 494 76 521 62 548 57 565 45 586 43 603 31 633 25 629 43 607 51 589 64 565 70 545 84 522 91 500 108 481 123 466 144 460 167 465 190 482 211 458 205 441 194 421 212 397 217 378 207 360 219 338 211 325 194 306 207 282 204 265 193 245 207 220 213 197 202 178 215 154 217 138 207 121 225 98 232 82 228Z"/>
            <path className="map-coast" d="M119 161c32 9 72 10 106 7 38-3 64-13 96-24M326 135c-4 25 1 48 17 75M463 145c-28 2-56 6-80 20"/>
            {[
              [121,202,"Lefke"],[215,187,"Güzelyurt"],[341,183,"Lefkoşa"],
              [386,136,"Girne"],[490,128,"İskele"],[445,190,"Gazimağusa"]
            ].map(([x,y,label]) => <g className="map-point" key={label} transform={`translate(${x} ${y})`}><circle r="5"/><circle className="pulse" r="12"/><text y="-15">{label}</text></g>)}
          </svg>
          <div className="map-message"><span>✓</span><div><b>{t.allAreas}</b><small>{t.mapNote}</small></div></div>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="about-visual reveal"><img src="/images/sunburst-hero.png" alt={t.imageAlt}/><div className="orange-block"></div></div>
        <div className="about-copy reveal"><p className="eyebrow">{t.aboutEyebrow}</p><h2>{t.aboutTitle}</h2><p>{t.aboutText1}</p><p>{t.aboutText2}</p>
          <div className="values">{t.values.map(([a,b]) => <div key={a}><span>✓</span><p><b>{a}</b><small>{b}</small></p></div>)}</div>
        </div>
      </section>

      <section className="pricing">
        <div className="pricing-inner reveal"><div className="quote-mark">“</div><p className="eyebrow light">{t.pricingEyebrow}</p><h2>{t.pricingTitle}</h2><p>{t.pricingText}</p></div>
        <div className="service-breakdown">
          <article className="breakdown-card included reveal">
            <div className="breakdown-heading"><div><span>{t.includedBadge}</span><h3>{t.includedTitle}</h3></div><b>{t.includedServices.length}</b></div>
            <ul>{t.includedServices.map(service => <li key={service}><span>✓</span>{service}</li>)}</ul>
          </article>
          <article className="breakdown-card extras reveal">
            <div className="breakdown-heading"><div><span>{t.extrasBadge}</span><h3>{t.extrasTitle}</h3></div><b>{t.extraServices.length}</b></div>
            <ul>{t.extraServices.map(service => <li key={service}><span>+</span>{service}</li>)}</ul>
            <p>{t.extrasNote}</p><a className="btn btn-white" href="#contact">{t.quote}<span>→</span></a>
          </article>
        </div>
      </section>

      <section className="section faq">
        <div className="faq-heading reveal"><p className="eyebrow">{t.faqEyebrow}</p><h2>{t.faqTitle}</h2></div>
        <div className="faq-list reveal">
          {t.faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-info reveal"><p className="eyebrow">{t.contactEyebrow}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p>
          <div className="contact-links">
            <a href="tel:+905338639693"><span>☎</span><div><small>{t.call}</small><b>+90 533 863 9693</b></div></a>
            <a href="https://wa.me/905338639693" target="_blank" rel="noreferrer"><span>◉</span><div><small>{t.whatsapp}</small><b>+90 533 863 9693</b></div></a>
          </div>
        </div>
        <form className="contact-form reveal" onSubmit={submit}>
          <label>{t.form.name}<input name="name" required /></label>
          <label>{t.form.phone}<input name="phone" type="tel" required /></label>
          <label>{t.city}<input name="city" required /></label>
          <label>{t.date}<input name="date" type="date" /></label>
          <label className="full">{t.form.service}<select name="service" required defaultValue=""><option value="" disabled>{t.form.select}</option>{t.services.map(s => <option key={s[0]}>{s[0]}</option>)}<optgroup label={t.extrasTitle}>{t.extraServices.map(s => <option key={s}>{s}</option>)}</optgroup></select></label>
          <label className="full">{t.form.message}<textarea name="message" rows="4" required></textarea></label>
          <button className="btn full" type="submit">{t.form.send}<span>→</span></button><small className="privacy full">🔒 {t.form.privacy}</small>
        </form>
      </section>
    </main>

    <footer>
      <div className="footer-main">
        <div><a href="#home" className="brand footer-brand"><span className="brand-mark"><HouseLogo /></span><span><b>SUNBURST</b><small>TEMİZLİK</small></span></a><p>{t.footerText}</p></div>
        <div><h4>{t.follow}</h4><div className="socials">
          <a href="https://youtube.com/results?search_query=Sunburst+Trading+LTD" target="_blank" rel="noreferrer" aria-label="Sunburst Trading LTD on YouTube">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>
            <span><b>YouTube</b><small>Sunburst Trading LTD</small></span>
          </a>
          <a href="https://instagram.com/sunburst.ltd1" target="_blank" rel="noreferrer" aria-label="sunburst.ltd1 on Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm10.5 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>
            <span><b>Instagram</b><small>@sunburst.ltd1</small></span>
          </a>
          <a href="https://facebook.com/search/top?q=Sunburst%20Trading" target="_blank" rel="noreferrer" aria-label="Sunburst Trading on Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2.8V2.1L14.6 2C11.4 2 9.5 3.9 9.5 6.6v1.9H6.2V13h3.3v9H14v-9h3.4l.6-4.5h-4Z"/></svg>
            <span><b>Facebook</b><small>Sunburst Trading</small></span>
          </a>
          <a href="https://www.tiktok.com/search?q=Sunburst%20Trading%2063" target="_blank" rel="noreferrer" aria-label="Sunburst Trading 63 on TikTok">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.7 2c.3 2.4 1.7 3.8 4.3 4v4.1a9.3 9.3 0 0 1-4.2-1v6.1a6.8 6.8 0 1 1-5.9-6.7v4.2a2.7 2.7 0 1 0 1.8 2.5V2h4Z"/></svg>
            <span><b>TikTok</b><small>@SunburstTrading63</small></span>
          </a>
        </div></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Sunburst Temizlik. {t.rights}</span><span>KKTC · Northern Cyprus</span></div>
    </footer>
    <a className="floating-wa" href="https://wa.me/905338639693" target="_blank" rel="noreferrer" aria-label={t.whatsapp}>◉<span>{t.whatsapp}</span></a>
  </>;
}
