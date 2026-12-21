import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Radio, TriangleAlert } from "lucide-react";
import { useRef, useState } from "react";
import { projects } from "../data";
import { ProjectVisual } from "./ProjectVisual";

const chapters = [
  { label: "SINAIS DISPERSOS", progress: 0.02 },
  { label: "UM SISTEMA COMUM", progress: 0.47 },
  { label: "AÇÃO COM CONTEXTO", progress: 0.86 },
];

export function CaseStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const systemClip = useTransform(scrollYProgress, [0.15, 0.48], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const outcomeClip = useTransform(scrollYProgress, [0.58, 0.84], ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]);
  const chaosX = useTransform(scrollYProgress, [0, 0.5], [0, -240]);
  const systemScale = useTransform(scrollYProgress, [0.18, 0.52], [0.78, 1]);
  const outcomeScale = useTransform(scrollYProgress, [0.58, 0.88], [0.88, 1]);
  const nexo = projects[0];

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = value < 0.34 ? 0 : value < 0.72 ? 1 : 2;
    setChapter((current) => (current === next ? current : next));
  });

  const goToChapter = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = window.scrollY + section.getBoundingClientRect().top;
    const range = section.offsetHeight - window.innerHeight;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: top + range * chapters[index].progress, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section id="case" className="case-story" ref={sectionRef} aria-label="Estudo de caso Nexo em três atos">
      <div className="case-sticky">
        <div className="story-chrome">
          <span className="section-kicker">02 / CASE EM MOVIMENTO</span>
          <div className="story-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
          <span className="mono">NEXO — LOGÍSTICA B2B</span>
        </div>

        <div className="story-stage">
          <motion.div className="story-scene story-chaos" style={{ x: chaosX }}>
            <div className="story-title-block">
              <span className="story-act mono">ATO 01 / ANTES</span>
              <h2>SINAIS.<br /><span>SEM CONTEXTO.</span></h2>
              <p>Cinco fontes. Doze abas. Nenhuma prioridade compartilhada.</p>
            </div>
            <div className="chaos-feed" aria-hidden="true">
              {[
                ["09:42:18", "CARRIER_04", "STATUS UNKNOWN", "warn"],
                ["09:42:21", "SHEET_FINAL_7", "SLA UPDATE", ""],
                ["09:42:25", "ORDER_8841", "ADDRESS RETRY", "warn"],
                ["09:42:31", "EMAIL / RE:", "CLIENT WAITING", ""],
                ["09:42:34", "ORDER_8836", "GPS TIMEOUT", "warn"],
              ].map(([time, source, message, status], index) => (
                <div key={source} className={status} style={{ transform: `translateX(${index % 2 ? 38 : 0}px)` }}>
                  <span>{time}</span><strong>{source}</strong><span>{message}</span><Radio size={15} />
                </div>
              ))}
            </div>
            <TriangleAlert className="chaos-alert" size={100} strokeWidth={1} aria-hidden="true" />
          </motion.div>

          <motion.div className="story-scene story-system" style={{ clipPath: systemClip }}>
            <motion.div className="story-system-inner" style={{ scale: systemScale }}>
              <div className="story-title-block">
                <span className="story-act mono">ATO 02 / SISTEMA</span>
                <h2>UM EVENTO.<br /><span>UMA VERDADE.</span></h2>
                <p>Normalizar, deduplicar e ordenar antes de pedir atenção.</p>
              </div>
              <div className="system-map" aria-hidden="true">
                <div className="system-sources">
                  <span>API</span><span>GPS</span><span>ERP</span>
                </div>
                <div className="system-lines"><i /><i /><i /></div>
                <div className="system-core"><strong>NEXO</strong><small>EVENT BUS</small></div>
                <ArrowRight className="system-arrow" size={48} />
                <div className="system-queue">
                  <span><Check size={16} />IDEMPOTENTE</span>
                  <span><Check size={16} />AUDITÁVEL</span>
                  <span><Check size={16} />PRIORIZADO</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="story-scene story-outcome" style={{ clipPath: outcomeClip }}>
            <motion.div className="story-outcome-inner" style={{ scale: outcomeScale }}>
              <div className="story-title-block">
                <span className="story-act mono">ATO 03 / DEPOIS</span>
                <h2>EXCEÇÃO<br /><span>VIRA AÇÃO.</span></h2>
                <p>O operador vê o que importa, entende por quê e age sem trocar de tela.</p>
              </div>
              <div className="story-product visual-frame tone-lime"><ProjectVisual visual="nexo" /></div>
              <div className="story-metrics">
                {nexo.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span className="mono">{metric.label}</span></div>)}
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="story-navigation">
          <div className="story-current" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.span key={chapter} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={{ duration: 0.15 }}>
                0{chapter + 1} — {chapters[chapter].label}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="story-chapter-buttons" aria-label="Ir para um ato do case">
            {chapters.map((item, index) => (
              <button key={item.label} className={chapter === index ? "active" : ""} onClick={() => goToChapter(index)} type="button" aria-label={`Ir para ${item.label}`}>0{index + 1}</button>
            ))}
          </div>
          <span className="story-scroll-hint mono"><ArrowDown size={16} /> SCROLL PARA TRANSFORMAR</span>
        </div>
      </div>
    </section>
  );
}
