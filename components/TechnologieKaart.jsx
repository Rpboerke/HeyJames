import { useState } from "react";

const B = {
  primary:"#4AADA9", dark:"#2A7875", light:"#EBF7F6", mid:"#C8ECEA",
  white:"#FFFFFF", bg:"#F4F6F5", ink:"#1E3040", muted:"#6B8899", stone:"#DDE4E3",
  gold:"#D4923A", rose:"#C0392B", sage:"#2D9B6F", sky:"#2B6CB0",
  lav:"#6B4EA0", orange:"#D46A1A", navy:"#0E1E2C",
};
const sans = "'Nunito','DM Sans',system-ui,sans-serif";
const serif = "'Georgia','Times New Roman',serif";

const Logo = ({ size=110 }) => (
  <svg width={size} viewBox="0 0 260 80" fill="none">
    <ellipse cx="38" cy="34" rx="28" ry="26" stroke={B.primary} strokeWidth="4" fill="none"/>
    <path d="M22 57 Q18 68 28 65 Q32 58 36 58" fill={B.primary}/>
    <path d="M28 34 L35 29 L35 39 Z" fill={B.primary} opacity="0.9"/>
    <path d="M48 34 L41 29 L41 39 Z" fill={B.primary} opacity="0.9"/>
    <circle cx="38" cy="34" r="3" fill={B.primary}/>
    <text x="38" y="28" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="600"
      fill={B.primary} textAnchor="middle" opacity="0.85">hey</text>
    <text x="148" y="48" fontFamily="Nunito,sans-serif" fontSize="42" fontWeight="700"
      fill={B.ink} textAnchor="middle" letterSpacing="-0.5">James</text>
  </svg>
);

const Tag = ({ c=B.primary, children }) => (
  <span style={{ display:"inline-block", padding:"2px 10px", borderRadius:20,
    fontSize:10, fontWeight:700, letterSpacing:1.2, textTransform:"uppercase",
    background:c+"18", color:c, border:`1px solid ${c}30` }}>{children}</span>
);

const EUBadge = () => (
  <span style={{ display:"inline-flex", alignItems:"center", gap:4, padding:"2px 8px",
    borderRadius:20, fontSize:10, fontWeight:700, background:"#E8F4FC",
    color:B.sky, border:`1px solid ${B.sky}30` }}>🇪🇺 EU</span>
);

const TABS = [
  { icon:"🗺️", label:"Totaaloverzicht" },
  { icon:"🗄️", label:"Data & Opslag" },
  { icon:"🎭", label:"Privacy Laag" },
  { icon:"🤖", label:"AI Agents" },
  { icon:"📡", label:"Communicatie" },
  { icon:"🖥️", label:"Frontend" },
  { icon:"🔗", label:"B2B Koppelingen" },
];

// All services in one place
const SERVICES = {
  supabase: { name:"Supabase", type:"Database", region:"Frankfurt 🇩🇪", color:B.sage, logo:"🗄️",
    url:"supabase.com", tier:"Free → Pro €25/mnd", gdpr:true,
    desc:"PostgreSQL cloud database. Beheert alle tabellen: gebruikers, dossiers, schulden, documenten. Inclusief storage voor bestanden en realtime updates." },
  railway: { name:"Railway", type:"Backend Hosting", region:"EU West 🇪🇺", color:B.primary, logo:"⚙️",
    url:"railway.app", tier:"~€5–20/mnd", gdpr:true,
    desc:"Hosting voor de Node.js backend en Python privacy service. Automatische deployment via GitHub. Geen serverbeheer nodig." },
  vercel: { name:"Vercel", type:"Frontend Hosting", region:"EU Edge", color:B.sky, logo:"🖥️",
    url:"vercel.com", tier:"Free → Pro €20/mnd", gdpr:true,
    desc:"Hosting voor het Next.js gebruikersportaal. Automatisch schaalbaar, geen configuratie nodig." },
  azure_pii: { name:"Azure Text Analytics (PII)", type:"PII Detectie", region:"Amsterdam 🇳🇱", color:"#0078D4", logo:"🔍",
    url:"azure.microsoft.com", tier:"€1–5 per 1000 documenten", gdpr:true,
    desc:"Detecteert en verwijdert BSN, IBAN, telefoonnummers, namen en adressen uit tekst. Data blijft in Amsterdam. GDPR-compliant via EU Data Boundary." },
  azure_doc: { name:"Azure Document Intelligence", type:"OCR / Documentlezing", region:"Amsterdam 🇳🇱", color:"#0078D4", logo:"📄",
    url:"azure.microsoft.com", tier:"€1–3 per 1000 pagina's", gdpr:true,
    desc:"Leest tekst uit foto's en PDF's (brieven, bankafschriften). Ondersteunt handschrift en complexe lay-outs. Data blijft in EU." },
  anthropic: { name:"Anthropic Claude API", type:"AI Analyse", region:"VS — data niet opgeslagen", color:B.lav, logo:"🤖",
    url:"anthropic.com", tier:"~€0.01–0.05 per analyse", gdpr:false,
    desc:"De AI die geanonimiseerde tekst analyseert. Ontvangt NOOIT persoonsgegevens — alleen tokens en bedragen. Sessie wordt na elke call gewist." },
  whatsapp: { name:"WhatsApp Business API", type:"Berichtkanaal", region:"Meta (VS) — inhoud versleuteld", color:B.sage, logo:"💬",
    url:"developers.facebook.com", tier:"~€0.05–0.08 per gesprek", gdpr:false,
    desc:"Inkomende en uitgaande berichten via WhatsApp. End-to-end versleuteld. Meta ziet de inhoud niet. Persoonsgegevens worden niet via WhatsApp opgeslagen in de HeyJames-database." },
  twilio: { name:"Twilio", type:"SMS Verificatie", region:"EU optie beschikbaar", color:B.gold, logo:"📱",
    url:"twilio.com", tier:"~€0.07 per sms", gdpr:true,
    desc:"Stuurt sms-verificatiecodes voor inloggen. Alleen het telefoonnummer wordt verstuurd — nooit namen of andere persoonsgegevens." },
  sendgrid: { name:"SendGrid (Twilio)", type:"E-mail Verzending", region:"EU optie", color:B.orange, logo:"📧",
    url:"sendgrid.com", tier:"Free tot 100/dag, daarna €15/mnd", gdpr:true,
    desc:"Verstuurt e-mails naar schuldeisers namens gebruikers. Gebruikt na akkoord van de gebruiker. De e-mail bevat de echte naam na de-anonimisering." },
  circle: { name:"Circle.so", type:"Community Platform", region:"VS (extern)", color:B.rose, logo:"👥",
    url:"circle.so", tier:"~€50–100/mnd", gdpr:false,
    desc:"Community voor ervaringsuitwisseling. Volledig gescheiden van het dossier-systeem. Pseudoniemen verplicht. Geen dossierdata gaat naar Circle." },
  meta_wa: { name:"Meta for Developers", type:"WhatsApp Business Setup", region:"VS", color:B.muted, logo:"⚙️",
    url:"developers.facebook.com", tier:"Gratis registratie", gdpr:false,
    desc:"Beheerconsole voor het WhatsApp Business account. Eenmalige setup, daarna automatisch." },
};

