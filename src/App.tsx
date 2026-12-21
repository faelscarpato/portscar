import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Braces,
  Check,
  ChevronRight,
  Code2,
  Layers3,
  MoveRight,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { CaseStory } from "./components/CaseStory";
import { Contact } from "./components/Contact";
import { NoteDialog, ProjectDialog } from "./components/Dialogs";
import { Header } from "./components/Header";
import { ProjectVisual } from "./components/ProjectVisual";
import { WireField } from "./components/WireField";
import { experience, notes, processSteps, projects, skillGroups, type Project } from "./data";

const filters = ["Todos", "Plataforma", "Produto", "Sistema", "Open source"] as const;

const services = [
  {
    number: "S.01",
    title: "PRODUTO DO ZERO",
    text: "Da hipótese ao primeiro release: recorte, protótipo funcional, arquitetura e interface no mesmo fluxo.",
    items: ["Discovery técnico", "MVP navegável", "Base para escalar"],
    icon: Braces,
  },
  {
    number: "S.02",
    title: "SISTEMAS COMPLEXOS",
    text: "Dashboards e operações com muitos dados, regras e estados — organizados em torno da próxima decisão.",
    items: ["Arquitetura de informação", "Integrações e eventos", "Permissões e auditoria"],
    icon: Layers3,
  },
  {
    number: "S.03",
    title: "DESIGN ENGINEERING",
    text: "O elo entre Figma e produção: componentes, tokens, acessibilidade e motion com contratos claros.",
    items: ["Design systems", "Prototipagem real", "Documentação viva"],
    icon: Code2,
  },
  {
    number: "S.04",
    title: "EVOLUÇÃO & PERFORMANCE",
    text: "Diagnóstico e melhoria de produtos existentes sem trocar tudo por uma stack nova apenas por tendência.",
    items: ["Core Web Vitals", "Refatoração incremental", "DX e observabilidade"],
    icon: Asterisk,
  },
];

function MaskedLine({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <span className={`masked-line ${className}`}>
      <motion.span
        initial={{ y: "112%", rotate: 2 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 54, clipPath: "inset(0 0 22% 0)" }}
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.62, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ index, eyebrow, title, inverse = false }: { index: string; eyebrow: string; title: ReactNode; inverse?: boolean }) {
  return (
    <Reveal className={`section-heading ${inverse ? "inverse" : ""}`}>
      <div className="section-heading-top"><span className="section-kicker">{index} / {eyebrow}</span><span className="heading-rule" /></div>
      <h2>{title}</h2>
    </Reveal>
  );
}

