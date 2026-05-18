import { useState, type FormEvent } from "react";
import {
  Sun, Phone, MapPin, Clock, Star, MessageCircle, CheckCircle2,
  Zap, Battery, Wrench, Lightbulb, Building2, Menu, X,
  Facebook, Instagram, Twitter, ArrowRight, Loader2, ShieldCheck,
  Leaf, Headphones,
} from "lucide-react";
import heroImg from "@/assets/hero-solar.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";

const WHATSAPP_NUMBER = "2348132480894";
const PHONE_DISPLAY = "+234 813 248 0894";
const ADDRESS = "The Market Place, B27, 11-13 Ariyibi - Oke St, Lagos 100261, Lagos, Nigeria";

const services = [
  { icon: Sun, title: "Solar Panel Installation", desc: "High-efficiency solar panels professionally installed for homes and offices." },
  { icon: Zap, title: "Inverter Installation", desc: "Reliable inverter systems that keep your power steady around the clock." },
  { icon: Battery, title: "Battery Solutions", desc: "Long-lasting lithium and tubular batteries sized for your energy needs." },
  { icon: Wrench, title: "Solar Maintenance", desc: "Scheduled service, cleaning, and repairs to maximize your system's lifespan." },
  { icon: Lightbulb, title: "Energy Consultation", desc: "Expert advice on the right system, savings, and ROI for your property." },
  { icon: Building2, title: "Residential & Commercial", desc: "Custom solar systems for homes, shops, factories, and large facilities." },
];

const reasons = [
  { icon: Clock, t: "24/7 Availability", d: "We're here whenever you need us — day or night." },
  { icon: ShieldCheck, t: "Certified Technicians", d: "Trained, experienced solar engineers you can trust." },
  { icon: Leaf, t: "Clean & Sustainable", d: "Cut emissions while cutting your power bills." },
  { icon: Headphones, t: "Fast Customer Support", d: "Real humans, quick replies, problems solved fast." },
];

const reviews = [
  { name: "Ibrahim A.", text: "Professional installation and excellent customer service." },
  { name: "Grace O.", text: "My electricity issues reduced drastically after installation." },
  { name: "Daniel T.", text: "Reliable team and quality solar setup." },
];

const steps = [
  { n: "01", t: "Consultation", d: "We listen to your energy needs and budget." },
  { n: "02", t: "Site Inspection", d: "Free survey to design the perfect system." },
  { n: "03", t: "Installation", d: "Clean, certified installation by our experts." },
  { n: "04", t: "Support & Maintenance", d: "Ongoing care so your system performs for years." },
];

