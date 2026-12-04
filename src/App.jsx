import React, { useState } from 'react';
import { Menu, X, Phone, MessageCircle, MapPin, FileText, Home, Landmark, ClipboardCheck, ArrowUpRight, CheckCircle2, ShieldCheck, Printer, Copy } from 'lucide-react';

const PHONE_PRIMARY = '9894627460';
const PHONE_SECONDARY = '9843661352';
const waLink = `https://wa.me/91${PHONE_PRIMARY}?text=${encodeURIComponent('Vanakkam, Amman Paththira Pathivu. Enakku document registration service pathi details venum.')}`;

const services = [
  { icon: FileText, category: 'Registration Services', titleTa: 'பத்திரப் பதிவு', titleEn: 'Pathiram / Document Registration', textTa: 'பத்திரம் மற்றும் பல்வேறு ஆவணப் பதிவு தொடர்பான சேவைகள்.', textEn: 'Document, sale, settlement, agreement and other registration enquiries.' },
  { icon: ClipboardCheck, category: 'Registration Services', titleTa: '3.0 பதிவு', titleEn: '3.0 Registration', textTa: '3.0 பதிவு தொடர்பான ஆவண சேவைகள்.', textEn: 'Enquiries and assistance for 3.0 registration.' },
  { icon: Home, category: 'Registration Services', titleTa: 'திருமணப் பதிவு', titleEn: 'Marriage Registration', textTa: 'திருமணப் பதிவு தொடர்பான விவரங்களுக்கு அணுகலாம்.', textEn: 'Marriage registration-related service enquiries.' },
  { icon: Landmark, category: 'Registration Services', titleTa: 'அடமானப் பதிவு', titleEn: 'Mortgage Registration', textTa: 'அடமானம் மற்றும் MOD தொடர்பான சேவைகள்.', textEn: 'Mortgage and MOD (Memorandum of Deposit) registration enquiries.' },
  { icon: FileText, category: 'Registration Services', titleTa: 'MOD பதிவு', titleEn: 'MOD Registration', textTa: 'MOD பதிவு தொடர்பான ஆவண சேவைகள்.', textEn: 'MOD registration-related enquiries.' },
  { icon: FileText, category: 'Registration Services', titleTa: 'விற்பனைப் பத்திரம்', titleEn: 'Sale Document', textTa: 'விற்பனைப் பத்திரம் தொடர்பான சேவைகள்.', textEn: 'Sale document preparation and registration enquiries.' },
  { icon: FileText, category: 'Registration Services', titleTa: 'செட்டில்மெண்ட் பத்திரம்', titleEn: 'Settlement Document', textTa: 'செட்டில்மெண்ட் பத்திரம் தொடர்பான சேவைகள்.', textEn: 'Settlement document-related enquiries.' },
  { icon: FileText, category: 'Registration Services', titleTa: 'ஒப்பந்தம்', titleEn: 'Agreement', textTa: 'ஒப்பந்த ஆவணங்கள் தொடர்பான சேவைகள்.', textEn: 'Agreement document-related enquiries.' },
  { icon: FileText, category: 'Registration Services', titleTa: 'சாதாரண பதிவு', titleEn: 'Simple Registration', textTa: 'சாதாரண ஆவணப் பதிவு தொடர்பான விவரங்கள்.', textEn: 'Simple registration-related enquiries.' },
  { icon: ClipboardCheck, category: 'Registration Services', titleTa: 'அனைத்து வகைப் பதிவுகள்', titleEn: 'All Registration Services', textTa: 'பல்வேறு வகையான பதிவு சேவைகள் குறித்து விசாரிக்கலாம்.', textEn: 'Enquire about different types of registration services.' },
  { icon: ShieldCheck, category: 'Government Document Services', titleTa: 'ஆன்லைன் ஆவண சரிபார்ப்பு', titleEn: 'Online Document Verification', textTa: 'ஆவணங்களை ஆன்லைனில் சரிபார்ப்பது தொடர்பான சேவைகள்.', textEn: 'Online document verification service enquiries.' },
  { icon: FileText, category: 'Government Document Services', titleTa: 'வில்லங்கச் சான்று', titleEn: 'Vilangam / Encumbrance Certificate', textTa: 'வில்லங்கச் சான்று தொடர்பான சேவைகள்.', textEn: 'Encumbrance Certificate (EC) service enquiries.' },
  { icon: Home, category: 'Government Document Services', titleTa: 'பட்டா / சிட்டா', titleEn: 'Patta / Chitta', textTa: 'பட்டா மற்றும் சிட்டா தொடர்பான ஆவண சேவைகள்.', textEn: 'Patta and Chitta document service enquiries.' },
  { icon: FileText, category: 'Government Document Services', titleTa: 'தனிப்பட்ட ஆவணங்கள்', titleEn: 'Personal Documents', textTa: 'தனிப்பட்ட ஆவணங்கள் தொடர்பான சேவைகள்.', textEn: 'Enquiries for personal document-related services.' },
  { icon: Printer, category: 'Printing & Xerox Services', titleTa: 'ஜெராக்ஸ்', titleEn: 'Xerox / Photocopy', textTa: 'ஆவணங்களின் நகல் எடுக்கும் சேவை.', textEn: 'Black-and-white photocopy services.' },
  { icon: Printer, category: 'Printing & Xerox Services', titleTa: 'கலர் பிரிண்ட்', titleEn: 'Colour Printout', textTa: 'கலர் பிரிண்ட் அவுட் சேவை.', textEn: 'Colour document printing.' },
  { icon: Copy, category: 'Printing & Xerox Services', titleTa: 'ஆவண நகல்', titleEn: 'Document Copy', textTa: 'ஆவண நகல் தொடர்பான சேவைகள்.', textEn: 'Document copy services.' },
  { icon: Copy, category: 'Printing & Xerox Services', titleTa: 'ஆதார் நகல்', titleEn: 'Aadhaar Copy', textTa: 'ஆதார் அட்டை நகல் எடுக்கும் சேவை.', textEn: 'Aadhaar card photocopy service.' },
  { icon: FileText, category: 'Typing & Digital Services', titleTa: 'அனைத்து வகை டைப்பிங்', titleEn: 'All Typing Work', textTa: 'பல்வேறு ஆவணங்களுக்கான டைப்பிங் சேவைகள்.', textEn: 'Typing work for different types of documents.' },
  { icon: FileText, category: 'Typing & Digital Services', titleTa: 'காகிதமில்லா ஆவண சேவை', titleEn: 'Paperless Document Services', textTa: 'டிஜிட்டல் ஆவணங்கள் தொடர்பான சேவைகள்.', textEn: 'Paperless and digital document-related service enquiries.' },
];

