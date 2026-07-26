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
    servicesTitle: "Complete property care, one trusted team.",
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
    values: [["Reliable", "Clear communication and a professional approach."], ["Detail-minded", "Careful work shaped around your property."], ["Flexible", "Services for different spaces and requirements."], ["Customer-focused", "Your needs guide the work from the start."]],
    pricingEyebrow: "Personalised pricing",
    pricingTitle: "A quote that fits the work.",
    pricingText: "Pricing depends on the service, property size and condition, garden work required, and your specific needs. For specific pricing, please contact us for a personalised quote.",
    contactEyebrow: "Let’s talk",
    contactTitle: "Tell us what your property needs.",
    contactText: "Call, message us on WhatsApp, or send a quick request. We’ll get back to you to discuss the details.",
    call: "Call us",
    whatsapp: "WhatsApp us",
    form: { name: "Your name", phone: "Phone number", service: "Preferred service", select: "Select a service", message: "Tell us a little about what you need", send: "Request my quote", privacy: "Your details are only used to respond to your enquiry." },
    footerText: "Professional cleaning and garden maintenance across Northern Cyprus.",
    follow: "Follow Sunburst Trading",
    rights: "All rights reserved.",
    sent: "Thank you! Your message is ready to send via WhatsApp."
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
    servicesTitle: "Tüm mülk bakımı için güvendiğiniz tek ekip.",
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
    values: [["Güvenilir", "Açık iletişim ve profesyonel yaklaşım."], ["Özenli", "Mülkünüze göre planlanan dikkatli çalışma."], ["Esnek", "Farklı alan ve ihtiyaçlara uygun hizmetler."], ["Müşteri odaklı", "Çalışmayı en baştan ihtiyaçlarınız yönlendirir."]],
    pricingEyebrow: "Kişiye özel fiyatlandırma",
    pricingTitle: "İşe uygun, size özel teklif.",
    pricingText: "Fiyatlar; hizmet türüne, mülkün büyüklüğüne ve durumuna, gerekli bahçe işlerine ve özel ihtiyaçlarınıza göre değişir. Net fiyat bilgisi için lütfen bizimle iletişime geçerek size özel teklif alın.",
    contactEyebrow: "Görüşelim",
    contactTitle: "Mülkünüzün neye ihtiyacı olduğunu anlatın.",
    contactText: "Bizi arayın, WhatsApp’tan yazın veya kısa formu gönderin. Detayları görüşmek için size dönüş yapalım.",
    call: "Bizi arayın",
    whatsapp: "WhatsApp’tan yazın",
    form: { name: "Adınız", phone: "Telefon numaranız", service: "Tercih edilen hizmet", select: "Hizmet seçin", message: "İhtiyacınızı kısaca anlatın", send: "Teklif iste", privacy: "Bilgileriniz yalnızca talebinize yanıt vermek için kullanılır." },
    footerText: "Kuzey Kıbrıs genelinde profesyonel temizlik ve bahçe bakımı.",
    follow: "Sunburst Trading’i takip edin",
    rights: "Tüm hakları saklıdır.",
    sent: "Teşekkürler! Mesajınız WhatsApp üzerinden gönderilmeye hazır."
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
    const msg = `${lang === "tr" ? "Merhaba, teklif almak istiyorum." : "Hello, I would like a quote."}%0A%0A${t.form.name}: ${d.get("name")}%0A${t.form.phone}: ${d.get("phone")}%0A${t.form.service}: ${d.get("service")}%0A${t.form.message}: ${d.get("message")}`;
    window.open(`https://wa.me/905338639693?text=${encodeURI(msg)}`, "_blank");
  };

  const navIds = ["home", "services", "about", "why", "contact"];
  return <>
    <header className="header">
      <a href="#home" className="brand" aria-label="Sunburst Temizlik home">
        <span className="brand-mark"><span></span></span>
        <span><b>SUNBURST</b><small>TEMİZLİK</small></span>
      </a>
      <nav className={menu ? "nav open" : "nav"} aria-label="Main navigation">
        {t.nav.map((n, i) => <a key={n} href={`#${navIds[i]}`} onClick={() => setMenu(false)}>{n}</a>)}
        <div className="mobile-social"><a href="https://instagram.com/sunburst.ltd1">Instagram</a><a href="https://facebook.com/search/top?q=Sunburst%20Trading">Facebook</a></div>
      </nav>
      <div className="header-actions">
        <div className="language" aria-label="Choose language">
          <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button><span>/</span>
          <button className={lang === "tr" ? "active" : ""} onClick={() => setLang("tr")}>TR</button>
        </div>
        <a className="btn btn-small" href="#contact">{t.quote}<span>→</span></a>
        <button className={menu ? "hamburger active" : "hamburger"} onClick={() => setMenu(!menu)} aria-label="Toggle menu"><i></i><i></i><i></i></button>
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

      <section className="section about" id="about">
        <div className="about-visual reveal"><img src="/images/sunburst-hero.png" alt="Professional cleaning at a Mediterranean home with a maintained garden"/><div className="orange-block"></div></div>
        <div className="about-copy reveal"><p className="eyebrow">{t.aboutEyebrow}</p><h2>{t.aboutTitle}</h2><p>{t.aboutText1}</p><p>{t.aboutText2}</p>
          <div className="values">{t.values.map(([a,b]) => <div key={a}><span>✓</span><p><b>{a}</b><small>{b}</small></p></div>)}</div>
        </div>
      </section>

      <section className="pricing">
        <div className="pricing-inner reveal"><div className="quote-mark">“</div><p className="eyebrow light">{t.pricingEyebrow}</p><h2>{t.pricingTitle}</h2><p>{t.pricingText}</p><a className="btn btn-white" href="#contact">{t.quote}<span>→</span></a></div>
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
          <label className="full">{t.form.service}<select name="service" required defaultValue=""><option value="" disabled>{t.form.select}</option>{t.services.map(s => <option key={s[0]}>{s[0]}</option>)}</select></label>
          <label className="full">{t.form.message}<textarea name="message" rows="4" required></textarea></label>
          <button className="btn full" type="submit">{t.form.send}<span>→</span></button><small className="privacy full">🔒 {t.form.privacy}</small>
        </form>
      </section>
    </main>

    <footer>
      <div className="footer-main">
        <div><a href="#home" className="brand footer-brand"><span className="brand-mark"><span></span></span><span><b>SUNBURST</b><small>TEMİZLİK</small></span></a><p>{t.footerText}</p></div>
        <div><h4>{t.follow}</h4><div className="socials">
          <a href="https://youtube.com/results?search_query=Sunburst+Trading+LTD" target="_blank" rel="noreferrer" aria-label="YouTube">YT</a>
          <a href="https://instagram.com/sunburst.ltd1" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
          <a href="https://facebook.com/search/top?q=Sunburst%20Trading" target="_blank" rel="noreferrer" aria-label="Facebook">FB</a>
          <a href="https://www.tiktok.com/search?q=Sunburst%20Trading%2063" target="_blank" rel="noreferrer" aria-label="TikTok">TT</a>
        </div></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Sunburst Temizlik. {t.rights}</span><span>KKTC · Northern Cyprus</span></div>
    </footer>
    <a className="floating-wa" href="https://wa.me/905338639693" target="_blank" rel="noreferrer" aria-label={t.whatsapp}>◉<span>{t.whatsapp}</span></a>
  </>;
}