export default function App() {
  return (
    <div className="min-h-screen bg-white text-brand-blue">
      <Nav />
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <WhyUs />
      <Gallery />
      <Process />
      <Reviews />
      <QuoteSection />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
      <MobileCallBar />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#gallery", label: "Gallery" },
    { href: "#quote", label: "Quote" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/85 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-sun flex items-center justify-center shadow-glow">
            <Sun className="h-5 w-5 text-brand-blue" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-tight text-brand-blue">E FRANGOLD</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-500">Solar Energy</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-brand-blue/80 hover:text-brand-green transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a href={`tel:+${WHATSAPP_NUMBER}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-brand-green">
            <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
          </a>
          <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition shadow-glow">
            Free Quote <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <button className="md:hidden p-2 text-brand-blue" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-3 flex flex-col gap-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-sm font-medium text-brand-blue/80">
                {l.label}
              </a>
            ))}
            <a href="#quote" onClick={() => setOpen(false)} className="rounded-full bg-brand-green text-white px-4 py-2 text-sm font-semibold text-center">
              Request Free Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <img src={heroImg} alt="Modern home in Lagos powered by solar panels" width={1920} height={1280} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-36 text-white">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-3 py-1 text-xs font-semibold uppercase tracking-wider border border-white/20">
            <Leaf className="h-3.5 w-3.5 text-brand-green" /> Clean energy for Nigeria
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-balance">
            Power Your Home & Business with{" "}
            <span className="bg-gradient-sun bg-clip-text text-transparent">Reliable Solar Energy</span>
          </h1>
          <p className="mt-5 text-lg text-white/85 max-w-2xl">
            Affordable, sustainable, and efficient solar solutions for homes and businesses in Nigeria.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-brand-green text-white px-6 py-3 text-sm font-bold hover:opacity-90 transition shadow-glow">
              Request Free Quote <ArrowRight className="h-4 w-4" />
            </a>
            <a href={`tel:+${WHATSAPP_NUMBER}`} className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/30 px-6 py-3 text-sm font-bold text-white hover:bg-white/20 transition">
              <Phone className="h-4 w-4" /> Call Now
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-brand-yellow text-brand-yellow" />)}</div>
              <span className="font-semibold">5.0 Google Rating</span>
            </div>
            <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-green" /> Open 24 Hours</div>
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-green" /> Certified Experts</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: Clock, t: "24/7 Service" },
    { icon: ShieldCheck, t: "Reliable Solar Experts" },
    { icon: Leaf, t: "Clean Energy Solutions" },
    { icon: Star, t: "5.0 Google Rating" },
  ];
  return (
    <section className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((it) => (
          <div key={it.t} className="flex items-center justify-center gap-2 text-sm font-semibold text-brand-blue">
            <it.icon className="h-5 w-5 text-brand-green" /> {it.t}
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-brand-green">About Us</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-brand-blue text-balance">
            Lagos's trusted partner for dependable solar power.
          </h2>
          <p className="mt-5 text-slate-600 leading-relaxed">
            E FRANGOLD SOLAR ENERGY is a leading solar energy company based in Lagos, Nigeria.
            We design, supply, and install dependable solar systems — including solar panels, inverters,
            and battery storage — for homes, offices, and businesses. Our mission is simple: deliver
            clean, affordable, and uninterrupted power so you never have to worry about the grid again.
          </p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            {["Tailored system design", "Quality-tested components", "Transparent pricing", "Long-term support"].map((p) => (
              <div key={p} className="flex items-center gap-2 text-sm text-brand-blue/85">
                <CheckCircle2 className="h-5 w-5 text-brand-green flex-shrink-0" /> {p}
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img src={g4} alt="Modern home powered by solar" width={1024} height={1024} loading="lazy" className="rounded-3xl shadow-card w-full object-cover aspect-[4/3]" />
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-card p-5 border border-slate-200 hidden md:block">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-gradient-sun flex items-center justify-center">
                <Sun className="h-6 w-6 text-brand-blue" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-brand-blue">500+</div>
                <div className="text-xs text-slate-500">Installations completed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-widest font-bold text-brand-green">What we do</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-brand-blue text-balance">
            Complete solar solutions, end-to-end.
          </h2>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="group rounded-2xl bg-white border border-slate-200 p-7 shadow-card hover:-translate-y-1 hover:shadow-glow transition-all">
              <div className="h-12 w-12 rounded-xl bg-brand-green/10 flex items-center justify-center group-hover:bg-brand-green transition-colors">
                <s.icon className="h-6 w-6 text-brand-green group-hover:text-white" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-brand-blue">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1 grid sm:grid-cols-2 gap-5">
          {reasons.map((r) => (
            <div key={r.t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <div className="h-11 w-11 rounded-lg bg-brand-yellow flex items-center justify-center">
                <r.icon className="h-5 w-5 text-brand-blue" />
              </div>
              <h3 className="mt-4 font-bold text-brand-blue">{r.t}</h3>
              <p className="mt-1 text-sm text-slate-600">{r.d}</p>
            </div>
          ))}
        </div>
        <div className="order-1 lg:order-2">
          <span className="text-xs uppercase tracking-widest font-bold text-brand-green">Why choose us</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-brand-blue text-balance">
            Power you can count on. Service that shows up.
          </h2>
          <p className="mt-5 text-slate-600 leading-relaxed">
            From the first call to long-term maintenance, our team treats your project like our own — with
            transparent pricing, quality components, and a 24/7 support line you can actually reach.
          </p>
          <a href="#quote" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-blue text-white px-6 py-3 text-sm font-bold hover:opacity-90 transition">
            Start your project <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const imgs = [
    { src: g1, alt: "Solar panel installation" },
    { src: g2, alt: "Inverter and battery setup" },
    { src: g3, alt: "Commercial rooftop solar array" },
    { src: g4, alt: "Residential solar home" },
  ];
  return (
    <section id="gallery" className="py-20 md:py-28 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-widest font-bold text-brand-green">Our work</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-brand-blue text-balance">
            Real installations across Lagos.
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {imgs.map((im, i) => (
            <div key={i} className={`relative overflow-hidden rounded-2xl shadow-card group ${i === 0 ? "col-span-2 row-span-2 aspect-square lg:aspect-auto" : "aspect-square"}`}>
              <img src={im.src} alt={im.alt} loading="lazy" width={1024} height={1024} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/60 to-transparent opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-widest font-bold text-brand-green">How it works</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-brand-blue text-balance">
            From consultation to clean power in four steps.
          </h2>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="relative rounded-2xl border border-slate-200 bg-white p-7 shadow-card">
              <div className="text-5xl font-extrabold bg-gradient-sun bg-clip-text text-transparent">{s.n}</div>
              <h3 className="mt-3 text-lg font-bold text-brand-blue">{s.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="py-20 md:py-28 bg-brand-blue text-white relative overflow-hidden">
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-green/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-yellow/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-brand-yellow text-brand-yellow" />)}
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-balance">Loved by homeowners and businesses.</h2>
          <p className="mt-3 text-white/75">5.0 average rating from happy customers across Lagos.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-2xl bg-white/5 backdrop-blur border border-white/10 p-7">
              <div className="flex gap-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-brand-yellow text-brand-yellow" />)}</div>
              <p className="mt-4 text-white/90 leading-relaxed">"{r.text}"</p>
              <div className="mt-5 font-bold">— {r.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteSection() {
  return (
    <section id="quote" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10 items-start">
        <div className="lg:col-span-2">
          <span className="text-xs uppercase tracking-widest font-bold text-brand-green">Get started</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-brand-blue text-balance">
            Request your free solar quote.
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Tell us about your power needs and we'll send a tailored proposal on WhatsApp within minutes.
            No obligations, no pressure — just clear options.
          </p>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-brand-green" /> Free site assessment</div>
            <div className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-brand-green" /> Transparent pricing</div>
            <div className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-brand-green" /> Fast WhatsApp response</div>
          </div>
        </div>
        <div className="lg:col-span-3">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}

function QuoteForm() {
  const [form, setForm] = useState({ name: "", phone: "", location: "", service: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.phone.trim()) e.phone = "Please enter your phone";
    else if (!/^[\d+\s()-]{7,20}$/.test(form.phone)) e.phone = "Enter a valid phone number";
    if (!form.location.trim()) e.location = "Please enter your location";
    if (!form.service) e.service = "Please select a service";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      const text =
`Hello E FRANGOLD SOLAR ENERGY, I would like to request a quote.

Name: ${form.name}
Phone: ${form.phone}
Location: ${form.location}
Service Needed: ${form.service}

Message:
${form.message || "(no additional message)"}

Please get back to me with more details. Thank you.`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      setTimeout(() => {
        window.open(url, "_blank", "noopener,noreferrer");
        setTimeout(() => setStatus("idle"), 1500);
      }, 700);
    }, 600);
  }

  const inputCls = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/30 transition";

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white border border-slate-200 shadow-card p-6 md:p-8">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-brand-blue">Full Name *</label>
          <input className={inputCls + " mt-1"} value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="John Adekunle" maxLength={100} />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label className="text-xs font-semibold text-brand-blue">Phone Number *</label>
          <input className={inputCls + " mt-1"} value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+234 800 000 0000" maxLength={20} />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>
        <div>
          <label className="text-xs font-semibold text-brand-blue">Location *</label>
          <input className={inputCls + " mt-1"} value={form.location} onChange={(e) => update("location", e.target.value)} placeholder="Ikeja, Lagos" maxLength={120} />
          {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}
        </div>
        <div>
          <label className="text-xs font-semibold text-brand-blue">Service Needed *</label>
          <select className={inputCls + " mt-1"} value={form.service} onChange={(e) => update("service", e.target.value)}>
            <option value="">Select a service</option>
            <option>Solar Installation</option>
            <option>Inverter Setup</option>
            <option>Battery Solutions</option>
            <option>Maintenance</option>
            <option>Consultation</option>
          </select>
          {errors.service && <p className="mt-1 text-xs text-red-600">{errors.service}</p>}
        </div>
      </div>
      <div className="mt-4">
        <label className="text-xs font-semibold text-brand-blue">Message</label>
        <textarea className={inputCls + " mt-1 min-h-[110px]"} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Tell us about your power needs..." maxLength={1000} />
      </div>
      <button
        type="submit"
        disabled={status !== "idle"}
        className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-brand-green text-white px-7 py-3.5 text-sm font-bold hover:opacity-90 disabled:opacity-80 transition shadow-glow"
      >
        {status === "loading" && <><Loader2 className="h-4 w-4 animate-spin" /> Preparing…</>}
        {status === "success" && <><CheckCircle2 className="h-4 w-4" /> Opening WhatsApp…</>}
        {status === "idle" && <>Request Free Quote <ArrowRight className="h-4 w-4" /></>}
      </button>
      <p className="mt-3 text-xs text-slate-500">By submitting, your details will be sent to us via WhatsApp.</p>
    </form>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-brand-green">Contact</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-brand-blue text-balance">
            Visit, call, or message us anytime.
          </h2>
          <div className="mt-8 space-y-5">
            <ContactRow icon={MapPin} title="Office address" text={ADDRESS} />
            <ContactRow icon={Phone} title="Phone" text={PHONE_DISPLAY} href={`tel:+${WHATSAPP_NUMBER}`} />
            <ContactRow icon={Clock} title="Business hours" text="Open 24 Hours · 7 days a week" />
            <ContactRow icon={MessageCircle} title="WhatsApp" text="Chat with us instantly" href={`https://wa.me/${WHATSAPP_NUMBER}`} />
          </div>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-card border border-slate-200 min-h-[360px]">
          <iframe
            title="E FRANGOLD SOLAR ENERGY location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
            className="w-full h-full min-h-[360px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, title, text, href }: { icon: typeof MapPin; title: string; text: string; href?: string }) {
  const body = (
    <div className="flex gap-4">
      <div className="h-11 w-11 rounded-xl bg-brand-green/15 flex items-center justify-center flex-shrink-0">
        <Icon className="h-5 w-5 text-brand-green" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider font-bold text-slate-500">{title}</div>
        <div className="mt-0.5 text-sm md:text-base font-medium text-brand-blue">{text}</div>
      </div>
    </div>
  );
  return href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block hover:opacity-80 transition">{body}</a> : body;
}

function Footer() {
  return (
    <footer className="bg-brand-blue text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-sun flex items-center justify-center">
              <Sun className="h-5 w-5 text-brand-blue" />
            </div>
            <div className="font-extrabold tracking-tight">E FRANGOLD SOLAR ENERGY</div>
          </div>
          <p className="mt-4 text-sm text-white/75 max-w-sm">
            Clean, reliable solar power for homes and businesses across Lagos and Nigeria.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social" className="h-9 w-9 rounded-full bg-white/10 hover:bg-brand-green flex items-center justify-center transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest font-bold text-brand-green">Explore</div>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li><a href="#about" className="hover:text-brand-green">About</a></li>
            <li><a href="#services" className="hover:text-brand-green">Services</a></li>
            <li><a href="#gallery" className="hover:text-brand-green">Gallery</a></li>
            <li><a href="#quote" className="hover:text-brand-green">Get a quote</a></li>
            <li><a href="#contact" className="hover:text-brand-green">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest font-bold text-brand-green">Reach us</div>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-brand-green flex-shrink-0" /> {ADDRESS}</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-brand-green" /> {PHONE_DISPLAY}</li>
            <li className="flex gap-2"><Clock className="h-4 w-4 mt-0.5 text-brand-green" /> Open 24 Hours</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 text-xs text-white/65 flex flex-wrap items-center justify-between gap-2">
          <div>© {new Date().getFullYear()} E FRANGOLD SOLAR ENERGY. All rights reserved.</div>
          <div>Powered by sunshine ☀️</div>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 h-14 w-14 rounded-full bg-brand-green text-white shadow-glow flex items-center justify-center hover:scale-110 transition animate-float"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}

function MobileCallBar() {
  return (
    <a
      href={`tel:+${WHATSAPP_NUMBER}`}
      className="md:hidden fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full bg-brand-blue text-white px-5 h-14 shadow-glow font-bold text-sm"
    >
      <Phone className="h-5 w-5" /> Call Now
    </a>
  );
}

declare module "*.jpg";
declare module "*.png";
declare module "*.svg";