export default function SolutionsMap() {
  const [tab, setTab] = useState(0);
  const [selected, setSelected] = useState(null);

  const ServiceCard = ({ sk, compact=false }) => {
    const s = SERVICES[sk];
    if (!s) return null;
    return (
      <div onClick={() => setSelected(selected===sk ? null : sk)}
        style={{ background:B.white, borderRadius:12, padding:compact?12:16,
          border:`1.5px solid ${selected===sk ? s.color : B.stone}`,
          cursor:"pointer", transition:"all 0.2s",
          boxShadow:selected===sk?`0 4px 20px ${s.color}20`:"none" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            <span style={{ fontSize:20 }}>{s.logo}</span>
            <div>
              <div style={{ fontWeight:700, fontSize:13, color:B.ink }}>{s.name}</div>
              <div style={{ fontSize:10, color:s.color, fontWeight:700, textTransform:"uppercase", letterSpacing:0.5 }}>{s.type}</div>
            </div>
          </div>
          {s.gdpr ? <EUBadge/> : <Tag c={B.gold}>Let op</Tag>}
        </div>
        <div style={{ fontSize:11, color:B.muted, marginBottom:6 }}>📍 {s.region}</div>
        <div style={{ fontSize:11, color:B.ink, fontWeight:600 }}>💰 {s.tier}</div>
        {selected===sk && (
          <div style={{ marginTop:12, padding:10, background:s.color+"08",
            borderRadius:8, fontSize:12, color:B.muted, lineHeight:1.6,
            border:`1px solid ${s.color}20` }}>{s.desc}</div>
        )}
      </div>
    );
  };

  const FuncRow = ({ func, icon, color, services, privacy, note }) => (
    <div style={{ display:"grid", gridTemplateColumns:"2fr 2fr 1fr", gap:12,
      padding:"14px 0", borderBottom:`1px solid ${B.stone}`, alignItems:"start" }}>
      <div>
        <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:4 }}>
          <span style={{ fontSize:18 }}>{icon}</span>
          <span style={{ fontWeight:700, fontSize:13, color:B.ink }}>{func}</span>
        </div>
        {note && <div style={{ fontSize:11, color:B.muted, marginLeft:26 }}>{note}</div>}
      </div>
      <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
        {services.map((s,i) => (
          <span key={i} style={{ background:color+"10", color:color,
            border:`1px solid ${color}30`, borderRadius:20,
            padding:"2px 10px", fontSize:11, fontWeight:600 }}>{s}</span>
        ))}
      </div>
      <div>
        <Tag c={privacy==="Veilig"?B.sage:privacy==="Let op"?B.gold:B.rose}>{privacy}</Tag>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", background:B.bg, fontFamily:sans, color:B.ink }}>

      {/* Header */}
      <div style={{ background:B.white, borderBottom:`3px solid ${B.primary}`,
        padding:"24px 40px 0", boxShadow:"0 2px 12px rgba(74,173,169,0.08)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:20, marginBottom:20 }}>
          <Logo size={120}/>
          <div style={{ marginLeft:8 }}>
            <div style={{ color:B.primary, fontSize:11, letterSpacing:2.5, textTransform:"uppercase", fontWeight:700 }}>
              Technologiekaart
            </div>
            <div style={{ color:B.muted, fontSize:11, marginTop:3 }}>
              Alle partijen, diensten en oplossingen per functionaliteit · April 2026
            </div>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:8, alignItems:"center" }}>
            <EUBadge/>
            <span style={{ fontSize:12, color:B.muted }}>= data blijft in EU</span>
          </div>
        </div>
        <div style={{ display:"flex", gap:2, overflowX:"auto" }}>
          {TABS.map((t,i) => (
            <button key={i} onClick={() => setTab(i)} style={{
              padding:"9px 14px", border:"none", cursor:"pointer", fontFamily:sans,
              borderRadius:"8px 8px 0 0", fontSize:12, fontWeight:tab===i?700:400,
              background:tab===i?B.bg:"transparent",
              color:tab===i?B.primary:B.muted, whiteSpace:"nowrap", transition:"all 0.15s",
              borderBottom:tab===i?`2px solid ${B.bg}`:"2px solid transparent",
            }}>{t.icon} {t.label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding:"32px 40px", maxWidth:1080, margin:"0 auto" }}>

        {/* ══ TOTAALOVERZICHT ══════════════════════════════════════════ */}
        {tab===0 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>Totaaloverzicht</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>
                Alle oplossingen in één overzicht
              </h2>
              <p style={{ color:B.muted, fontSize:13, lineHeight:1.65 }}>
                Klik op een kaart voor meer detail. Groen = data blijft in EU. Goud = aandachtspunt.
              </p>
            </div>

            {/* Architectuurdiagram */}
            <div style={{ background:B.navy, borderRadius:14, padding:28, marginBottom:24 }}>
              <div style={{ color:B.primary, fontSize:12, fontWeight:700,
                letterSpacing:2, textTransform:"uppercase", marginBottom:20 }}>
                Cloud Architectuur — HeyJames
              </div>

              {/* Laag 1: Gebruiker */}
              <div style={{ marginBottom:16 }}>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginBottom:8,
                  textTransform:"uppercase", letterSpacing:1 }}>Gebruiker</div>
                <div style={{ display:"flex", gap:10 }}>
                  {[
                    { l:"WhatsApp", s:"Meta Business API", c:B.sage },
                    { l:"Portaal (web)", s:"Vercel", c:B.sky },
                  ].map((b,i) => (
                    <div key={i} style={{ background:b.c+"25", border:`1px solid ${b.c}50`,
                      borderRadius:10, padding:"10px 18px", color:"white", fontSize:12, fontWeight:600 }}>
                      {b.l} <span style={{ fontSize:10, opacity:0.7, fontWeight:400 }}>via {b.s}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ textAlign:"center", color:"rgba(255,255,255,0.3)", fontSize:20, marginBottom:12 }}>↓</div>

              {/* Laag 2: Backend */}
              <div style={{ marginBottom:16 }}>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginBottom:8,
                  textTransform:"uppercase", letterSpacing:1 }}>Backend (Railway — EU West)</div>
                <div style={{ background:B.primary+"25", border:`1px solid ${B.primary}50`,
                  borderRadius:10, padding:"12px 20px", color:"white", fontSize:12,
                  display:"flex", gap:20, flexWrap:"wrap" }}>
                  {["Node.js API", "Orchestrator", "WhatsApp Webhook", "JWT Auth", "E-mail Service"].map((s,i) => (
                    <span key={i} style={{ opacity:0.85 }}>⚙️ {s}</span>
                  ))}
                </div>
              </div>

              <div style={{ textAlign:"center", color:"rgba(255,255,255,0.3)", fontSize:20, marginBottom:12 }}>↓</div>

              {/* Laag 3: Privacy */}
              <div style={{ marginBottom:16 }}>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginBottom:8,
                  textTransform:"uppercase", letterSpacing:1 }}>Privacy Laag (Azure — Amsterdam 🇳🇱)</div>
                <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                  {[
                    { l:"Azure Document Intelligence", s:"OCR — tekst uit PDF/foto" },
                    { l:"Azure Text Analytics PII", s:"BSN, IBAN, naam verwijderen" },
                  ].map((b,i) => (
                    <div key={i} style={{ background:"#0078D425", border:"1px solid #0078D450",
                      borderRadius:10, padding:"10px 18px", color:"white", fontSize:12, fontWeight:600 }}>
                      🔍 {b.l} <span style={{ fontSize:10, opacity:0.7, fontWeight:400, display:"block" }}>{b.s}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ textAlign:"center", color:"rgba(255,255,255,0.3)", fontSize:20, marginBottom:12 }}>↓</div>

              {/* Laag 4: AI */}
              <div style={{ marginBottom:16 }}>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginBottom:8,
                  textTransform:"uppercase", letterSpacing:1 }}>AI Agents (Anthropic Claude — anonieme data)</div>
                <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                  {["🎩 James (gesprek)","📄 Extractie","⚖️ Juridisch","💰 Financieel"].map((a,i) => (
                    <div key={i} style={{ background:B.lav+"25", border:`1px solid ${B.lav}50`,
                      borderRadius:10, padding:"10px 16px", color:"white", fontSize:12, fontWeight:600 }}>{a}</div>
                  ))}
                </div>
              </div>

              <div style={{ textAlign:"center", color:"rgba(255,255,255,0.3)", fontSize:20, marginBottom:12 }}>↓</div>

              {/* Laag 5: Database */}
              <div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginBottom:8,
                  textTransform:"uppercase", letterSpacing:1 }}>Database & Opslag (Supabase — Frankfurt 🇩🇪)</div>
                <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                  {["🗄️ PostgreSQL (gebruikers, dossiers, schulden)","📁 File Storage (documenten)","🔑 Token Mappings (versleuteld)"].map((d,i) => (
                    <div key={i} style={{ background:B.sage+"25", border:`1px solid ${B.sage}50`,
                      borderRadius:10, padding:"10px 16px", color:"white", fontSize:12, fontWeight:600 }}>{d}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Alle service kaarten */}
            <div style={{ marginBottom:20 }}>
              <div style={{ fontWeight:700, fontSize:14, color:B.ink, marginBottom:14 }}>
                Alle {Object.keys(SERVICES).length} diensten — klik voor details
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
                {Object.keys(SERVICES).map(sk => (
                  <ServiceCard key={sk} sk={sk}/>
                ))}
              </div>
            </div>

            {/* Privacy status */}
            <div style={{ background:B.white, borderRadius:12, padding:20, border:`1px solid ${B.stone}` }}>
              <div style={{ fontFamily:serif, fontSize:14, fontWeight:700, color:B.ink, marginBottom:14 }}>
                Privacystatus per dienst
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                {[
                  { s:"Supabase", status:"✅ Volledig EU — alle persoonsgegevens", c:B.sage },
                  { s:"Railway", status:"✅ EU hosting — geen persoonsgegevens in code", c:B.sage },
                  { s:"Azure PII + OCR", status:"✅ EU Data Boundary Amsterdam", c:B.sage },
                  { s:"Vercel", status:"✅ Edge hosting — geen persoonsgegevens", c:B.sage },
                  { s:"Twilio (SMS)", status:"🟡 Alleen telefoonnummer — geen andere data", c:B.gold },
                  { s:"SendGrid", status:"🟡 E-mailadressen schuldeisers — na akkoord", c:B.gold },
                  { s:"Anthropic Claude", status:"✅ Ontvangt NOOIT persoonsgegevens", c:B.sage },
                  { s:"WhatsApp (Meta)", status:"🟡 Berichten versleuteld — metadata bij Meta", c:B.gold },
                  { s:"Circle.so", status:"⚠️ Volledig gescheiden — geen dossierdata", c:B.orange },
                ].map((item,i) => (
                  <div key={i} style={{ display:"flex", gap:10, padding:"8px 12px",
                    background:item.c+"08", borderRadius:8, border:`1px solid ${item.c}20` }}>
                    <div style={{ flex:1 }}>
                      <span style={{ fontWeight:700, fontSize:12, color:B.ink }}>{item.s}: </span>
                      <span style={{ fontSize:12, color:B.muted }}>{item.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ DATA & OPSLAG ════════════════════════════════════════════ */}
        {tab===1 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>Data & Opslag</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>
                Supabase — alles op één plek in Frankfurt
              </h2>
              <p style={{ color:B.muted, fontSize:13, lineHeight:1.65 }}>
                Supabase vervangt een zelfgehoste server volledig. Database, bestandsopslag, authenticatie — alles in één EU-platform.
              </p>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
              <ServiceCard sk="supabase"/>
              <div style={{ background:B.white, borderRadius:12, padding:20, border:`1px solid ${B.stone}` }}>
                <div style={{ fontFamily:serif, fontSize:14, fontWeight:700, color:B.ink, marginBottom:14 }}>
                  Wat Supabase voor HeyJames doet
                </div>
                {[
                  { icon:"🗄️", t:"PostgreSQL database", b:"Alle tabellen: gebruikers, dossiers, schulden, documenten, token_mappings" },
                  { icon:"📁", t:"File Storage", b:"Opslag voor geüploade brieven en bankafschriften — versleuteld" },
                  { icon:"🔒", t:"Row Level Security (RLS)", b:"Gebruiker A kan NOOIT data van gebruiker B zien — automatisch afgedwongen door de database" },
                  { icon:"⚡", t:"Realtime updates", b:"Portaal wordt automatisch bijgewerkt als het dossier wijzigt" },
                  { icon:"📊", t:"Visueel dashboard", b:"Je kunt je tabellen bekijken via supabase.com — geen technische kennis vereist" },
                ].map((item,i) => (
                  <div key={i} style={{ display:"flex", gap:12, padding:"10px 0",
                    borderBottom:i<4?`1px solid ${B.stone}`:"none" }}>
                    <span style={{ fontSize:18, flexShrink:0 }}>{item.icon}</span>
                    <div>
                      <div style={{ fontWeight:700, fontSize:13, color:B.ink, marginBottom:2 }}>{item.t}</div>
                      <div style={{ fontSize:12, color:B.muted, lineHeight:1.55 }}>{item.b}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Database tabellen */}
            <div style={{ background:B.white, borderRadius:12, padding:20, border:`1px solid ${B.stone}`, marginBottom:16 }}>
              <div style={{ fontFamily:serif, fontSize:14, fontWeight:700, color:B.ink, marginBottom:14 }}>
                Database tabellen in Supabase
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:10 }}>
                {[
                  { naam:"gebruikers 🔒", color:B.rose, ai:false,
                    velden:["uuid (PK)","telefoon [versleuteld]","email [versleuteld]","naam [versleuteld]","aangemaakt_op"] },
                  { naam:"dossiers", color:B.primary, ai:true,
                    velden:["id (PK)","gebruiker_uuid (FK)","status","samenvatting_anoniem","aangemaakt_op"] },
                  { naam:"schulden", color:B.sky, ai:true,
                    velden:["id (PK)","dossier_id (FK)","schuldeiser_naam","bedrag","type","status","deadline"] },
                  { naam:"documenten", color:B.gold, ai:true,
                    velden:["id (PK)","dossier_id (FK)","bestand_url","geanonimiseerd","ai_extractie","upload_datum"] },
                  { naam:"token_mappings 🔒", color:B.lav, ai:false,
                    velden:["id (PK)","dossier_id (FK)","token","originele_waarde [versleuteld]","type","aangemaakt_op"] },
                ].map((tbl,i) => (
                  <div key={i} style={{ borderRadius:10, overflow:"hidden", border:`1.5px solid ${tbl.color}40` }}>
                    <div style={{ background:tbl.color, padding:"8px 10px" }}>
                      <span style={{ fontWeight:700, fontSize:10, color:"white", fontFamily:"monospace" }}>{tbl.naam}</span>
                    </div>
                    {tbl.velden.map((v,j) => (
                      <div key={j} style={{ padding:"4px 10px", fontSize:10, fontFamily:"monospace",
                        background:j%2===0?B.white:B.bg, color:B.ink, borderBottom:`1px solid ${B.stone}` }}>{v}</div>
                    ))}
                    <div style={{ padding:"4px 10px", fontSize:9, fontWeight:700,
                      background:tbl.ai?"#EDFBF5":"#FEF0EE",
                      color:tbl.ai?B.sage:B.rose }}>
                      {tbl.ai ? "✓ AI leest dit (anoniem)" : "✗ AI heeft geen toegang"}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Kosten */}
            <div style={{ background:B.light, borderRadius:12, padding:20, border:`1px solid ${B.mid}` }}>
              <div style={{ fontFamily:serif, fontSize:14, fontWeight:700, color:B.ink, marginBottom:12 }}>
                Kosten Supabase
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
                {[
                  { tier:"Free", prijs:"€0/mnd", voor:"Development en eerste tests", limieten:"500MB database, 1GB storage" },
                  { tier:"Pro", prijs:"€25/mnd", voor:"Lancering en groei", limieten:"8GB database, 100GB storage" },
                  { tier:"Team", prijs:"€599/mnd", voor:"Later bij grote schaal", limieten:"Onbeperkt, SLA garantie" },
                ].map((t,i) => (
                  <div key={i} style={{ background:B.white, borderRadius:10, padding:14,
                    border:`1px solid ${B.stone}`, textAlign:"center" }}>
                    <Tag c={i===1?B.primary:B.muted}>{t.tier}</Tag>
                    <div style={{ fontFamily:serif, fontSize:22, fontWeight:700,
                      color:B.primary, margin:"10px 0 4px" }}>{t.prijs}</div>
                    <div style={{ fontSize:12, color:B.ink, fontWeight:600, marginBottom:4 }}>{t.voor}</div>
                    <div style={{ fontSize:11, color:B.muted }}>{t.limieten}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ PRIVACY LAAG ════════════════════════════════════════════ */}
        {tab===2 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>Privacy Laag</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>
                Azure in Amsterdam — OCR en PII detectie
              </h2>
              <p style={{ color:B.muted, fontSize:13, lineHeight:1.65 }}>
                Twee Azure diensten, beide geconfigureerd op de Amsterdam-regio. Data blijft binnen de EU.
                Dit vervangt de lokale Tesseract en Presidio installaties volledig.
              </p>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:20 }}>
              <ServiceCard sk="azure_doc"/>
              <ServiceCard sk="azure_pii"/>
            </div>

            {/* Stap voor stap flow */}
            <div style={{ background:B.white, borderRadius:12, padding:20,
              border:`1px solid ${B.stone}`, marginBottom:16 }}>
              <div style={{ fontFamily:serif, fontSize:14, fontWeight:700, color:B.ink, marginBottom:14 }}>
                Hoe de twee Azure diensten samenwerken
              </div>

              <div style={{ display:"grid", gridTemplateColumns:"1fr 40px 1fr 40px 1fr", gap:0, alignItems:"start" }}>
                <div style={{ background:"#0078D408", borderRadius:10, padding:16, border:"1px solid #0078D425" }}>
                  <div style={{ fontWeight:700, fontSize:13, color:"#0078D4", marginBottom:8 }}>
                    📄 Azure Document Intelligence
                  </div>
                  <div style={{ fontSize:12, color:B.muted, lineHeight:1.6, marginBottom:10 }}>
                    Ontvangt: PDF of foto van een brief<br/>
                    Geeft terug: de volledige tekst in leesbare vorm
                  </div>
                  <div style={{ fontSize:11, background:"#0078D415", padding:"6px 10px",
                    borderRadius:6, color:"#0078D4", fontFamily:"monospace" }}>
                    "Geachte heer Jan de Vries,<br/>
                    BSN: 123456789, IBAN: NL91..."
                  </div>
                </div>

                <div style={{ display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:22, color:B.primary, paddingTop:30 }}>→</div>

                <div style={{ background:"#0078D408", borderRadius:10, padding:16, border:"1px solid #0078D425" }}>
                  <div style={{ fontWeight:700, fontSize:13, color:"#0078D4", marginBottom:8 }}>
                    🔍 Azure Text Analytics PII
                  </div>
                  <div style={{ fontSize:12, color:B.muted, lineHeight:1.6, marginBottom:10 }}>
                    Ontvangt: de ruwe tekst<br/>
                    Geeft terug: tekst met tokens ipv persoonsgegevens
                  </div>
                  <div style={{ fontSize:11, background:"#E8F4FC", padding:"6px 10px",
                    borderRadius:6, color:"#0078D4", fontFamily:"monospace" }}>
                    "Geachte PERSOON_a3f9,<br/>
                    BSN: [VERWIJDERD], IBAN: [VERWIJDERD]..."
                  </div>
                </div>

                <div style={{ display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:22, color:B.primary, paddingTop:30 }}>→</div>

                <div style={{ background:B.lav+"08", borderRadius:10, padding:16, border:`1px solid ${B.lav}25` }}>
                  <div style={{ fontWeight:700, fontSize:13, color:B.lav, marginBottom:8 }}>
                    🤖 Claude AI (Anthropic)
                  </div>
                  <div style={{ fontSize:12, color:B.muted, lineHeight:1.6, marginBottom:10 }}>
                    Ontvangt: schone, geanonimiseerde tekst<br/>
                    Analyseert: juridisch, financieel, schrijft verweer
                  </div>
                  <div style={{ fontSize:11, background:B.lav+"10", padding:"6px 10px",
                    borderRadius:6, color:B.lav, fontFamily:"monospace" }}>
                    Ziet NOOIT: naam, BSN, IBAN,<br/>
                    adres of telefoonnummer
                  </div>
                </div>
              </div>
            </div>

            {/* Azure setup */}
            <div style={{ background:B.white, borderRadius:12, padding:20, border:`1px solid ${B.stone}` }}>
              <div style={{ fontFamily:serif, fontSize:14, fontWeight:700, color:B.ink, marginBottom:14 }}>
                Azure instellen — stap voor stap (eenmalig)
              </div>
              {[
                { n:1, t:"Azure account aanmaken", b:"Ga naar azure.microsoft.com. Maak een gratis account. Je krijgt €200 gratis tegoed voor de eerste 30 dagen." },
                { n:2, t:"Regio instellen op West Europe (Amsterdam)", b:"Cruciaal: bij ELKE resource die je aanmaakt, kies je regio 'West Europe'. Dit garandeert dat je data in Amsterdam blijft." },
                { n:3, t:"Document Intelligence resource aanmaken", b:"Zoek in Azure naar 'Document Intelligence'. Maak een nieuwe resource aan in West Europe. Noteer de endpoint-URL en de API-sleutel." },
                { n:4, t:"Text Analytics resource aanmaken", b:"Zoek naar 'Language Service'. Maak aan in West Europe. Noteer endpoint en sleutel. Dit is de PII-detectiedienst." },
                { n:5, t:"Sleutels in Supabase opslaan", b:"Sla de Azure endpoint-URLs en API-sleutels op als environment variables in Railway — nooit hardcoded in de code." },
              ].map((s,i,arr) => (
                <div key={i} style={{ display:"flex", gap:14, padding:"12px 0",
                  borderBottom:i<arr.length-1?`1px solid ${B.stone}`:"none" }}>
                  <div style={{ background:"#0078D4", color:"white", width:26, height:26,
                    borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:11, fontWeight:800, flexShrink:0 }}>{s.n}</div>
                  <div>
                    <div style={{ fontWeight:700, fontSize:13, color:B.ink, marginBottom:3 }}>{s.t}</div>
                    <div style={{ fontSize:12, color:B.muted, lineHeight:1.55 }}>{s.b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ AI AGENTS ════════════════════════════════════════════════ */}
        {tab===3 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>AI Agents</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>
                Anthropic Claude — vier agents, één API
              </h2>
              <p style={{ color:B.muted, fontSize:13, lineHeight:1.65 }}>
                Alle vier de agents gebruiken dezelfde Anthropic API. Het verschil zit in de instructies en de context die ze meekrijgen — nooit persoonsgegevens.
              </p>
            </div>

            <ServiceCard sk="anthropic"/>

            <div style={{ marginTop:20, display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {[
                {
                  naam:"🎩 James — Psychologische Agent", color:B.primary,
                  input:"Anonieme dossier-samenvatting + WhatsApp bericht",
                  output:"Antwoord aan gebruiker via WhatsApp",
                  ziet_niet:"Naam, adres, BSN, telefoonnummer",
                  hosted:"Railway backend roept Anthropic API aan",
                  kosten:"~€0.01–0.03 per gesprek",
                  sessie:"Gewist na elk bericht",
                },
                {
                  naam:"📄 Extractie Agent", color:B.lav,
                  input:"Geanonimiseerde tekst van een brief (na Azure PII)",
                  output:"JSON met type brief, schuldeiser, bedrag, deadline",
                  ziet_niet:"Naam, BSN, IBAN, adres van de schuldenaar",
                  hosted:"Railway backend roept Anthropic API aan",
                  kosten:"~€0.005–0.02 per document",
                  sessie:"Gewist direct na extractie",
                },
                {
                  naam:"⚖️ Juridische Agent", color:B.sky,
                  input:"Geanonimiseerd dossier + volledige brief (bij verweren)",
                  output:"JSON met bezwaar-analyse en conceptbrief",
                  ziet_niet:"Naam, BSN, IBAN van schuldenaar",
                  hosted:"Railway backend roept Anthropic API aan",
                  kosten:"~€0.02–0.08 per analyse (langere context)",
                  sessie:"Gewist na analyse",
                },
                {
                  naam:"💰 Financiële Agent", color:B.sage,
                  input:"Anonieme schuldenlijst + inkomen en lasten",
                  output:"JSON met beslagvrije voet, prioritering, MSNP-voorstel",
                  ziet_niet:"Naam, BSN, IBAN van schuldenaar",
                  hosted:"Railway backend roept Anthropic API aan",
                  kosten:"~€0.01–0.04 per berekening",
                  sessie:"Gewist na berekening",
                },
              ].map((agent,i) => (
                <div key={i} style={{ background:B.white, borderRadius:12, padding:18,
                  border:`1px solid ${B.stone}`, borderTop:`3px solid ${agent.color}` }}>
                  <div style={{ fontFamily:serif, fontSize:14, fontWeight:700, color:B.ink, marginBottom:14 }}>{agent.naam}</div>
                  {[
                    { label:"Ontvangt", val:agent.input, color:B.sky },
                    { label:"Geeft terug", val:agent.output, color:B.sage },
                    { label:"Ziet NOOIT", val:agent.ziet_niet, color:B.rose },
                    { label:"Hoe gehost", val:agent.hosted, color:B.muted },
                    { label:"Kosten", val:agent.kosten, color:agent.color },
                    { label:"Geheugen", val:agent.sessie, color:B.gold },
                  ].map((row,j) => (
                    <div key={j} style={{ display:"flex", gap:8, marginBottom:8, fontSize:12 }}>
                      <span style={{ color:row.color, fontWeight:700, flexShrink:0, minWidth:90 }}>{row.label}:</span>
                      <span style={{ color:B.muted, lineHeight:1.5 }}>{row.val}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ COMMUNICATIE ════════════════════════════════════════════ */}
        {tab===4 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>Communicatie</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>
                WhatsApp, SMS en E-mail
              </h2>
              <p style={{ color:B.muted, fontSize:13, lineHeight:1.65 }}>
                Drie communicatiekanalen, elk voor een specifieke functie. Persoonsgegevens worden zo minimaal mogelijk gedeeld met externe diensten.
              </p>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16, marginBottom:20 }}>
              <ServiceCard sk="whatsapp"/>
              <ServiceCard sk="twilio"/>
              <ServiceCard sk="sendgrid"/>
            </div>

            {/* Functie per kanaal */}
            <div style={{ background:B.white, borderRadius:12, padding:20, border:`1px solid ${B.stone}` }}>
              <div style={{ fontFamily:serif, fontSize:14, fontWeight:700, color:B.ink, marginBottom:14 }}>
                Welk kanaal waarvoor — en welke data gaat mee
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                {[
                  {
                    kanaal:"💬 WhatsApp (Meta Business API)",
                    color:B.sage, voor:"Gesprekken met James",
                    data_mee:"Inhoud van het gesprek (geen persoonsgegevens uit dossier)",
                    data_niet:"BSN, IBAN, volledige schuldenlijst",
                    privacy:"End-to-end versleuteld. Meta ziet inhoud niet. Metadata (wie stuurt naar wie, wanneer) is bij Meta.",
                  },
                  {
                    kanaal:"📱 Twilio (SMS)",
                    color:B.gold, voor:"Inlogverificatie (sms-code)",
                    data_mee:"Telefoonnummer + 6-cijferige code",
                    data_niet:"Naam, dossierdata, schuldinformatie",
                    privacy:"Alleen telefoonnummer gaat naar Twilio. Niets anders. EU-routing beschikbaar.",
                  },
                  {
                    kanaal:"📧 SendGrid (E-mail aan schuldeiser)",
                    color:B.orange, voor:"Brieven versturen naar schuldeisers",
                    data_mee:"Naam gebruiker (na de-anonimisering) + brief inhoud",
                    data_niet:"BSN, IBAN van gebruiker (tenzij relevant voor de brief)",
                    privacy:"Alleen verstuurd na expliciete akkoord van gebruiker. Altijd gelogd in dossier.",
                  },
                  {
                    kanaal:"📧 SendGrid (E-mail naar schuldeiser — opvraag)",
                    color:B.orange, voor:"Schulden opvragen namens gebruiker",
                    data_mee:"Naam + geboortedatum + machtigingsverwijzing",
                    data_niet:"BSN, IBAN, schuldenlijst",
                    privacy:"Machtigingsformulier ondertekend door gebruiker vereist. Gelogd in dossier.",
                  },
                ].map((item,i) => (
                  <div key={i} style={{ padding:14, background:item.color+"08",
                    borderRadius:10, border:`1px solid ${item.color}25` }}>
                    <div style={{ fontWeight:700, fontSize:13, color:item.color, marginBottom:10 }}>{item.kanaal}</div>
                    <div style={{ fontSize:12, color:B.muted, marginBottom:6 }}>
                      <strong style={{ color:B.ink }}>Voor: </strong>{item.voor}
                    </div>
                    <div style={{ fontSize:12, color:B.sage, marginBottom:4 }}>✓ Data mee: {item.data_mee}</div>
                    <div style={{ fontSize:12, color:B.rose, marginBottom:8 }}>✗ Niet mee: {item.data_niet}</div>
                    <div style={{ fontSize:11, color:B.muted, background:B.bg, padding:"6px 10px",
                      borderRadius:6, lineHeight:1.5 }}>{item.privacy}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ FRONTEND ════════════════════════════════════════════════ */}
        {tab===5 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>Frontend & Hosting</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>
                Vercel + Railway — portaal en backend in de cloud
              </h2>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:20 }}>
              <ServiceCard sk="vercel"/>
              <ServiceCard sk="railway"/>
            </div>

            <div style={{ background:B.white, borderRadius:12, padding:20, border:`1px solid ${B.stone}` }}>
              <div style={{ fontFamily:serif, fontSize:14, fontWeight:700, color:B.ink, marginBottom:14 }}>
                Wat op welk platform draait
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                <div>
                  <Tag c={B.sky}>Vercel — gebruikersportaal</Tag>
                  <div style={{ marginTop:12 }}>
                    {[
                      "Login pagina (telefoon + sms-code)",
                      "Schuldenoverzicht dashboard",
                      "Budgetoverzicht",
                      "Dossier & documenten",
                      "Akkoord-pagina (preview + goedkeuren)",
                      "Document upload pagina",
                    ].map((item,i) => (
                      <div key={i} style={{ display:"flex", gap:8, fontSize:13, marginBottom:6 }}>
                        <span style={{ color:B.sky }}>▸</span>
                        <span style={{ color:B.muted }}>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop:12, padding:10, background:B.light, borderRadius:8,
                    fontSize:12, color:B.muted }}>
                    Vercel host de Next.js code. Geen persoonsgegevens worden opgeslagen op Vercel — alleen de UI-code. Data komt uit Supabase.
                  </div>
                </div>
                <div>
                  <Tag c={B.primary}>Railway — backend & Python service</Tag>
                  <div style={{ marginTop:12 }}>
                    {[
                      "Node.js API (alle endpoints)",
                      "WhatsApp webhook handler",
                      "Orchestrator (stuurt agents aan)",
                      "JWT authenticatie service",
                      "Azure PII + OCR connector",
                      "E-mail service (SendGrid)",
                      "Agent aanroep service (Anthropic)",
                    ].map((item,i) => (
                      <div key={i} style={{ display:"flex", gap:8, fontSize:13, marginBottom:6 }}>
                        <span style={{ color:B.primary }}>▸</span>
                        <span style={{ color:B.muted }}>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop:12, padding:10, background:B.light, borderRadius:8,
                    fontSize:12, color:B.muted }}>
                    Railway draait de backend code in een EU-regio. Geen data wordt permanent op Railway opgeslagen — alles gaat naar Supabase.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══ B2B KOPPELINGEN ═════════════════════════════════════════ */}
        {tab===6 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>B2B Koppelingen</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>
                Schuldeisers, gemeenten en community
              </h2>
              <p style={{ color:B.muted, fontSize:13, lineHeight:1.65 }}>
                De partijen die HeyJames verbinden met de buitenwereld. Hier zit het verdienmodel.
              </p>
            </div>

            {/* Functionaliteiten matrix */}
            <div style={{ background:B.white, borderRadius:12, padding:20,
              border:`1px solid ${B.stone}`, marginBottom:20 }}>
              <div style={{ fontFamily:serif, fontSize:14, fontWeight:700, color:B.ink, marginBottom:14 }}>
                Alle functionaliteiten — welke dienst doet wat
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr",
                gap:8, marginBottom:10, paddingBottom:8, borderBottom:`2px solid ${B.stone}` }}>
                <div style={{ fontSize:11, fontWeight:700, color:B.primary }}>Functionaliteit</div>
                <div style={{ fontSize:11, fontWeight:700, color:B.primary }}>Cloud Dienst(en)</div>
                <div style={{ fontSize:11, fontWeight:700, color:B.primary }}>Privacy Status</div>
              </div>
              {[
                { f:"Gebruikersinloggen (sms)", icon:"🔐", services:["Supabase","Twilio"], privacy:"Veilig" },
                { f:"Document uploaden via portaal", icon:"📤", services:["Supabase Storage","Railway"], privacy:"Veilig" },
                { f:"Foto uploaden via WhatsApp", icon:"📸", services:["WhatsApp API","Railway","Supabase"], privacy:"Let op" },
                { f:"Tekst uit PDF/foto halen (OCR)", icon:"📄", services:["Azure Doc Intelligence (Amsterdam)"], privacy:"Veilig" },
                { f:"Persoonsgegevens verwijderen (PII)", icon:"🔍", services:["Azure Text Analytics (Amsterdam)"], privacy:"Veilig" },
                { f:"Schuld analyseren (juridisch)", icon:"⚖️", services:["Anthropic Claude API","Railway"], privacy:"Veilig" },
                { f:"Financieel plan maken", icon:"💰", services:["Anthropic Claude API","Railway"], privacy:"Veilig" },
                { f:"Gesprek voeren via WhatsApp", icon:"🎩", services:["Anthropic Claude API","WhatsApp API"], privacy:"Let op" },
                { f:"Schuldenoverzicht tonen", icon:"📊", services:["Supabase","Vercel"], privacy:"Veilig" },
                { f:"Budgetoverzicht (bankafschrift)", icon:"💛", services:["Azure Doc Intelligence","Azure PII","Supabase"], privacy:"Veilig" },
                { f:"Brief goedkeuren (akkoord)", icon:"✅", services:["Supabase","Railway"], privacy:"Veilig" },
                { f:"E-mail naar schuldeiser", icon:"📧", services:["SendGrid","Railway"], privacy:"Let op" },
                { f:"Schuld opvragen bij schuldeiser", icon:"🔎", services:["SendGrid","Railway","Supabase"], privacy:"Let op" },
                { f:"B2B API voor schuldeisers", icon:"🔗", services:["Railway API","Supabase"], privacy:"Veilig" },
                { f:"Community (peer support)", icon:"👥", services:["Circle.so (extern)"], privacy:"Gescheiden" },
              ].map((row,i) => (
                <div key={i} style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr",
                  gap:8, padding:"10px 0", borderBottom:`1px solid ${B.stone}`,
                  background:i%2===0?"transparent":B.bg+"80" }}>
                  <div style={{ fontSize:13, color:B.ink, display:"flex", gap:8, alignItems:"center" }}>
                    <span>{row.icon}</span><span style={{ fontWeight:500 }}>{row.f}</span>
                  </div>
                  <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
                    {row.services.map((s,j) => (
                      <span key={j} style={{ fontSize:10, background:B.light, color:B.primary,
                        border:`1px solid ${B.mid}`, borderRadius:20,
                        padding:"1px 8px", fontWeight:600 }}>{s}</span>
                    ))}
                  </div>
                  <div>
                    <Tag c={row.privacy==="Veilig"?B.sage:row.privacy==="Let op"?B.gold:B.orange}>
                      {row.privacy}
                    </Tag>
                  </div>
                </div>
              ))}
            </div>

            <ServiceCard sk="circle"/>

            {/* Totale kostenraming */}
            <div style={{ marginTop:16, background:B.navy, borderRadius:12, padding:20, color:"white" }}>
              <div style={{ fontFamily:serif, fontSize:16, fontWeight:700, color:B.primary, marginBottom:14 }}>
                Maandelijkse cloudkosten — schatting bij lancering
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10 }}>
                {[
                  { dienst:"Supabase Pro", prijs:"€25", c:B.sage },
                  { dienst:"Railway", prijs:"€10–20", c:B.primary },
                  { dienst:"Vercel (Pro)", prijs:"€20", c:B.sky },
                  { dienst:"Azure (PII + OCR)", prijs:"€20–50", c:"#0078D4" },
                  { dienst:"Anthropic API", prijs:"€30–100", c:B.lav },
                  { dienst:"Twilio (SMS)", prijs:"€10–20", c:B.gold },
                  { dienst:"SendGrid", prijs:"€0–15", c:B.orange },
                  { dienst:"Circle.so", prijs:"€50–100", c:B.rose },
                ].map((k,i) => (
                  <div key={i} style={{ background:"rgba(255,255,255,0.08)", borderRadius:8,
                    padding:12, textAlign:"center" }}>
                    <div style={{ fontFamily:serif, fontSize:18, fontWeight:700, color:k.c }}>{k.prijs}</div>
                    <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)", marginTop:4 }}>{k.dienst}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop:14, padding:14, background:"rgba(255,255,255,0.06)",
                borderRadius:8, fontSize:13, color:"rgba(255,255,255,0.85)", lineHeight:1.7 }}>
                <strong style={{ color:B.primary }}>Totaal: ~€165–350 per maand</strong> bij lancering.
                Dit is volledig schaalbaar — kosten groeien alleen mee met gebruik.
                Geen grote investeringen vooraf.
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footer */}
      <div style={{ borderTop:`1px solid ${B.stone}`, padding:"16px 40px",
        display:"flex", justifyContent:"space-between", alignItems:"center", background:B.white }}>
        <Logo size={90}/>
        <div style={{ fontSize:11, color:B.muted }}>
          Technologiekaart v1.0 · Cloud-first architectuur · April 2026
        </div>
      </div>
    </div>
  );
}
