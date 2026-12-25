import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/manrope";
import {
  GraduationCap,
  BriefcaseBusiness,
  BookOpen,
  ShoppingBag,
  Award,
  Rotate3D,
  MessageCircle,
  CodeXml,
  Smartphone,
  Mail,
  Phone,
  MapPin,
  Download,
  Menu,
  X,
  Layers,
  FileText,
  Plus,
  Pause,
  Play,
  Copy,
  Check,
  Globe,
} from "lucide-react";
import "./style.css";
import Theme from "./Theme.jsx";
import "./themes.css";
import { Parcel, useDepth, lean, reset } from "./effects.jsx";
const pdf = "./Muhammad_Nawaz_Professional_CV.pdf",
  email = "mnawazking6465@gmail.com";
const projects = [
  [
    "Montra Expense Tracker",
    "Mobile app · AI integration",
    "I built Montra, a mobile app for tracking personal expenses. The project gave me hands-on experience integrating AI into a budgeting tool.",
  ],
  [
    "Personal Portfolio",
    "Web development",
    "I created a website to bring my projects, education and technical skills together. Visitors can explore my work and find my contact information in one place.",
  ],
  [
    "Responsive Websites",
    "Website development",
    "I built websites that adapt to different screen sizes. The layouts adjust how navigation, text and images fit together as visitors move between a desktop and a phone.",
  ],
];
const nav = ["Home", "Projects", "About", "Experience", "Contact"];
const chat =
  "https://wa.me/923179605392?text=Hi%20Nawaz%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.";
