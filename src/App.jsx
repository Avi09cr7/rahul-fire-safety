import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ArrowDown,
  ArrowUp,
  Menu,
  X,
  Download,
  Phone,
  Mail,
  ShieldCheck,
  BadgeCheck,
  Plus,
  DraftingCompass,
  HardHat,
  FireExtinguisher,
  ClipboardCheck,
  MessagesSquare,
  Wrench,
} from "lucide-react";
import {
  clientLogos,
  PHONE_PRIMARY,
  PHONE_PRIMARY_DISPLAY,
  EMAIL,
  INSTAGRAM,
} from "./company";
import EquipmentShowcase from "./components/EquipmentShowcase";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const links = [
  ["home", "Home"],
  ["about", "About us"],
  ["services", "Services"],
  ["work", "Projects"],
  ["systems", "Equipment"],
  ["clients", "Clients"],
];

function Brand() {
  return (
    <a href="#home" className="brand">
      <img
        src="/assets/rahul-logo.png"
        alt="Rahul Fire Safety"
        width="1588"
        height="352"
      />
    </a>
  );
}

function Header() {
  const [current, setCurrent] = useState("home");
  const [solid, setSolid] = useState(false);
  const dialog = useRef(null);
  useEffect(() => {
    const sections = [...links.map(([id]) => id), "contact"].map((id) =>
      document.getElementById(id),
    );
    function update() {
      setSolid(window.scrollY > 20);
      setCurrent(
        sections.findLast(
          (section) =>
            section.getBoundingClientRect().top < window.innerHeight * 0.35,
        )?.id || "home",
      );
      if (window.innerWidth > 1000 && dialog.current.open)
        dialog.current.close();
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const nav = links.map(([id, label]) => (
    <a
      key={id}
      href={"#" + id}
      aria-current={current === id ? "location" : undefined}
    >
      {label}
    </a>
  ));
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={solid ? "solid" : ""}>
        <div className="container header-inner">
          <Brand />
          <nav aria-label="Main">{nav}</nav>
          <a className="button nav-cta" href="#contact">
            Get in touch <ArrowUpRight />
          </a>
          <button
            className="menu-toggle"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => dialog.current.showModal()}
          >
            <Menu />
          </button>
        </div>
      </header>
      <dialog
        className="mobile-menu"
        ref={dialog}
        aria-label="Navigation"
        onClick={(e) => {
          if (e.target.closest("a")) dialog.current.close();
        }}
      >
        <div className="container">
          <div className="header-inner">
            <Brand />
            <button
              className="menu-toggle"
              aria-label="Close menu"
              onClick={() => dialog.current.close()}
            >
              <X />
            </button>
          </div>
          <nav aria-label="Mobile">
            {nav}
            <a href="#contact">
              Get in touch <ArrowUpRight />
            </a>
          </nav>
          <a className="button" href={"tel:" + PHONE_PRIMARY}>
            <Phone />
            {PHONE_PRIMARY_DISPLAY}
          </a>
        </div>
      </dialog>
    </>
  );
}

const slides = [
  {
    image: "engineer",
    widths: [1860, 3840],
    label: "Fire protection consultants & engineers",
    title: "Fire protection.",
    accent: "Built on trust.",
    text: "We design, install and maintain fire safety systems for industrial, commercial and government facilities across India.",
    action: "Our services",
    target: "services",
  },
  {
    image: "installation",
    widths: [1600, 3200],
    label: "Installation & commissioning",
    title: "From drawings",
    accent: "to handover.",
    text: "Our site teams install and test hydrants, sprinklers, alarms and suppression systems against your project requirements.",
    action: "Discuss a project",
    target: "enquiry",
  },
  {
    image: "equipment",
    widths: [1600, 3200],
    label: "Equipment supply",
    title: "Equipment.",
    accent: "Supplied direct.",
    text: "Already have an installation team? Send us your equipment list for a supply-only quote, from hose couplings to complete assemblies.",
    action: "Our equipment",
    target: "systems",
  },
];

function Hero() {
  const [index, select] = useState(0);
  const slide = slides[index];
  const step = (delta) =>
    select((i) => (i + delta + slides.length) % slides.length);
  return (
    <section
      className="hero"
      id="home"
      aria-label="Fire protection services"
      aria-roledescription="carousel"
    >
      <img
        key={slide.image}
        className={"hero-photo " + slide.image}
        src={"/assets/" + slide.image + ".webp?v=3"}
        srcSet={`/assets/${slide.image}.webp?v=3 ${slide.widths[0]}w, /assets/${slide.image}-large.webp?v=3 ${slide.widths[1]}w`}
        sizes={
          slide.image === "engineer"
            ? "(max-width: 600px) 1000px, (max-width: 1000px) 1630px, max(1480px, 100vw)"
            : "(max-width: 600px) 870px, max(1320px, 83vw)"
        }
        fetchPriority="high"
        alt=""
      />
      <div className="container hero-inner">
        <div aria-live="polite" aria-atomic="true">
          <div key={index} className="hero-copy">
            <p className="eyebrow">{slide.label}</p>
            <h1>
              {slide.title}
              <br />
              <span>{slide.accent}</span>
            </h1>
            <p className="hero-intro">{slide.text}</p>
            <div className="actions">
              <a className="button" href={"#" + slide.target}>
                {slide.action} <ArrowRight />
              </a>
              <a className="button outline" href="#work">
                View projects <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="slide-controls">
            <button
              className="round"
              aria-label="Previous slide"
              onClick={() => step(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              className="round"
              aria-label="Next slide"
              onClick={() => step(1)}
            >
              <ArrowRight />
            </button>
            <span className="counter">
              0{index + 1}
              <span className="track">
                <i
                  style={{ width: ((index + 1) * 100) / slides.length + "%" }}
                />
              </span>
              <span>0{slides.length}</span>
            </span>
          </div>
          <a className="scroll-link" href="#about">
            Scroll to explore <ArrowDown />
          </a>
        </div>
      </div>
    </section>
  );
}

const featured = [
  "TATA",
  "IndianOil",
  "HDFC Bank",
  "BHEL",
  "Haldiram's",
  "State Bank of India",
  "ICICI Bank",
].map((name) => clientLogos.find((c) => c.alt === name));

function Trust() {
  return (
    <div className="trust">
      <div className="container">
        <a href="#clients">
          Trusted by
          <br /> industry leaders
        </a>
        <div className="marks">
          {featured.map((c) => (
            <img key={c.alt} src={c.src} alt={c.alt} />
          ))}
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="container section" id="about">
      <div className="split about-row">
        <div className="about-image">
          <img
            src="/assets/about-team.webp?v=3"
            srcSet="/assets/about-team.webp?v=3 1440w, /assets/about-team-large.webp?v=3 2560w"
            sizes="(max-width: 760px) 100vw, max(820px, 49vw)"
            loading="lazy"
            alt="Illustration of two engineers checking a fire control panel against site plans"
          />
          <div>
            <ShieldCheck /> ISO 9001:2015 certified
          </div>
        </div>
        <div>
          <p className="eyebrow">About Rahul Fire Safety</p>
          <h2>
            Protecting people and property since 2003<span>.</span>
          </h2>
          <p>
            Neeraj Singh founded Rahul Fire Safety in Saharanpur. Today our
            engineers, installation crews and quality team work together from
            the first site survey through commissioning and annual maintenance.
          </p>
          <p>
            We take on government and commercial contracts and supply equipment
            directly to small businesses with their own installers.
          </p>
          <a className="text-link" href="/rahul-fire-safety.pdf" download>
            Download company brochure <Download />
          </a>
        </div>
      </div>
      <dl className="stats">
        <div>
          <dt>Years in fire protection</dt>
          <dd>
            20<span>+</span>
          </dd>
        </div>
        <div>
          <dt>Projects delivered</dt>
          <dd>
            5,000<span>+</span>
          </dd>
        </div>
        <div>
          <dt>Cities served</dt>
          <dd>
            19<span>+</span>
          </dd>
        </div>
      </dl>
    </section>
  );
}

const services = [
  [
    DraftingCompass,
    "Design & engineering",
    "Our engineers prepare layouts and hydraulic calculations using AutoCAD and SprinkCAD. We review the applicable National Building Code of India, TAC guidelines and NFPA standards for each project.",
    "Design and consultancy",
  ],
  [
    HardHat,
    "Installation & commissioning",
    "Our site crews install pipework, pumps, alarms and suppression systems. Testing covers water flow, pressure and alarm operation before handover.",
    "New installation",
  ],
  [
    FireExtinguisher,
    "Equipment supply",
    "Send a bill of quantities or a short list of parts. We check sizes, materials and connections against your specification before quoting for supply.",
    "Equipment supply",
  ],
  [
    ClipboardCheck,
    "Fire safety audits",
    "A site walk-through covers potential ignition sources, escape routes, equipment access and gaps in existing protection. We help prioritise corrective work.",
    "Site survey or audit",
  ],
  [
    MessagesSquare,
    "Project consultancy",
    "Planning a new facility or expanding an existing one? We review hazards, drawings and tender specifications with your team before procurement.",
    "Design and consultancy",
  ],
  [
    Wrench,
    "Annual maintenance",
    "Annual maintenance contracts (AMCs) cover scheduled inspections, servicing and functional checks. The scope can include pumps, hydrants, alarms and extinguishers.",
    "AMC and maintenance",
  ],
];

function Services({ request }) {
  return (
    <section id="services" className="section tint">
      <div className="container split">
        <div>
          <p className="eyebrow">Our services</p>
          <h2>
            From design to annual maintenance<span>.</span>
          </h2>
          <p>
            Choose a single service or bring our team in to manage the full fire
            protection contract.
          </p>
          <a
            className="button ink"
            href="#enquiry"
            onClick={() =>
              request({ requirement: "Government or commercial tender" })
            }
          >
            Discuss a tender <ArrowUpRight />
          </a>
        </div>
        <div className="service-list">
          {services.map(([Icon, title, description, requirement], i) => (
            <details key={title} name="services" open={i === 0}>
              <summary>
                <Icon />
                {title}
                <Plus />
              </summary>
              <div>
                <p>{description}</p>
                <a
                  href="#enquiry"
                  onClick={() => request({ requirement })}
                  className="text-link"
                >
                  Enquire about this service <ArrowUpRight />
                </a>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const systems = [
  [
    "Extinguishers & safety equipment",
    "ABC powder, CO₂, foam, water mist and clean-agent extinguishers, plus fire blankets, signage, buckets and PPE. Selection depends on the fire class and equipment at risk.",
  ],
  [
    "Hydrants, wet risers & hose reels",
    "Landing valves, hose boxes, couplings, branch pipes, water monitors and spare parts. For replacements, share the inlet size, connection type and material.",
  ],
  [
    "Sprinklers & water spray",
    "Automatic sprinklers, alarm and deluge valves, flexible drops and medium- or high-velocity spray nozzles. Hazard classification and available water supply guide the design.",
  ],
  [
    "Detection & alarm systems",
    "Control panels, smoke and heat detectors, manual call points and sounders. Panel compatibility matters when extending an existing system.",
  ],
  [
    "Clean agent & CO₂ suppression",
    "Fixed suppression for specific hazards. Room integrity, occupancy, warning systems and safe evacuation are critical to agent selection, particularly for CO₂ flooding.",
  ],
  [
    "Kitchen & transformer protection",
    "Kitchen hood extinguishing systems protect commercial cooking equipment and extract hoods. Nitrogen injection systems address fire risk in oil-filled transformers.",
  ],
];

function Systems({ request }) {
  return (
    <section id="systems" className="section container">
      <div className="section-head">
        <div>
          <p className="eyebrow">Equipment & systems</p>
          <h2>
            What we supply<span>.</span>
          </h2>
        </div>
        <a
          className="button ink"
          href="#enquiry"
          onClick={() => request({ requirement: "Equipment supply" })}
        >
          Request a supply quote <ArrowUpRight />
        </a>
      </div>
      <div className="split system-row">
        <EquipmentShowcase />
        <div>
          {systems.map(([title, text], i) => (
            <details key={title} name="systems" open={i === 0}>
              <summary>
                {title}
                <Plus />
              </summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
function Clients() {
  const [all, showAll] = useState(false);
  return (
    <section id="clients" className="section tint">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Our clients</p>
            <h2>
              Who we work with<span>.</span>
            </h2>
          </div>
          <button
            className="text-link"
            aria-expanded={all}
            aria-controls="directory"
            onClick={() => showAll(!all)}
          >
            {all
              ? "Show fewer clients"
              : "View all " + clientLogos.length + " clients"}
            <Plus />
          </button>
        </div>
        <div id="directory">
          {(all ? clientLogos : clientLogos.slice(0, 10)).map((c) => (
            <div key={c.alt}>
              <img loading="lazy" src={c.src} alt={c.alt} title={c.alt} />
            </div>
          ))}
        </div>
        <div className="credentials">
          <span>
            <BadgeCheck />
            ISO 9001:2015 certified
          </span>
          <span>
            <BadgeCheck />
            MSME registered
          </span>
          <span>
            <BadgeCheck />
            GeM registered
          </span>
          <span>
            Channel partners{" "}
            <img
              src="/assets/partners/ceasefire.png"
              loading="lazy"
              alt="Ceasefire"
            />
            <img
              src="/assets/partners/mitras-white.png"
              loading="lazy"
              alt="Mitras"
            />
          </span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-row">
          <Brand />
          <a href={"tel:" + PHONE_PRIMARY}>
            <Phone />
            {PHONE_PRIMARY_DISPLAY}
          </a>
          <a href={"mailto:" + EMAIL}>
            <Mail />
            {EMAIL}
          </a>
          <a
            href={"https://instagram.com/" + INSTAGRAM}
            target="_blank"
            rel="noreferrer"
          >
            Instagram <ArrowUpRight />
          </a>
          <a href="#home" className="round" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
        <div className="footer-base">
          <span>
            © {new Date().getFullYear()} Rahul Fire Safety · Rahul Enterprises
          </span>
          <span>
            Brand imagery includes AI illustrations ·{" "}
            <a href="https://sketchfab.com/3d-models/realistic-fire-extinguisher-8b52b1f4c4c44bb9866146f60dbe534c">
              Extinguisher model by RED2000 · CC BY 4.0
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [requestedService, request] = useState(null);
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Trust />
        <About />
        <Services request={request} />
        <Projects request={request} />
        <Systems request={request} />
        <Clients />
        <Contact requestedService={requestedService} />
      </main>
      <Footer />
    </>
  );
}