export default function App() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroImageY = useTransform(heroProgress, [0, 1], [0, 180]);
  const heroImageScale = useTransform(heroProgress, [0, 1], [1, 1.18]);
  const heroImageClip = useTransform(heroProgress, [0, 1], ["inset(0% 0% 0% 0%)", "inset(12% 8% 12% 8%)"]);
  const heroTitleY = useTransform(heroProgress, [0, 1], [0, -110]);
  const heroTitleRotate = useTransform(heroProgress, [0, 1], [0, -2]);

  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedNote, setSelectedNote] = useState<(typeof notes)[number] | null>(null);
  const [activeSkill, setActiveSkill] = useState(skillGroups[0].id);
  const [toast, setToast] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactVersion, setContactVersion] = useState(0);

  const visibleProjects = filter === "Todos" ? projects : projects.filter((project) => project.category === filter);
  const currentSkills = skillGroups.find((group) => group.id === activeSkill) ?? skillGroups[0];

  const navigateSkills = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % skillGroups.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + skillGroups.length) % skillGroups.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = skillGroups.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActiveSkill(skillGroups[next].id);
    document.getElementById(`skill-tab-${skillGroups[next].id}`)?.focus();
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const discussProject = (project: Project) => {
    setSelectedProject(null);
    setContactMessage(`Tenho um desafio relacionado ao case ${project.title}. O contexto é: `);
    setContactVersion((version) => version + 1);
    window.setTimeout(() => {
      document.querySelector("#contato")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      document.querySelector<HTMLInputElement>("#contato input")?.focus({ preventScroll: true });
    }, 180);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="site-shell">
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <Header />

      <main id="conteudo">
        <section id="topo" className="hero" ref={heroRef} aria-labelledby="hero-title">
          <WireField />
          <div className="hero-grid-lines" aria-hidden="true" />
          <motion.div
            className="hero-portrait-wrap"
            style={{ y: reduceMotion ? 0 : heroImageY, scale: reduceMotion ? 1 : heroImageScale, clipPath: reduceMotion ? undefined : heroImageClip }}
          >
            <motion.div
              className="hero-portrait-reveal"
              initial={{ clipPath: "inset(100% 0 0 0)", x: 60 }}
              animate={{ clipPath: "inset(0% 0 0 0)", x: 0 }}
              transition={{ duration: 0.9, delay: 0.28, ease: [0.76, 0, 0.24, 1] }}
            >
              <img src="/images/rafael-pop-art.jpg" alt="Retrato ilustrado de Rafael Scarpato em estilo pop-art" className="hero-portrait" loading="eager" decoding="async" fetchPriority="high" />
              <span className="portrait-caption mono">RETRATO / CÓDIGO / 2026</span>
            </motion.div>
          </motion.div>

          <div className="hero-top-meta mono">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>FULL-STACK DEVELOPER<br />& PRODUCT ENGINEER</motion.span>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>BRASIL · UTC−3<br />DISPONÍVEL PARA PROJETOS</motion.span>
          </div>

          <motion.h1 id="hero-title" className="hero-title" style={{ y: reduceMotion ? 0 : heroTitleY, rotate: reduceMotion ? 0 : heroTitleRotate }}>
            <MaskedLine delay={0.08}>RAFAEL</MaskedLine>
            <MaskedLine delay={0.18} className="hero-title-second">SCARPATO<span className="hero-title-dot">.</span></MaskedLine>
          </motion.h1>

          <motion.div className="hero-intro" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.82, duration: 0.5 }}>
            <span className="hero-intro-index mono">[ O QUE EU FAÇO ]</span>
            <p>Transformo problemas complexos em <strong>produtos digitais rápidos, claros e vivos.</strong> Do banco de dados ao último pixel.</p>
            <div className="hero-actions">
              <a className="hard-button hard-button-lime" href="#projetos">VER PROJETOS <ArrowDownRight size={22} /></a>
              <a className="text-link" href="#contato">INICIAR UM PROJETO <ArrowUpRight size={20} /></a>
            </div>
          </motion.div>

          <motion.div className="hero-sticker" initial={{ scale: 0, rotate: -18 }} animate={{ scale: 1, rotate: -8 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 1 }}>
            <span>DESIGN</span><Asterisk size={28} /><span>CÓDIGO</span>
          </motion.div>
          <a className="hero-scroll mono" href="#sobre"><ArrowDown size={17} /> SCROLL / EXPLORAR</a>
        </section>

        <div className="marquee" aria-label="Tecnologias e disciplinas">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div className="marquee-content" key={copy} aria-hidden={copy === 1}>
                {["REACT", "TYPESCRIPT", "NODE.JS", "DESIGN SYSTEMS", "WEBGL", "POSTGRESQL", "PRODUTO"].map((item) => <span key={item}>{item}<Asterisk /></span>)}
              </div>
            ))}
          </div>
        </div>

        <section id="sobre" className="about-section">
          <SectionHeading index="00" eyebrow="MANIFESTO" title={<>ENTRE O PIXEL<br />E O <span>BANCO.</span></>} />
          <div className="about-grid">
            <Reveal className="about-lead">
              <p>Eu sou Rafael, desenvolvedor full-stack com prática de design. Gosto do território em que <strong>regra de negócio, interface e movimento precisam responder à mesma pergunta.</strong></p>
              <p>Não começo pela stack. Começo pelo atrito: onde alguém repete trabalho, onde um dado perde contexto, onde uma interface esconde a próxima ação. A tecnologia entra para remover esse atrito — e permanece legível para quem vem depois.</p>
              <a href="#experiencia" className="text-link dark-link">MINHA TRAJETÓRIA <ArrowRight size={20} /></a>
            </Reveal>
            <Reveal className="about-principles" delay={0.08}>
              {[
                ["01", "CLAREZA > TRUQUE", "Motion orienta hierarquia. Dashboard prioriza decisão. Se um efeito não explica nada, ele precisa merecer o custo."],
                ["02", "ESTADO TAMBÉM É UX", "Loading, vazio, erro e sucesso fazem parte do fluxo principal. O caminho infeliz não fica para o final."],
                ["03", "FEITO PARA CONTINUAR", "Componentes, testes e decisões documentadas para o produto sobreviver ao próximo ciclo — e ao próximo dev."],
              ].map(([number, title, text]) => (
                <div className="principle" key={number}><span className="mono">{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>
              ))}
            </Reveal>
          </div>
          <Reveal className="about-stats">
            {[
              ["08+", "ANOS ENTRE DESIGN E CÓDIGO"],
              ["04", "PONTAS: PRODUTO, FRONT, BACK E DX"],
              ["01", "RESPONSÁVEL DO CONTEXTO AO DEPLOY"],
            ].map(([value, label]) => <div key={label}><strong>{value}</strong><span className="mono">{label}</span></div>)}
          </Reveal>
        </section>

        <section id="atuacao" className="services-section">
          <SectionHeading index="01A" eyebrow="COMO POSSO ENTRAR" title={<>MENOS HANDOFF.<br /><span>MAIS CONTEXTO.</span></>} inverse />
          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal className="service-card" key={service.number} delay={index * 0.05}>
                  <div className="service-card-top"><span className="mono">{service.number}</span><Icon size={32} strokeWidth={1.7} /></div>
                  <h3>{service.title}</h3><p>{service.text}</p>
                  <ul>{service.items.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section id="projetos" className="projects-section">
          <SectionHeading index="01" eyebrow="TRABALHOS SELECIONADOS" title={<>CÓDIGO QUE<br /><span>MOVE AGULHAS.</span></>} inverse />
          <Reveal className="project-intro-row">
            <p>Seis recortes de produto, arquitetura e interface. Abra cada case para ver o problema, as decisões e o que foi construído.</p>
            <span className="mono">{String(visibleProjects.length).padStart(2, "0")} PROJETOS À VISTA</span>
          </Reveal>
          <div className="project-filters" role="group" aria-label="Filtrar projetos por categoria">
            {filters.map((item) => (
              <button key={item} type="button" className={filter === item ? "active" : ""} onClick={() => setFilter(item)} aria-pressed={filter === item}>
                {item.toUpperCase()}<span>{item === "Todos" ? projects.length : projects.filter((project) => project.category === item).length}</span>
              </button>
            ))}
          </div>
          <motion.div className="projects-grid" layout>
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <motion.article
                  layout
                  key={project.id}
                  className={`project-card project-${project.id}`}
                  initial={{ opacity: 0, y: 60, rotate: index % 2 ? 1 : -1 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.92, x: index % 2 ? 60 : -60 }}
                  transition={{ duration: 0.28, delay: index * 0.035 }}
                >
                  <button type="button" className="project-card-button" onClick={() => setSelectedProject(project)} aria-label={`Abrir case ${project.title}`}>
                    <div className={`visual-frame tone-${project.accent}`}>
                      <ProjectVisual visual={project.visual} />
                      <span className="project-open-icon"><ArrowUpRight size={27} /></span>
                    </div>
                    <div className="project-card-meta mono"><span>{project.number} / {project.category}</span><span>{project.year}</span></div>
                    <h3>{project.title}<ArrowUpRight size={34} /></h3>
                    <p>{project.summary}</p>
                    <div className="project-card-bottom">
                      <div className="tag-list">{project.stack.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div>
                      <span className="case-link mono">ABRIR CASE <ChevronRight size={16} /></span>
                    </div>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <CaseStory />

        <section id="stack" className="stack-section">
          <SectionHeading index="03" eyebrow="FERRAMENTAS & CRITÉRIO" title={<>STACK É MEIO.<br /><span>NÃO IDENTIDADE.</span></>} inverse />
          <div className="stack-layout">
            <Reveal className="stack-sidebar">
              <p>Escolho ferramentas pela restrição do produto, pela manutenção e pelo time. Estes números são uma autoavaliação de prática, não certificação.</p>
              <div className="skill-tabs" role="tablist" aria-label="Áreas de competência">
                {skillGroups.map((group, index) => (
                  <button
                    key={group.id}
                    id={`skill-tab-${group.id}`}
                    type="button"
                    role="tab"
                    tabIndex={activeSkill === group.id ? 0 : -1}
                    aria-selected={activeSkill === group.id}
                    aria-controls="skill-panel"
                    className={activeSkill === group.id ? "active" : ""}
                    onClick={() => setActiveSkill(group.id)}
                    onKeyDown={(event) => navigateSkills(event, index)}
                  >
                    <span className="mono">{group.index}</span>{group.label}<MoveRight size={23} />
                  </button>
                ))}
              </div>
            </Reveal>
            <div id="skill-panel" className="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${currentSkills.id}`}>
              <AnimatePresence mode="wait">
                <motion.div key={currentSkills.id} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.22 }}>
                  <div className="skill-panel-header"><span className="skill-panel-letter">{currentSkills.index}</span><div><h3>{currentSkills.label}</h3><p>{currentSkills.description}</p></div></div>
                  <div className="skill-list">
                    {currentSkills.skills.map((skill, index) => (
                      <motion.div className="skill-item" key={skill.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
                        <div className="skill-item-title"><h4>{skill.name}</h4><strong>{skill.level}<small>/100</small></strong></div>
                        <div className="skill-bar" aria-label={`${skill.name}: ${skill.level} de 100`}><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: skill.level / 100 }} transition={{ duration: 0.55, delay: 0.1 + index * 0.06, ease: [0.16, 1, 0.3, 1] }} /></div>
                        <p className="mono">{skill.note}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <Reveal className="tools-tape">
            {["React", "Next.js", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "Redis", "Docker", "Figma", "Playwright", "OpenTelemetry", "Three.js"].map((tool, index) => <span key={tool}><small>{String(index + 1).padStart(2, "0")}</small>{tool}</span>)}
          </Reveal>
        </section>

        <section id="experiencia" className="experience-section">
          <SectionHeading index="04" eyebrow="TRAJETÓRIA" title={<>APRENDER.<br />CONSTRUIR. <span>REPETIR.</span></>} />
          <div className="experience-list">
            {experience.map((item, index) => (
              <Reveal className="experience-row" key={item.period} delay={index * 0.04}>
                <div className="experience-period mono">{item.period}</div>
                <div className="experience-role"><h3>{item.role}</h3><span>{item.company}</span></div>
                <p>{item.text}</p>
                <div className="tag-list dark-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="processo" className="process-section">
          <SectionHeading index="05" eyebrow="PROCESSO DE TRABALHO" title={<>SEM CAIXA<br /><span>PRETA.</span></>} inverse />
          <Reveal className="process-intro"><p>Você acompanha decisões, riscos e entregas desde o primeiro dia. O processo muda conforme o desafio; a transparência não.</p></Reveal>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <Reveal className="process-step" key={step.number} delay={index * 0.05}>
                <div className="process-number">{step.number}</div>
                <span className="mono">{step.duration}</span>
                <h3>{step.title}</h3><p>{step.text}</p>
                <div className="process-output"><ArrowDownRight size={20} /><span className="mono">{step.output}</span></div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="notas" className="notes-section">
          <SectionHeading index="06" eyebrow="NOTAS DE ENGENHARIA" title={<>PENSAR TAMBÉM<br /><span>É ENTREGÁVEL.</span></>} inverse />
          <div className="notes-layout">
            <Reveal className="notes-aside"><p>Notas curtas sobre decisões que aparecem em quase todo projeto: estado, componentes, performance e métricas. Clique para ler o texto completo.</p><span className="mono">ARQUIVO / 2025—2026</span></Reveal>
            <div className="notes-list">
              {notes.map((note, index) => (
                <Reveal key={note.slug} delay={index * 0.04}>
                  <button className="note-card" type="button" onClick={() => setSelectedNote(note)}>
                    <div className="note-card-top mono"><span>{note.number}</span><span>{note.date}</span><span>{note.readTime}</span></div>
                    <h3>{note.title}</h3><p>{note.excerpt}</p>
                    <span className="note-read">LER NOTA <ArrowUpRight size={24} /></span>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Contact initialMessage={contactMessage} messageVersion={contactVersion} onNotify={setToast} />
      </main>

      <footer className="site-footer">
        <div className="footer-top"><a className="footer-logo" href="#topo">RS<span>.</span></a><p>PRODUTOS CLAROS.<br />CÓDIGO HONESTO.<br />MOVIMENTO COM PROPÓSITO.</p><a href="#topo" className="back-to-top">VOLTAR AO TOPO <ArrowUpRight /></a></div>
        <div className="footer-bottom mono"><span>© 2026 RAFAEL SCARPATO</span><span>BRASIL · UTC−3</span><span>FEITO COM REACT, TYPESCRIPT & WEBGL</span></div>
      </footer>

      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} onDiscuss={discussProject} />
      <NoteDialog note={selectedNote} onClose={() => setSelectedNote(null)} />
      <AnimatePresence>
        {toast && (
          <motion.div className="toast" role="status" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}>
            <Check size={20} /><span>{toast}</span><button type="button" onClick={() => setToast("")} aria-label="Fechar aviso"><X size={18} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
