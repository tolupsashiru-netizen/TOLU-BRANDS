"use client";

import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X, Instagram, Mail, Phone, MoveUpRight } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    number: "01",
    category: "Fashion design",
    title: "Form & Function",
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1100&q=85",
    alt: "Minimal contemporary fashion outerwear",
  },
  {
    number: "02",
    category: "Footwear concept",
    title: "Made to Move",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1100&q=85",
    alt: "Sculptural sneaker footwear",
  },
  {
    number: "03",
    category: "Creative direction",
    title: "The New Classic",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=85",
    alt: "Editorial fashion portrait",
  },
];

const services = [
  ["01", "Fashion design", "Concept development, garment design and a clear creative point of view."],
  ["02", "Shoe pattern making", "Thoughtful footwear patterns, construction planning and fit-focused development."],
  ["03", "Creative direction", "Visual storytelling and cohesive creative direction for emerging brands."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="site-shell">
        <section className="hero" id="home">
          <header className="header">
            <a className="brand" href="#home" aria-label="Tolu Brands home">
              <span className="brand-mark">T<span>B</span></span>
              <span className="brand-name">TOLU<br />BRANDS</span>
            </a>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <nav className={menuOpen ? "nav nav-open" : "nav"}>
              <a href="#home" onClick={closeMenu}>Home</a>
              <a href="#about" onClick={closeMenu}>About</a>
              <a href="#work" onClick={closeMenu}>Projects</a>
              <a href="#services" onClick={closeMenu}>Services</a>
              <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <span><ArrowUpRight size={16} /></span></a>
            </nav>
          </header>

          <div className="hero-image" role="img" aria-label="Fashion editorial portrait" />
          <div className="hero-copy">
            <p className="eyebrow light">Independent creative studio · Lagos, Nigeria</p>
            <p className="intro">Hey, I’m Tolu</p>
            <h1>Creative<br />by <em>nature.</em></h1>
          </div>
          <div className="hero-aside">
            <span className="orange-line" />
            <h2>Great design should<br />feel like <em>you.</em></h2>
            <p>I bring ideas to life through considered fashion, footwear and visual storytelling.</p>
            <a className="text-link light-link" href="#about">Discover the studio <ArrowDownRight size={17} /></a>
          </div>
          <div className="hero-bottom">
            <div><span>01 / EXPERTISE</span><strong>Fashion design</strong></div>
            <div><span>02 / CRAFT</span><strong>Shoe pattern making</strong></div>
            <div><span>03 / VISION</span><strong>Creative direction</strong></div>
            <div><span>04 / BASED</span><strong>Lagos, Nigeria</strong></div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Areas of practice">
          <p>Ideas made<br />with intention</p>
          <div><span className="trust-symbol">✳</span> Fashion</div>
          <div><span className="trust-symbol">◒</span> Footwear</div>
          <div><span className="trust-symbol">✦</span> Creative</div>
          <div><span className="trust-symbol">↗</span> Culture</div>
        </section>

        <section className="about section-pad" id="about">
          <div className="section-kicker"><span>01</span> / BEHIND THE BRAND</div>
          <div className="about-grid">
            <div>
              <p className="orange-label">The thinking behind the work</p>
              <h2>Shaping ideas<br />into <em>experiences</em><br />that stay with you.</h2>
            </div>
            <div className="about-copy">
              <h3>I’m a multidisciplinary creative focused on fashion design, shoe pattern making and building distinctive visual identities.</h3>
              <p>My approach brings creativity and craft together. From the first sketch to the details that make a piece work, I care about thoughtful design, strong form and the story behind every project.</p>
              <a className="pill-link" href="#contact">Let’s create together <span><ArrowRight size={17} /></span></a>
            </div>
          </div>
          <div className="about-images">
            <div className="about-photo photo-one"><span>01 — THE DETAILS</span></div>
            <div className="about-photo photo-two"><span>02 — THE PROCESS</span></div>
            <div className="about-photo photo-three"><span>03 — THE FINISH</span></div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="section-kicker"><span>02</span> / SELECTED WORK</div>
          <div className="section-heading">
            <div><p className="orange-label">A few things I’ve been making</p><h2>Ideas, made <em>real.</em></h2></div>
            <p>A selection of creative directions and visual explorations. More projects will be added as the portfolio grows.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <a className="project-image" href="#contact" style={{ backgroundImage: `url("${project.image}")` }} aria-label={`Discuss a project like ${project.title}`}>
                  <span className="project-arrow"><ArrowUpRight size={21} /></span>
                </a>
                <div className="project-meta"><span>{project.number} / {project.category}</span><span>↗</span></div>
                <h3>{project.title}</h3>
              </article>
            ))}
          </div>
          <p className="portfolio-note">Portfolio imagery is currently illustrative. Replace these visuals with photographs of your own completed work before publishing to clients.</p>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-kicker"><span>03</span> / WHAT I DO</div>
          <div className="services-layout">
            <div className="services-intro">
              <p className="orange-label">Good work starts with a good idea</p>
              <h2>Creative skills.<br /><em>Considered</em> craft.</h2>
              <p>From early concepts to the finishing details, I help turn a creative vision into something tangible.</p>
            </div>
            <div className="service-list">
              {services.map(([number, title, description]) => (
                <article className="service-item" key={number}>
                  <span className="service-number">{number}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                  <ArrowUpRight className="service-arrow" size={20} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-kicker"><span>04</span> / START A CONVERSATION</div>
          <div className="contact-content">
            <p className="orange-label">Have a project in mind?</p>
            <h2>Let’s make<br />something <em>matter.</em></h2>
            <a className="contact-button" href="mailto:hello@tolubrands.com">Get in touch <span><ArrowUpRight size={19} /></span></a>
          </div>
          <footer className="footer">
            <a className="brand footer-brand" href="#home"><span className="brand-mark">T<span>B</span></span><span className="brand-name">TOLU<br />BRANDS</span></a>
            <p>Independent by nature. Creative by design.<br />Lagos, Nigeria.</p>
            <div className="footer-links">
              <a href="mailto:hello@tolubrands.com" aria-label="Email"><Mail size={18} /></a>
              <a href="#contact" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#home" aria-label="Back to top"><MoveUpRight size={18} /></a>
            </div>
            <span className="copyright">© {new Date().getFullYear()} TOLU BRANDS</span>
          </footer>
        </section>
      </div>
    </main>
  );
}