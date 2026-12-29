"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Portrait from "./Portrait";
import OutsideCode from "./OutsideCode";
import { projects, skills } from "./work";

import { copy } from "./copy";

const preferenceKey = "angela-portfolio-language";

function Art({ project }) {
  return (
    <div className={`art ${project.art}`} aria-hidden="true">
      {project.art === "record" && <span className="disc"><i /></span>}
      {project.art === "emoji" && <span className="face"><i /><i /><b /></span>}
      {project.art === "watershed" && <Image src={project.image} alt="" fill sizes="180px" />}
    </div>
  );
}

export default function Home() {
  const [language, setLanguage] = useState("es");
  const [filter, setFilter] = useState("all");
  const t = copy[language];
  const sections = Object.entries(t.sections);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(preferenceKey) === "en") setLanguage("en");
    } catch {
      // Storage can be unavailable in private browsing.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function chooseLanguage(nextLanguage) {
    setLanguage(nextLanguage);
    try {
      window.localStorage.setItem(preferenceKey, nextLanguage);
    } catch {
      // The selection still applies for this visit.
    }
  }
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(null);
  const [play, setPlay] = useState(false);
  const dialog = useRef(null);
  const menu = useRef(null);
  const filtered = projects.filter(p => filter === "all" || p.categories.includes(filter));
  const visible = filter === "all" && !expanded ? filtered.slice(0, 5) : filtered;

  function openProject(project) {
    setSelected(project);
    setPlay(false);
    dialog.current.showModal();
  }

  return (
    <>
      <title>{t.title}</title>
      <meta name="description" content={t.description} />
      <a className="skip" href="#projects">{t.skip}</a>
      <header className="mast" id="home">
        <a href="#home" className="monogram" aria-label={`Angela García, ${t.sections.home}`}>ag<span>.</span></a>
        <nav className="topLinks" aria-label={t.navigation}>
          {sections.slice(0, 3).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="menuWrap">
          <div className="languageSwitch" role="group" aria-label={t.language}>
            {Object.entries({ es: "Español", en: "English" }).map(([code, name]) => (
              <button key={code} type="button" lang={code} aria-label={name} title={name}
                aria-pressed={language === code} onClick={() => chooseLanguage(code)}>
                <span>{code.toUpperCase()}</span>
              </button>
            ))}
          </div>
          <a href="#contact" className="micro contactNav">{t.sections.contact}</a>
          <button popoverTarget="contents" aria-label={t.menu} className="menuButton"><i /><i /></button>
          <nav popover="auto" id="contents" ref={menu} aria-label={t.allSections}>
            {sections.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => menu.current.hidePopover()}>{label}</a>)}
          </nav>
        </div>
      </header>
      <main>
        <section className="hero" aria-labelledby="name">
          <h1 id="name"><span>Angela</span>{" "}<span>García</span></h1>
          <Portrait alt={t.portrait} />
          {/* <div className="heroLeft"><div className="shortRule" /><p className="micro">Universidad del Valle<br />de Guatemala</p></div> */}
          <div className="heroRight"><p>Software,<br /><em>{t.discipline}</em></p><a className="textLink" href="#projects">{t.explore}</a></div>
        </section>
        <section className="highlights" aria-label={t.featured}>
          {projects.slice(0, 3).map(p => <button key={p.title} className="feature" onClick={() => openProject(p)}>
            <Art project={p} /><span className="featureText"><span className="micro">{p.medium[language]}</span><strong>{p.title}</strong><span className="tinyLink">{t.view}</span></span>
          </button>)}
        </section>
        <section className="archive section" id="projects" aria-labelledby="work-title">
          <div className="sectionBar"><h2 id="work-title">{t.sections.projects}</h2><span className="micro">{projects.length} {t.count}</span></div>
          <div className="filters" role="group" aria-label={t.filter}>
            {Object.entries(t.categories).map(([f, label]) => <button key={f} aria-pressed={filter === f} onClick={() => { setFilter(f); setExpanded(false); }}>{label}</button>)}
          </div>
          <div className="workList">
            {visible.map(p => <button key={p.title} onClick={() => openProject(p)} className="workRow">
              <span>{p.title}</span><small>{p.medium[language]}
                {p.categories.length > 1 && <span className="projectTags">{p.categories.map(key => <span key={key}>{t.categories[key]}</span>)}</span>}
              </small><b aria-hidden="true">+</b>
            </button>)}
          </div>
          {filter === "all" && <button className="underlined" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? t.less : t.showAll(projects.length)}</button>}
        </section>
        <section className="profile section" id="aboutme" aria-labelledby="about-title">
          <div><h2 id="about-title">{t.sections.aboutme}</h2><span className="micro">Angela García · UVG</span></div>
          <div className="biography"><p>{t.bio}</p>
            <OutsideCode language={language} t={t} />
          </div>
        </section>
        <section className="toolkit section" id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title">{t.sections.skills}</h2>
          <div>{skills.map(([group, items]) => <details key={group}><summary>{t.skillGroups[group]}</summary><p>{items.join(" · ")}</p></details>)}</div>
        </section>
        <footer id="contact" className="section"><span className="micro">{t.sections.contact}</span><h2>{t.talk}</h2><a className="email" href="mailto:angelargd8@gmail.com">angelargd8@gmail.com</a>
          <div className="footerNav"><nav aria-label={t.social}>{[["GitHub","https://github.com/angelargd8/"],["LinkedIn","https://www.linkedin.com/in/angelargd8/"],["Itch.io","https://angelargd8.itch.io/"]].map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}</nav><a href="#home">{t.back}</a></div>
        </footer>
      </main>
      <dialog ref={dialog} onClose={() => { setPlay(false); setSelected(null); }} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }} aria-labelledby="project-name">
        {selected && <article className="projectSheet">
          <div className="sheetTop"><span className="micro">{selected.categories.map(key => t.categories[key]).join(" · ")} / {selected.medium[language]}</span><button onClick={() => dialog.current.close()} aria-label={t.close} autoFocus>×</button></div>
          <h2 id="project-name">{selected.title}</h2><p>{selected.story[language]}</p>
          {selected.image && (selected.image.endsWith(".gif") && !play ? <button className="demo" onClick={() => setPlay(true)}>{t.play}</button> : <img className="projectImage" src={selected.image} alt={t.screenshot(selected.title)} />)}
          {selected.video && (play ? <iframe className="video" title={t.video(selected.title)} src={`https://www.youtube-nocookie.com/embed/${selected.video}`} allowFullScreen /> : <button className="demo" onClick={() => setPlay(true)}>{t.watch}</button>)}
          <a href={selected.link} target="_blank" rel="noreferrer" className="projectLink">{selected.link.includes("github.com") ? t.repo : t.visit}</a>
        </article>}
      </dialog>
    </>
  );
}