function WhatsApp({ floating = false }) {
  return (
    <a
      className={floating ? "chat" : "btn whatsapp"}
      href={chat}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Muhammad Nawaz on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle />
      {!floating && "Chat on WhatsApp"}
    </a>
  );
}
function Portrait() {
  const [flipped, flip] = useState(false);
  const [paused, pause] = useState(
    document.documentElement.classList.contains("still"),
  );
  useEffect(() => {
    document.documentElement.classList.toggle("still", paused);
  }, [paused]);
  function tilt(e) {
    if (paused || e.pointerType === "touch") return;
    let r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--x",
      ((e.clientX - r.left) / r.width - 0.5) * 22 + "deg",
    );
    e.currentTarget.style.setProperty(
      "--y",
      ((e.clientY - r.top) / r.height - 0.5) * -20 + "deg",
    );
  }
  return (
    <div
      className={"scene " + (paused ? "paused" : "")}
      onPointerMove={tilt}
      onPointerLeave={reset}
    >
      <div className={"space " + (flipped ? "turned" : "")}>
        <div className="orbit" />
        <div className="orbit second" />
        <button
          className="medallion"
          aria-label={
            flipped
              ? "Show Muhammad Nawaz’s portrait"
              : "Flip portrait to show profile"
          }
          aria-pressed={flipped}
          onClick={() => flip(!flipped)}
        >
          <span className="disc">
            <span className="photo">
              <img alt="Muhammad Nawaz" src="./nawaz.webp" />
            </span>
            <span className="reverse">
              <strong>Muhammad Nawaz</strong>
              <span>
                BS Computer Science
                <br />
                UET Mardan · 2026
              </span>
              <span>
                Web & mobile apps
                <br />
                Amazon FBA
              </span>
            </span>
          </span>
          <span className="hint">
            <Rotate3D />
            {flipped ? "Show photo" : "Flip profile"}
          </span>
        </button>
        {[CodeXml, Smartphone, Layers].map((Icon, i) => (
          <div className={"box b" + i} key={i}>
            <div className="tile">
              {Array.from({ length: 10 }, (_, k) => (
                <i key={k} style={{ transform: "translateZ(" + k + "px)" }} />
              ))}
              <Icon strokeWidth={2.25} />
            </div>
          </div>
        ))}
        <b />
        <b />
        <b />
      </div>
      <button
        className="motion"
        aria-label={paused ? "Play all animations" : "Pause all animations"}
        onClick={() => pause(!paused)}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  );
}
function Art({ i }) {
  return (
    <div className={"art a" + i} aria-hidden="true">
      {i === 0 ? (
        <div className="device">
          <strong>Montra</strong>
          <small>Total expenses</small>
          <em>Rs 24,850</em>
          <div className="bars">
            {[40, 60, 35, 85, 50, 73, 93].map((h) => (
              <i key={h} style={{ height: h + "%" }} />
            ))}
          </div>
        </div>
      ) : (
        <div className="browser">
          <div className="chrome">● ● ●</div>
          {i === 1 ? (
            <>
              <strong>MN.</strong>
              <em>
                Muhammad
                <br />
                Nawaz.
              </em>
              <img src="./nawaz.webp" />
            </>
          ) : (
            <>
              <Globe />
              <em>
                Explore
                <br />
                the outdoors.
              </em>
              <div className="hills" />
            </>
          )}
        </div>
      )}
      {i === 2 && (
        <div className="mini">
          <Globe />
          <div className="hills" />
        </div>
      )}
    </div>
  );
}
function App() {
  useDepth();
  useEffect(() => {
    const section = location.hash.slice(1);
    if (nav.includes(section))
      document.getElementById(section).scrollIntoView({ behavior: "instant" });
    const escape = (e) => {
      if (e.key === "Escape") menu(false);
    };
    addEventListener("keydown", escape);
    return () => removeEventListener("keydown", escape);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries)
          if (isIntersecting) {
            target.classList.add("visible");
            observer.unobserve(target);
          }
      },
      { threshold: 0.06 },
    );
    const targets = document.querySelectorAll(
      ".company,.block h2,.block h3,.block p,.block .btn,.project,.tags div,.row,#Contact .block>div,footer",
    );
    targets.forEach((el) => {
      el.classList.add("reveal");
      const group = el.parentElement;
      const index = Array.from(group.children).indexOf(el);
      el.style.setProperty(
        "--delay",
        Math.min(index, 5) * (group.classList.contains("grid") ? 100 : 45) +
          "ms",
      );
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  const [active, set] = useState("Home"),
    [open, menu] = useState(false),
    [detail, show] = useState(null),
    dialog = useRef(),
    [copied, copy] = useState(false);
  useEffect(() => {
    const track = () =>
      set(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 3
          ? "Contact"
          : nav
              .filter(
                (n) =>
                  document.getElementById(n).getBoundingClientRect().top <= 135,
              )
              .pop() || "Home",
      );
    track();
    addEventListener("scroll", track);
    return () => removeEventListener("scroll", track);
  }, []);
  function view(i) {
    show(i);
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
    menu(false);
  }
  const cv = (
    <a className="btn" href={pdf} download>
      <Download />
      Download CV
    </a>
  );
  const logo = (
    <a className="logo" href="#Home" onClick={() => menu(false)}>
      MN<span>.</span>
    </a>
  );
  return (
    <>
      <header>
        <div className="wrap bar">
          {logo}
          <nav className={open ? "open" : ""}>
            {nav.map((n) => (
              <a
                key={n}
                aria-current={n === active ? "location" : undefined}
                className={n === active ? "active" : ""}
                onClick={() => menu(false)}
                href={"#" + n}
              >
                {n}
              </a>
            ))}
          </nav>
          <div className="controls">
            <Theme />
            {cv}
          </div>
          <button
            className="toggle"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => menu(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section id="Home">
          <div className="aurora" aria-hidden="true" />
          <div className="wrap hero">
            <div>
              <div className="location">
                <MapPin /> Akora Khattak, Pakistan
              </div>
              <h1>
                Muhammad
                <br />
                <span>Nawaz.</span>
              </h1>
              <h2>Web & Mobile App Developer</h2>
              <p>
                I build responsive websites and mobile apps. My work ranges from
                an AI-powered expense tracker to product research for Amazon
                FBA.
              </p>
              <div className="actions">
                <a href="#Contact" className="btn">
                  <Mail />
                  Get in touch
                </a>
                <button className="btn light" onClick={() => view(-1)}>
                  <FileText />
                  View CV
                </button>
              </div>
            </div>
            <Portrait />
          </div>
        </section>
        <section className="wrap block" id="Projects">
          <h2>
            Selected <span>Projects</span>
          </h2>
          <div className="grid">
            {projects.map(([name, type], i) => (
              <button
                className="project"
                onPointerMove={lean}
                onPointerLeave={reset}
                key={name}
                onClick={() => view(i)}
              >
                <Art i={i} />
                <div className="title">
                  {name}
                  <Plus />
                </div>
                <div className="sub">{type}</div>
              </button>
            ))}
          </div>
        </section>
        <section id="About">
          <div className="wrap block split">
            <div>
              <h2>
                About <span>Me</span>
              </h2>
              <p>
                I studied Computer Science at UET Mardan and completed a web
                development internship at EZITECH. Teaching students has also
                helped me explain technical ideas in simple terms.
              </p>
              <h3>Technical skills</h3>
              <div className="tags">
                {[
                  "Web development",
                  "Mobile app development",
                  "AI integration",
                  "Amazon FBA",
                  "Product hunting",
                  "Microsoft Office",
                  "Troubleshooting",
                ].map((t) => (
                  <div key={t}>{t}</div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="edu">
                <GraduationCap />
                Education
              </h3>
              {[
                ["2026", "BS in Computer Science", "UET Mardan"],
                [
                  "2022",
                  "F.Sc. in Computer Science",
                  "Orbit College, Nowshera",
                ],
                [
                  "2020",
                  "Matriculation in Science",
                  "Al Noor Public High School, Mughalki",
                ],
              ].map(([year, degree, school]) => (
                <div className="row" key={year}>
                  <span>{year}</span>
                  <div>
                    {degree}
                    <div className="sub">{school}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="Experience" className="wrap block split">
          <div>
            <h2>
              Experience <span>& Training</span>
            </h2>
            <button className="btn light" onClick={() => view(-1)}>
              <FileText />
              View full CV
            </button>
            <Parcel />
          </div>
          <div>
            <div className="entry">
              <ShoppingBag />
              <h3>Amazon FBA & Product Hunting</h3>
              <p>
                I research products to sell through Fulfillment by Amazon (FBA),
                looking at what shoppers want and which products are already
                available.
              </p>
            </div>
            <div className="entry">
              <BriefcaseBusiness />
              <h3>Web Development Intern</h3>
              <div className="company">EZITECH · 3 months</div>
              <p>
                During my internship at EZITECH, I built websites and applied my
                programming skills to practical web development projects.
              </p>
            </div>
            <div className="entry">
              <BookOpen />
              <h3>Teaching</h3>
              <p>
                I supported students with coursework and technical questions,
                developing my communication and presentation skills.
              </p>
            </div>
            <div className="entry">
              <Award />
              <h3>Certification</h3>
              <p>Microsoft Office</p>
            </div>
          </div>
        </section>
        <section id="Contact">
          <div className="wrap block split">
            <div>
              <h2>Get in touch</h2>
              <a className="email" href={"mailto:" + email}>
                <Mail />
                {email}
              </a>{" "}
              <button
                aria-label="Copy email address"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(email);
                    copy(true);
                    setTimeout(() => copy(false), 2000);
                  } catch {
                    location.href = "mailto:" + email;
                  }
                }}
              >
                {copied ? <Check /> : <Copy />}
              </button>
              <a className="phone" href="tel:+923179605392">
                <Phone />
                0317 9605392
              </a>
              <WhatsApp />
            </div>
            <div className="languages">
              <h3>Languages</h3>
              {[
                ["Pashto", "Native"],
                ["Urdu", "Fluent"],
                ["English", "Professional working proficiency"],
              ].map(([l, v]) => (
                <div key={l}>
                  <strong>{l}</strong>
                  {v}
                </div>
              ))}
            </div>
          </div>
          <footer className="wrap">
            {logo}
            <div>© 2026 Muhammad Nawaz</div>
            <div>
              Developed by{" "}
              <a
                className="credit"
                href="https://hunainafridi.github.io/portfolio/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hunain Zahid
              </a>
            </div>
          </footer>
        </section>
      </main>
      <WhatsApp floating />
      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        aria-label={detail === -1 ? "Curriculum vitae" : "Project overview"}
        className={detail === -1 ? "cv" : ""}
      >
        <article>
          <div className="toolbar">
            {detail === -1 ? cv : "Project overview"}
            <button aria-label="Close" onClick={() => dialog.current.close()}>
              <X />
            </button>
          </div>
          {detail === -1 ? (
            <>
              <a href={pdf} target="_blank" rel="noopener">
                Open PDF
              </a>
              <img src="./resume.png" alt="Muhammad Nawaz’s one-page CV" />
            </>
          ) : (
            detail != null && (
              <>
                <Art i={detail} />
                <small>Illustrative mockup</small>
                <h3>{projects[detail][0]}</h3>
                <p>{projects[detail][2]}</p>
                <a
                  className="btn"
                  href={
                    "mailto:" +
                    email +
                    "?subject=" +
                    encodeURIComponent(projects[detail][0])
                  }
                >
                  <Mail />
                  Ask about this project
                </a>
              </>
            )
          )}
        </article>
      </dialog>
    </>
  );
}
createRoot(document.querySelector("#root")).render(<App />);