const serviceGroups = ['Registration Services', 'Government Document Services', 'Printing & Xerox Services', 'Typing & Digital Services'];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [['முகப்பு', '#home'], ['சேவைகள்', '#services'], ['எங்களைப் பற்றி', '#about'], ['தொடர்பு', '#contact']];

  return (
    <div className="min-h-screen bg-cream text-slate-800">
      <div className="top-strip"><div className="site-container flex flex-wrap items-center justify-between gap-2 py-2 text-xs sm:text-sm"><span>பெண்ணாடம், கடலூர் மாவட்டம்</span><div className="flex items-center gap-4"><a href={`tel:${PHONE_PRIMARY}`} className="hover:text-gold">{PHONE_PRIMARY}</a><a href={`tel:${PHONE_SECONDARY}`} className="hover:text-gold">{PHONE_SECONDARY}</a></div></div></div>
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur">
        <div className="site-container flex h-[76px] items-center justify-between">
          <a href="#home" className="flex items-center gap-3" onClick={closeMenu}>
            <span className="brand-mark"><img src="/Mariamman.jpeg" alt="Mariamman" /></span>
            <span><span className="block font-tamil text-lg font-extrabold leading-tight text-ink sm:text-xl">அம்மன் பத்திர பதிவு</span><span className="block text-[10px] font-bold uppercase tracking-[.19em] text-gold sm:text-[11px]">Amman Paththira Pathivu</span></span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">{nav.map(([label, href]) => <a key={href} href={href} className="nav-link">{label}</a>)}</nav>
          <div className="hidden md:block"><a href={waLink} target="_blank" rel="noreferrer" className="gold-button">WhatsApp Enquiry <ArrowUpRight size={16}/></a></div>
          <button className="rounded-lg p-2 text-ink md:hidden" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
        {menuOpen && <nav className="border-t border-slate-100 bg-white px-6 py-4 md:hidden">{nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className="block border-b border-slate-100 py-3 font-tamil font-semibold">{label}</a>)}<a href={waLink} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 font-semibold text-white">WhatsApp Enquiry <ArrowUpRight size={16}/></a></nav>}
      </header>

      <main>
        <section id="home" className="hero-section relative overflow-hidden">
          <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
          <div className="site-container relative grid min-h-[610px] items-center gap-12 py-16 lg:grid-cols-[1.12fr_.88fr] lg:py-20">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide text-gold"><span className="h-2 w-2 rounded-full bg-gold"/> PENNADAM • DOCUMENT REGISTRATION SERVICES</div>
              <h1 className="font-tamil text-4xl font-extrabold leading-[1.35] text-white sm:text-5xl lg:text-[3.55rem]">உங்கள் ஆவணப் பதிவு<br/><span className="gold-gradient">சேவைக்கு</span> நம்பகமான<br/>தொடர்பு மையம்.</h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">Registration, government document, online verification, Patta Chitta, Xerox, colour printing and typing services — connect with Amman Paththira Pathivu, Pennadam.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href={`tel:${PHONE_PRIMARY}`} className="primary-cta"><Phone size={18}/> Call Now</a><a href={waLink} target="_blank" rel="noreferrer" className="secondary-cta"><MessageCircle size={18}/> WhatsApp Enquiry</a></div>
              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-300"><span className="flex items-center gap-2"><MapPin size={16} className="text-gold"/> Main Road, Pennadam</span><span className="flex items-center gap-2"><ShieldCheck size={16} className="text-gold"/> Personal enquiry support</span></div>
            </div>
            <div className="hero-card-wrap">
              <div className="hero-card">
                <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[.22em] text-gold">Our Services</span><span className="rounded-full border border-white/15 px-3 py-1 text-[10px] text-slate-300">PENNADAM</span></div>
                <div className="my-8 flex items-center gap-4"><div className="large-icon"><FileText size={30}/></div><div><p className="font-tamil text-2xl font-bold text-white">அம்மன் பத்திர பதிவு</p><p className="mt-1 text-sm text-slate-400">Amman Paththira Pathivu</p></div></div>
                <div className="space-y-3">{services.slice(0, 4).map((s, i) => <div key={s.titleEn} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.045] px-4 py-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold/10 text-gold"><s.icon size={18}/></span><span className="flex-1"><span className="block font-tamil text-sm font-bold text-white">{s.titleTa}</span><span className="text-xs text-slate-400">{s.titleEn}</span></span><span className="text-xs text-gold">0{i+1}</span></div>)}</div>
                <div className="mt-7 border-t border-white/10 pt-5"><p className="text-xs text-slate-400">Contact directly for service details</p><p className="mt-1 text-xl font-bold tracking-wider text-white">{PHONE_PRIMARY}</p></div>
              </div>
              <div className="floating-note"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400"><CheckCircle2 size={19}/></span><span><b className="block text-sm text-ink">Direct Enquiry</b><small className="text-slate-500">Call or WhatsApp</small></span></div>
            </div>
          </div>
        </section>

        <div className="heritage-divider" aria-label="ஸ்ரீ அம்மன் துணை">
          <span className="heritage-rule" />
          <span className="heritage-blessing font-tamil">ஸ்ரீ அம்மன் துணை</span>
          <span className="heritage-rule" />
        </div>

        <section id="how-it-works" className="site-container section-pad process-section">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="eyebrow">A SIMPLE WAY TO GET STARTED</span>
            <h2 className="section-title font-tamil">சேவையைப் பெறும் வழிமுறை</h2>
            <p className="mt-4 font-tamil leading-7 text-slate-500">உங்கள் தேவையைத் தெரிவித்து, அடுத்த படிகள் மற்றும் தேவையான விவரங்களை நேரடியாக உறுதி செய்துகொள்ளுங்கள்.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <article className="process-card">
              <span className="process-number">01</span>
              <span className="service-icon"><Phone size={22}/></span>
              <h3 className="mt-5 font-tamil text-lg font-extrabold text-ink">தொடர்பு கொள்ளுங்கள்</h3>
              <p className="mt-2 font-tamil text-sm leading-7 text-slate-500">தொலைபேசி அல்லது WhatsApp மூலம் உங்களுக்குத் தேவையான சேவை பற்றி விசாரிக்கவும்.</p>
            </article>
            <article className="process-card">
              <span className="process-number">02</span>
              <span className="service-icon"><ClipboardCheck size={22}/></span>
              <h3 className="mt-5 font-tamil text-lg font-extrabold text-ink">தேவையான விவரங்களை அறியுங்கள்</h3>
              <p className="mt-2 font-tamil text-sm leading-7 text-slate-500">சேவைக்குத் தேவையான ஆவணங்கள், நடைமுறை மற்றும் அடுத்த படிகளை முன்கூட்டியே கேட்டறியுங்கள்.</p>
            </article>
            <article className="process-card">
              <span className="process-number">03</span>
              <span className="service-icon"><MapPin size={22}/></span>
              <h3 className="mt-5 font-tamil text-lg font-extrabold text-ink">அடுத்த படியைத் தொடருங்கள்</h3>
              <p className="mt-2 font-tamil text-sm leading-7 text-slate-500">விவரங்களை உறுதி செய்தபின், பெண்ணாடம் மெயின் ரோட்டில் உள்ள அலுவலகத்தை அணுகுங்கள்.</p>
            </article>
          </div>
          <p className="document-notice mx-auto mt-7 max-w-3xl text-center font-tamil text-sm leading-7 text-slate-600">தனிப்பட்ட அல்லது முக்கிய ஆவணங்களை WhatsApp-ல் பகிர்வதற்கு முன், தொலைபேசியில் நேரடியாக உறுதி செய்யுங்கள். சேவை விவரங்கள் நேரடி விசாரணையின் போது உறுதி செய்யப்படும்.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={`tel:${PHONE_PRIMARY}`} className="gold-button"><Phone size={16}/> {PHONE_PRIMARY}</a>
            <a href={waLink} target="_blank" rel="noreferrer" className="process-whatsapp"><MessageCircle size={16}/> WhatsApp மூலம் விசாரிக்கவும்</a>
          </div>
        </section>

        <section id="services" className="site-container section-pad">
          <div className="mx-auto mb-12 max-w-2xl text-center"><span className="eyebrow">WHAT WE CAN HELP WITH</span><h2 className="section-title font-tamil">எங்கள் <span className="text-gold-dark">சேவைகள்</span></h2><p className="mt-4 leading-7 text-slate-500">Choose a service to learn more. For document-specific requirements, please contact us directly.</p></div>
          <div className="space-y-12">{serviceGroups.map((group) => <div key={group}><div className="mb-5 flex items-center gap-3"><span className="h-px flex-1 bg-slate-200"/><h3 className="text-center text-sm font-extrabold uppercase tracking-[.16em] text-gold-dark">{group}</h3><span className="h-px flex-1 bg-slate-200"/></div><div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{services.filter((s) => s.category === group).map((s, i) => <article key={s.titleEn} className="service-card"><div className="mb-6 flex items-center justify-between"><span className="service-icon"><s.icon size={23}/></span><span className="text-xs font-bold tracking-widest text-slate-300">0{i+1}</span></div><h3 className="font-tamil text-xl font-extrabold text-ink">{s.titleTa}</h3><p className="mt-1 text-sm font-bold text-gold-dark">{s.titleEn}</p><p className="mt-4 font-tamil text-sm leading-7 text-slate-500">{s.textTa}</p><p className="mt-2 text-sm leading-6 text-slate-500">{s.textEn}</p><a href={waLink} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-gold-dark">Enquire now <ArrowUpRight size={15}/></a></article>)}</div></div>)}</div>
        </section>

        <section id="about" className="bg-white py-20"><div className="site-container grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]"><div className="about-art"><div className="about-seal"><span className="font-tamil text-5xl font-extrabold text-gold">அ</span><span className="mt-2 text-[10px] font-bold uppercase tracking-[.24em] text-white">Amman</span></div><div className="about-caption"><span className="font-tamil text-lg font-bold text-white">அம்மன் பத்திர பதிவு</span><span className="mt-1 block text-xs text-slate-300">Pennadam • Tamil Nadu</span></div></div><div><span className="eyebrow">ABOUT THE BUSINESS</span><h2 className="section-title font-tamil">உங்களை வரவேற்கிறோம்</h2><p className="mt-5 font-tamil text-base leading-8 text-slate-600">அம்மன் பத்திர பதிவு, பெண்ணாடத்தில் சார்பதிவாளர் அலுவலகம் எதிரில் அமைந்துள்ளது. ஆவணப் பதிவு தொடர்பான சேவைகள் குறித்து நேரடியாக விசாரிக்கலாம்.</p><p className="mt-3 leading-7 text-slate-500">Amman Paththira Pathivu is located opposite the Sub-Registrar Office on Main Road, Pennadam. Contact us to discuss your registration-related requirements.</p><div className="mt-8 rounded-2xl border border-slate-100 bg-cream p-5"><p className="text-xs font-bold uppercase tracking-[.18em] text-gold-dark">Contact Person</p><p className="mt-2 font-tamil text-xl font-extrabold text-ink">M. அருள் பிரகாஷ்</p><p className="text-sm text-slate-500">M. Arul Prakash • B.A., B.Ed.</p></div></div></div></section>

        <section className="bg-ink py-16"><div className="site-container grid items-center gap-6 md:grid-cols-[1fr_auto]"><div><span className="text-xs font-bold uppercase tracking-[.2em] text-gold">HAVE A QUESTION?</span><h2 className="mt-3 font-tamil text-2xl font-extrabold text-white sm:text-3xl">உங்கள் தேவையை எங்களிடம் கேளுங்கள்.</h2><p className="mt-2 text-sm leading-6 text-slate-300">Call us or send a WhatsApp message for more information.</p></div><div className="flex flex-col gap-3 sm:flex-row"><a href={`tel:${PHONE_PRIMARY}`} className="primary-cta"><Phone size={17}/> Call {PHONE_PRIMARY}</a><a href={waLink} target="_blank" rel="noreferrer" className="secondary-cta"><MessageCircle size={17}/> WhatsApp</a></div></div></section>

        <section id="contact" className="site-container section-pad"><div className="mx-auto mb-12 max-w-2xl text-center"><span className="eyebrow">GET IN TOUCH</span><h2 className="section-title font-tamil">தொடர்பு கொள்ளுங்கள்</h2><p className="mt-4 text-slate-500">We are located near the Sub-Registrar Office, Pennadam.</p></div><div className="grid gap-5 md:grid-cols-3"><a href={`tel:${PHONE_PRIMARY}`} className="contact-card"><span className="contact-icon"><Phone/></span><span className="text-xs font-bold uppercase tracking-widest text-slate-400">Primary Phone</span><b className="text-lg text-ink">{PHONE_PRIMARY}</b><span className="text-sm text-gold-dark">Tap to call</span></a><a href={`tel:${PHONE_SECONDARY}`} className="contact-card"><span className="contact-icon"><Phone/></span><span className="text-xs font-bold uppercase tracking-widest text-slate-400">Alternative Phone</span><b className="text-lg text-ink">{PHONE_SECONDARY}</b><span className="text-sm text-gold-dark">Tap to call</span></a><a href="https://www.google.com/maps/search/?api=1&query=Sub-Registrar+Office+opposite%2C+Main+Road%2C+Pennadam+606105%2C+Tamil+Nadu" target="_blank" rel="noreferrer" className="contact-card"><span className="contact-icon"><MapPin/></span><span className="text-xs font-bold uppercase tracking-widest text-slate-400">Business Address</span><b className="font-tamil text-base text-ink">சார்பதிவாளர் அலுவலகம் எதிரில்</b><span className="text-sm text-slate-500">Main Road, Pennadam – 606105</span><span className="text-sm text-gold-dark">Open in Maps <ArrowUpRight size={14} className="inline"/></span></a></div><div className="mt-8 rounded-2xl border border-gold/30 bg-white p-6 text-center"><p className="font-tamil text-lg font-bold text-ink">ஆவணப் பதிவு தொடர்பான விவரங்களுக்கு இன்றே தொடர்பு கொள்ளுங்கள்.</p><p className="mt-1 text-sm text-slate-500">For enquiries, contact M. Arul Prakash.</p><a href={waLink} target="_blank" rel="noreferrer" className="gold-button mx-auto mt-5">Send a WhatsApp Message <ArrowUpRight size={16}/></a></div></section>
      </main>

      <footer className="bg-[#0b1528] py-8 text-white"><div className="site-container flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left"><div><p className="font-tamil text-lg font-bold">அம்மன் பத்திர பதிவு</p><p className="mt-1 text-xs text-slate-400">Amman Paththira Pathivu • Pennadam</p></div><div className="text-xs leading-6 text-slate-400">© {new Date().getFullYear()} Amman Paththira Pathivu. All rights reserved.<br/>Service details are subject to direct confirmation.</div><a href="#home" className="text-sm font-semibold text-gold hover:text-white">Back to top ↑</a></div></footer>
      <a href={waLink} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="whatsapp-float"><MessageCircle size={24}/></a>
    </div>
  );
}

export default App;
