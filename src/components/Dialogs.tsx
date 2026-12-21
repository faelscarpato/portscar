import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { Project, notes } from "../data";
import { ProjectVisual } from "./ProjectVisual";

type Note = (typeof notes)[number];

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
};

function Dialog({ open, onClose, title, children, className = "" }: DialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const first = dialogRef.current?.querySelector<HTMLElement>("button, a, input, textarea, select, [tabindex='0']");
      first?.focus();
    }, 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeRef.current();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex='0']",
        ),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [open]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="dialog-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeRef.current();
          }}
        >
          <motion.div
            ref={dialogRef}
            className={`dialog-panel ${className}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 420, damping: 42 }}
          >
            <div className="dialog-toolbar">
              <span className="mono">RAFAEL SCARPATO / ARQUIVO</span>
              <button className="icon-button" type="button" onClick={() => closeRef.current()} aria-label="Fechar diálogo">
                <X size={24} strokeWidth={2.5} />
              </button>
            </div>
            <h2 id={titleId} className="sr-only">{title}</h2>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function ProjectDialog({
  project,
  onClose,
  onDiscuss,
}: {
  project: Project | null;
  onClose: () => void;
  onDiscuss: (project: Project) => void;
}) {
  const lastProject = useRef<Project | null>(project);
  if (project) lastProject.current = project;
  const item = project ?? lastProject.current;

  return (
    <Dialog open={Boolean(project)} onClose={onClose} title={item ? `Case ${item.title}` : "Case"} className="project-dialog">
      {item && (
        <article>
          <header className="case-dialog-header">
            <div className="case-dialog-meta mono">
              <span>CASE {item.number}</span><span>{item.category}</span><span>{item.year}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.tagline}</p>
          </header>
          <div className={`visual-frame tone-${item.accent}`}>
            <ProjectVisual visual={item.visual} />
          </div>
          <div className="case-dialog-body">
            <div className="case-facts">
              <div><span className="mono">PAPEL</span><strong>{item.role}</strong></div>
              <div><span className="mono">DURAÇÃO</span><strong>{item.duration}</strong></div>
            </div>
            <section className="case-copy-block">
              <span className="section-kicker">01 / O PROBLEMA</span>
              <p>{item.challenge}</p>
            </section>
            <section className="case-copy-block">
              <span className="section-kicker">02 / A RESPOSTA</span>
              <p>{item.solution}</p>
            </section>
            <section className="case-copy-block">
              <span className="section-kicker">03 / O QUE FOI ENTREGUE</span>
              <ul className="case-deliverables">
                {item.deliverables.map((deliverable) => <li key={deliverable}><ArrowDownRight size={20} />{deliverable}</li>)}
              </ul>
            </section>
            <div className="case-dialog-metrics">
              {item.metrics.map((metric) => (
                <div key={metric.label}><strong>{metric.value}</strong><span className="mono">{metric.label}</span></div>
              ))}
            </div>
            <div className="tag-list" aria-label="Tecnologias utilizadas">
              {item.stack.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
            <button className="hard-button hard-button-lime case-dialog-cta" type="button" onClick={() => onDiscuss(item)}>
              TENHO UM DESAFIO PARECIDO <ArrowUpRight size={22} />
            </button>
            <p className="dialog-footnote mono">Resultados descritos no recorte de cada estudo de caso.</p>
          </div>
        </article>
      )}
    </Dialog>
  );
}

export function NoteDialog({ note, onClose }: { note: Note | null; onClose: () => void }) {
  const lastNote = useRef<Note | null>(note);
  if (note) lastNote.current = note;
  const item = note ?? lastNote.current;

  return (
    <Dialog open={Boolean(note)} onClose={onClose} title={item?.title ?? "Nota técnica"} className="note-dialog">
      {item && (
        <article className="note-article">
          <header>
            <div className="case-dialog-meta mono"><span>{item.number}</span><span>{item.date}</span><span>{item.readTime} DE LEITURA</span></div>
            <h3>{item.title}</h3>
            <p className="note-intro">{item.intro}</p>
          </header>
          <div className="note-sections">
            {item.sections.map((section, index) => (
              <section key={section.heading}>
                <span className="note-section-number mono">0{index + 1}</span>
                <div><h4>{section.heading}</h4><p>{section.body}</p></div>
              </section>
            ))}
          </div>
          <footer className="note-footer mono">ESCRITO PARA SER APLICADO, NÃO APENAS SALVO.</footer>
        </article>
      )}
    </Dialog>
  );
}
