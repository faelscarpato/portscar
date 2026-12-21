import type { Project } from "../data";

type Props = { visual: Project["visual"]; className?: string };

const textStyle = { fontFamily: "IBM Plex Mono, monospace", fontSize: 11, fontWeight: 600 };

export function ProjectVisual({ visual, className = "" }: Props) {
  return (
    <svg
      className={`project-visual ${className}`}
      viewBox="0 0 640 380"
      role="img"
      aria-label={`Visualização conceitual do projeto ${visual}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="640" height="380" fill="var(--visual-bg)" />
      <path d="M0 48H640M0 332H640M48 0V380M592 0V380" stroke="var(--visual-line)" strokeWidth="1" />

      {visual === "nexo" && (
        <g>
          <path d="M56 262L150 178L246 224L350 102L454 166L576 72" fill="none" stroke="var(--visual-accent)" strokeWidth="7" />
          <path d="M54 94L176 130L280 74L408 262L578 278" fill="none" stroke="var(--visual-line)" strokeWidth="3" strokeDasharray="10 8" />
          {[[150,178],[246,224],[350,102],[454,166],[576,72],[176,130],[408,262]].map(([x,y], index) => (
            <g key={index}><rect x={x-8} y={y-8} width="16" height="16" fill="var(--visual-accent)" stroke="var(--visual-fg)" strokeWidth="3" /></g>
          ))}
          <rect x="366" y="198" width="224" height="108" fill="var(--visual-bg)" stroke="var(--visual-fg)" strokeWidth="4" />
          <text x="386" y="225" fill="var(--visual-fg)" style={textStyle}>EXCEÇÃO #0842</text>
          <text x="386" y="256" fill="var(--visual-accent)" style={{ ...textStyle, fontSize: 25 }}>02:18:44</text>
          <text x="386" y="283" fill="var(--visual-fg)" style={textStyle}>SLA / AÇÃO NECESSÁRIA</text>
          <rect x="62" y="66" width="148" height="38" fill="var(--visual-accent)" stroke="var(--visual-fg)" strokeWidth="3" />
          <text x="78" y="91" fill="var(--visual-button-text)" style={textStyle}>ROTAS ATIVAS 24</text>
        </g>
      )}

      {visual === "vetor" && (
        <g>
          <text x="64" y="92" fill="var(--visual-fg)" style={textStyle}>CAIXA PROJETADO / 90 DIAS</text>
          <text x="62" y="140" fill="var(--visual-accent)" style={{ ...textStyle, fontSize: 38 }}>R$ 284.620</text>
          {[0,1,2,3,4,5,6].map((item) => <path key={item} d={`M64 ${178 + item * 20}H576`} stroke="var(--visual-line)" />)}
          <path d="M70 284L146 252L218 266L294 202L366 220L442 166L564 184" fill="none" stroke="var(--visual-accent)" strokeWidth="6" />
          <path d="M70 302L146 290L218 276L294 270L366 246L442 258L564 212" fill="none" stroke="var(--visual-fg)" strokeWidth="3" strokeDasharray="7 7" />
          {[70,146,218,294,366,442,564].map((x, index) => <rect key={x} x={x-5} y={[284,252,266,202,220,166,184][index]-5} width="10" height="10" fill="var(--visual-accent)" />)}
          <rect x="408" y="64" width="168" height="48" fill="none" stroke="var(--visual-fg)" strokeWidth="3" />
          <text x="426" y="94" fill="var(--visual-fg)" style={textStyle}>CENÁRIO BASE ↗</text>
        </g>
      )}

      {visual === "cora" && (
        <g>
          <rect x="60" y="70" width="184" height="240" fill="none" stroke="var(--visual-fg)" strokeWidth="4" />
          <text x="80" y="103" fill="var(--visual-fg)" style={textStyle}>SUA JORNADA</text>
          {["AGENDAMENTO", "PREPARO", "CONSULTA"].map((label, index) => (
            <g key={label}>
              <rect x="80" y={128 + index * 55} width="22" height="22" fill={index < 2 ? "var(--visual-accent)" : "none"} stroke="var(--visual-fg)" strokeWidth="2" />
              <text x="118" y={145 + index * 55} fill="var(--visual-fg)" style={textStyle}>{label}</text>
            </g>
          ))}
          <rect x="276" y="70" width="304" height="112" fill="var(--visual-accent)" stroke="var(--visual-fg)" strokeWidth="4" />
          <text x="296" y="103" fill="var(--visual-button-text)" style={textStyle}>PRÓXIMA ETAPA / 14:30</text>
          <text x="296" y="142" fill="var(--visual-button-text)" style={{ ...textStyle, fontSize: 23 }}>CHECK-IN CONFIRMADO</text>
          <rect x="276" y="206" width="304" height="104" fill="none" stroke="var(--visual-fg)" strokeWidth="4" />
          <text x="296" y="238" fill="var(--visual-fg)" style={textStyle}>ORIENTAÇÕES DE PREPARO</text>
          <path d="M296 260H544M296 278H500" stroke="var(--visual-fg)" strokeWidth="4" />
        </g>
      )}

      {visual === "atomo" && (
        <g>
          <text x="62" y="84" fill="var(--visual-fg)" style={textStyle}>COMPONENTES / BOTÃO / V2.4</text>
          {["DEFAULT", "HOVER", "DISABLED"].map((label, index) => (
            <g key={label}>
              <rect x={62 + index * 174} y="112" width="154" height="58" fill={index === 1 ? "var(--visual-accent)" : "var(--visual-bg)"} stroke="var(--visual-fg)" strokeWidth="3" />
              <text x={82 + index * 174} y="148" fill={index === 1 ? "var(--visual-button-text)" : "var(--visual-fg)"} style={textStyle}>{label}</text>
            </g>
          ))}
          <rect x="62" y="204" width="238" height="106" fill="none" stroke="var(--visual-fg)" strokeWidth="4" />
          <text x="82" y="234" fill="var(--visual-fg)" style={textStyle}>TOKENS SEMÂNTICOS</text>
          {["surface", "action", "border"].map((label,index) => <g key={label}><rect x="82" y={248+index*18} width="12" height="12" fill={index === 1 ? "var(--visual-accent)" : "var(--visual-fg)"} /><text x="106" y={259+index*18} fill="var(--visual-fg)" style={{...textStyle,fontSize:9}}>{label}</text></g>)}
          <rect x="330" y="204" width="248" height="106" fill="var(--visual-accent)" stroke="var(--visual-fg)" strokeWidth="4" />
          <text x="350" y="240" fill="var(--visual-button-text)" style={textStyle}>TESTES / 128 PASSARAM</text>
          <path d="M350 270L364 284L392 252M410 270H552" fill="none" stroke="var(--visual-button-text)" strokeWidth="5" />
        </g>
      )}

      {visual === "rastro" && (
        <g>
          <text x="62" y="84" fill="var(--visual-accent)" style={{ ...textStyle, fontSize: 18 }}>TRACE / 7F3A92</text>
          <text x="454" y="84" fill="var(--visual-fg)" style={textStyle}>284 MS</text>
          {[
            ["API GATEWAY", 62, 492, 0],
            ["AUTH SERVICE", 94, 168, 1],
            ["ORDER SERVICE", 126, 350, 2],
            ["POSTGRES", 158, 210, 3],
            ["QUEUE WORKER", 190, 272, 4],
          ].map(([label,y,width,index]) => (
            <g key={String(label)}>
              <text x="62" y={Number(y)+34} fill="var(--visual-fg)" style={{...textStyle,fontSize:10}}>{label}</text>
              <rect x="210" y={Number(y)+18} width={Number(width)} height="18" fill={Number(index) === 3 ? "var(--visual-accent)" : "none"} stroke="var(--visual-fg)" strokeWidth="2" />
            </g>
          ))}
          <path d="M210 106V326M326 106V326M442 106V326M558 106V326" stroke="var(--visual-line)" strokeDasharray="4 5" />
        </g>
      )}

      {visual === "muta" && (
        <g>
          <rect x="62" y="64" width="194" height="194" fill="var(--visual-accent)" stroke="var(--visual-fg)" strokeWidth="4" />
          <circle cx="159" cy="161" r="64" fill="var(--visual-bg)" stroke="var(--visual-fg)" strokeWidth="4" />
          <circle cx="159" cy="161" r="18" fill="var(--visual-accent)" />
          <path d="M159 97V225M95 161H223M114 116L204 206M204 116L114 206" stroke="var(--visual-fg)" strokeWidth="2" />
          <text x="286" y="96" fill="var(--visual-fg)" style={textStyle}>SELO INDEPENDENTE / 2023</text>
          <text x="284" y="142" fill="var(--visual-accent)" style={{ ...textStyle, fontSize: 30 }}>FREQUÊNCIA 04</text>
          <text x="286" y="174" fill="var(--visual-fg)" style={textStyle}>LP + ENSAIO DIGITAL</text>
          <rect x="286" y="202" width="164" height="52" fill="var(--visual-accent)" stroke="var(--visual-fg)" strokeWidth="3" />
          <path d="M308 216L308 240L328 228Z" fill="var(--visual-button-text)" />
          <text x="344" y="234" fill="var(--visual-button-text)" style={textStyle}>OUVIR AGORA</text>
          <path d="M62 296H578" stroke="var(--visual-fg)" strokeWidth="4" />
          <path d="M62 296H302" stroke="var(--visual-accent)" strokeWidth="8" />
          <rect x="294" y="286" width="18" height="20" fill="var(--visual-fg)" />
        </g>
      )}
    </svg>
  );
}
