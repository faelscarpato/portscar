import { ArrowUpRight, Check, Clipboard, Mail } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";

const projectTypes = ["Plataforma web", "Produto digital", "Design system", "Front-end / motion", "Ainda não sei"];

async function copyText(text: string) {
  try {
    if (!navigator.clipboard) throw new Error("Clipboard API indisponível");
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    } finally {
      textarea.remove();
    }
    return copied;
  }
}

export function Contact({ initialMessage, messageVersion, onNotify }: { initialMessage: string; messageVersion: number; onNotify: (message: string) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [type, setType] = useState(projectTypes[0]);
  const [budget, setBudget] = useState("R$ 30–60 mil");
  const [message, setMessage] = useState(initialMessage);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialMessage) setMessage(initialMessage);
  }, [initialMessage, messageVersion]);

  const brief = useMemo(() => {
    return [
      "NOVO PROJETO — BRIEF INICIAL",
      "",
      `Nome: ${name || "Não informado"}`,
      `E-mail: ${email || "Não informado"}`,
      `Empresa: ${company || "Não informada"}`,
      `Tipo: ${type}`,
      `Investimento estimado: ${budget}`,
      "",
      "Contexto:",
      message || "Não informado",
    ].join("\n");
  }, [name, email, company, type, budget, message]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const subject = encodeURIComponent(`Projeto ${type} — ${name}`);
    const body = encodeURIComponent(brief);
    onNotify("Rascunho preparado. Se nada abrir, use “Copiar brief”.");
    window.location.href = `mailto:rafaelscarpato.dev@gmail.com?subject=${subject}&body=${body}`;
  };

  const copyBrief = async () => {
    const success = await copyText(brief);
    if (!success) {
      onNotify("Cópia bloqueada pelo navegador. Use o botão de rascunho de e-mail.");
      return;
    }
    setCopied(true);
    onNotify("Brief copiado para a área de transferência.");
    window.setTimeout(() => setCopied(false), 2200);
  };

  const copyEmail = async () => {
    const success = await copyText("rafaelscarpato.dev@gmail.com");
    onNotify(success ? "E-mail copiado." : "Cópia bloqueada. E-mail: rafaelscarpato.dev@gmail.com");
  };

  return (
    <section id="contato" className="contact-section">
      <div className="contact-heading">
        <span className="section-kicker dark">07 / PRÓXIMO CAPÍTULO</span>
        <h2>TEM UM<br />PROBLEMA<br /><span>INTERESSANTE?</span></h2>
        <p>Me conte o contexto. O formulário monta um brief e abre uma mensagem no seu próprio aplicativo de e-mail — nada é enviado para um servidor oculto.</p>
        <button className="contact-email" type="button" onClick={copyEmail}>
          <Mail size={23} /> rafaelscarpato.dev@gmail.com <Clipboard size={18} />
        </button>
      </div>

      <form className="brief-form" onSubmit={submit}>
        <div className="form-topline"><span className="mono">BRIEF / 01</span><span className="mono">LEVA ± 2 MIN</span></div>
        <div className="form-grid">
          <label><span>SEU NOME *</span><input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Como posso te chamar?" autoComplete="name" /></label>
          <label><span>SEU E-MAIL *</span><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@empresa.com" autoComplete="email" /></label>
          <label><span>EMPRESA / PROJETO</span><input value={company} onChange={(event) => setCompany(event.target.value)} placeholder="Nome ou contexto" autoComplete="organization" /></label>
          <label><span>TIPO DE DESAFIO</span><select value={type} onChange={(event) => setType(event.target.value)}>{projectTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
        <fieldset className="budget-fieldset">
          <legend>INVESTIMENTO ESTIMADO</legend>
          <div className="budget-options">
            {["Até R$ 30 mil", "R$ 30–60 mil", "R$ 60–120 mil", "Vamos estimar"].map((item) => (
              <label key={item} className={budget === item ? "selected" : ""}>
                <input type="radio" name="budget" value={item} checked={budget === item} onChange={() => setBudget(item)} />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="message-field"><span>O QUE PRECISA MUDAR? *</span><textarea required minLength={20} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Hoje acontece X. Eu gostaria que..." rows={5} /></label>
        <div className="form-actions">
          <button className="hard-button hard-button-black" type="submit">ABRIR RASCUNHO DE E-MAIL <ArrowUpRight size={22} /></button>
          <button className="copy-brief" type="button" onClick={copyBrief}>{copied ? <Check size={19} /> : <Clipboard size={19} />}{copied ? "BRIEF COPIADO" : "COPIAR BRIEF"}</button>
        </div>
        <p className="form-privacy mono">SEM TRACKING · SEM CADASTRO · VOCÊ REVISA ANTES DE ENVIAR</p>
      </form>
    </section>
  );
}
