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

const Card = ({ accent=B.primary, title, children, style:s }) => (
  <div style={{ background:B.white, borderRadius:14, padding:22,
    border:`1px solid ${B.stone}`, borderTop:`3px solid ${accent}`, ...s }}>
    {title && <div style={{ fontFamily:serif, fontSize:15, fontWeight:700, color:B.ink, marginBottom:14 }}>{title}</div>}
    {children}
  </div>
);

const Step = ({ n, color=B.primary, title, sub, last }) => (
  <div style={{ display:"flex", gap:12, marginBottom:last?0:14 }}>
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", flexShrink:0, width:28 }}>
      <div style={{ background:color, color:"white", width:26, height:26, borderRadius:"50%",
        display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800 }}>{n}</div>
      {!last && <div style={{ width:2, flex:1, background:color+"25", minHeight:14, marginTop:3 }}/>}
    </div>
    <div style={{ paddingTop:2 }}>
      <div style={{ fontWeight:700, fontSize:13, color:B.ink, marginBottom:2 }}>{title}</div>
      {sub && <div style={{ fontSize:12, color:B.muted, lineHeight:1.55 }}>{sub}</div>}
    </div>
  </div>
);

const CloudBadge = ({ service, region }) => (
  <div style={{ display:"inline-flex", alignItems:"center", gap:6, padding:"4px 12px",
    borderRadius:20, background:B.light, border:`1px solid ${B.mid}`,
    fontSize:11, color:B.dark, fontWeight:600, margin:"2px" }}>
    ☁️ {service} <span style={{ color:B.muted, fontWeight:400 }}>({region})</span>
  </div>
);

const TABS = [
  { icon:"🎯", label:"Visie & Functies" },
  { icon:"☁️", label:"Cloud Architectuur" },
  { icon:"🎭", label:"Privacy" },
  { icon:"🤖", label:"Agents" },
  { icon:"📊", label:"SWOT" },
  { icon:"⚠️", label:"BUCA" },
  { icon:"⚖️", label:"Juridisch" },
  { icon:"📅", label:"Plan van aanpak" },
];

export default function ProjectPlanV5() {
  const [tab, setTab] = useState(0);
  const [swotOpen, setSwotOpen] = useState(null);

  return (
    <div style={{ minHeight:"100vh", background:B.bg, fontFamily:sans, color:B.ink }}>

      {/* Header */}
      <div style={{ background:B.white, borderBottom:`3px solid ${B.primary}`,
        padding:"24px 40px 0", boxShadow:"0 2px 12px rgba(74,173,169,0.08)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:20, marginBottom:20 }}>
          <Logo size={130}/>
          <div style={{ marginLeft:8 }}>
            <div style={{ color:B.primary, fontSize:11, letterSpacing:2.5, textTransform:"uppercase", fontWeight:700 }}>
              Totaal Projectplan
            </div>
            <div style={{ color:B.muted, fontSize:11, marginTop:3 }}>
              Versie 5.0 · Cloud-first architectuur · April 2026 · Vertrouwelijk
            </div>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
            <div style={{ background:B.light, borderRadius:10, padding:"8px 14px", border:`1px solid ${B.mid}` }}>
              <div style={{ fontSize:10, color:B.primary, fontWeight:700 }}>☁️ Cloud-first</div>
              <div style={{ fontSize:11, color:B.ink }}>Geen eigen server</div>
            </div>
            <div style={{ background:B.light, borderRadius:10, padding:"8px 14px", border:`1px solid ${B.mid}` }}>
              <div style={{ fontSize:10, color:B.primary, fontWeight:700 }}>🇪🇺 EU Data</div>
              <div style={{ fontSize:11, color:B.ink }}>GDPR-compliant</div>
            </div>
          </div>
        </div>
        <div style={{ display:"flex", gap:2, overflowX:"auto" }}>
          {TABS.map((t,i) => (
            <button key={i} onClick={() => setTab(i)} style={{
              padding:"9px 16px", border:"none", cursor:"pointer", fontFamily:sans,
              borderRadius:"8px 8px 0 0", fontSize:12, fontWeight:tab===i?700:400,
              background:tab===i?B.bg:"transparent",
              color:tab===i?B.primary:B.muted, whiteSpace:"nowrap", transition:"all 0.15s",
              borderBottom:tab===i?`2px solid ${B.bg}`:"2px solid transparent",
            }}>{t.icon} {t.label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding:"32px 40px", maxWidth:1080, margin:"0 auto" }}>

        {/* ══ TAB 0: VISIE & FUNCTIES ════════════════════════════════ */}
        {tab===0 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>Visie & Positionering</Tag>
              <h2 style={{ fontFamily:serif, fontSize:28, fontWeight:700, color:B.ink, margin:"8px 0 6px", lineHeight:1.2 }}>
                De digitale butler voor mensen met schulden
              </h2>
              <p style={{ color:B.muted, fontSize:13, lineHeight:1.65, maxWidth:680 }}>
                HeyJames ontzorgt mensen met schulden via een discreet, digitaal platform. WhatsApp als ingang.
                AI-agents die volledig anoniem werken. Een cloud-architectuur zonder eigen servers — alles in de EU.
              </p>
            </div>

            {/* Kernpropositie */}
            <div style={{ background:B.primary, borderRadius:14, padding:28, marginBottom:24, color:"white" }}>
              <div style={{ fontFamily:serif, fontSize:20, fontWeight:700, marginBottom:16 }}>Waarom HeyJames?</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:20 }}>
                {[
                  { icon:"😔", title:"Het probleem", body:"800.000+ huishoudens in NL met schulden. Schaamte en complexiteit zorgen voor uitstel — met escalerende gevolgen." },
                  { icon:"🎩", title:"De oplossing", body:"Een digitale butler die anoniem, discreet en laagdrempelig helpt. Via WhatsApp — het kanaal dat iedereen al kent." },
                  { icon:"☁️", title:"De aanpak", body:"Volledig cloud-gebaseerd. Geen eigen server. Alle data in Europa. Gebouwd met Claude Code — geen programmeerkennis vereist." },
                ].map((c,i) => (
                  <div key={i}>
                    <div style={{ fontSize:28, marginBottom:8 }}>{c.icon}</div>
                    <div style={{ fontWeight:700, fontSize:14, marginBottom:6 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:"rgba(255,255,255,0.85)", lineHeight:1.65 }}>{c.body}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Functies */}
            <Card title="Alle functionaliteiten" accent={B.primary} style={{ marginBottom:20 }}>
              {[
                { cat:"Instap & identificatie", color:B.primary, items:[
                  { icon:"🔑", naam:"UUID-gebaseerde identiteit", body:"Willekeurig intern ID per gebruiker. Telefoonnummer alleen voor verificatie via Twilio SMS." },
                  { icon:"🔍", naam:"Schulden opvragen als eerste stap", body:"Geen brieven nodig. Gebruiker noemt schuldeisers — James vraagt het bedrag op via API of e-mail." },
                  { icon:"💰", naam:"Bankafschrift analyse", body:"Upload CSV/PDF. Azure Document Intelligence leest de tekst. Azure PII verwijdert persoonsgegevens. AI categoriseert uitgaven." },
                ]},
                { cat:"Document verwerking", color:B.sky, items:[
                  { icon:"📄", naam:"Upload via portaal of WhatsApp", body:"Brieven en documenten uploaden. Opgeslagen in Supabase Storage (Frankfurt)." },
                  { icon:"📝", naam:"OCR via Azure (Amsterdam)", body:"Tekst uit foto en PDF halen. Azure Document Intelligence — data blijft in EU." },
                  { icon:"🔍", naam:"PII-detectie via Azure (Amsterdam)", body:"BSN, IBAN, naam, adres worden verwijderd door Azure Text Analytics voordat AI de tekst ziet." },
                ]},
                { cat:"AI-analyse (volledig anoniem)", color:B.lav, items:[
                  { icon:"📋", naam:"Extractie agent", body:"Haalt feiten uit brief: bedrag, schuldeiser, deadline. Output is JSON. Sessie gewist na gebruik." },
                  { icon:"⚖️", naam:"Juridische agent", body:"Toetst incassokosten (wet BIK), verjaringstermijnen. Schrijft verweren. Alleen anonieme data." },
                  { icon:"💰", naam:"Financiële agent", body:"Beslagvrije voet, schuld-prioritering, MSNP-voorstel. Geen persoonsgegevens." },
                  { icon:"🎩", naam:"James (psychologisch)", body:"Voert gesprekken via WhatsApp. Erkent emotie. Herkent crisissignalen. Sessie gewist na gesprek." },
                ]},
                { cat:"Communicatie & akkoord", color:B.sage, items:[
                  { icon:"✅", naam:"Akkoord-systeem", body:"Elke actie vereist goedkeuring. Via WhatsApp (ja/nee) of portaal (preview + knop). Gelogd met timestamp." },
                  { icon:"📧", naam:"E-mail naar schuldeisers (SendGrid)", body:"Na akkoord verstuurd. AI schrijft inhoud anoniem. Systeem voegt echte naam toe na de-anonimisering." },
                  { icon:"🔗", naam:"API-koppeling B2B-partners", body:"Aangesloten schuldeisers ontvangen voorstellen als JSON via de Railway backend API." },
                ]},
                { cat:"Portaal & overzicht", color:B.gold, items:[
                  { icon:"📊", naam:"Schuldenoverzicht", body:"Alle schulden met voortgang, status en acties. Direct uit Supabase — geen AI betrokken." },
                  { icon:"💛", naam:"Budgetplanning", body:"Inkomsten, vaste lasten, aflossingsruimte. Automatisch ingevuld via bankafschrift-analyse." },
                  { icon:"📁", naam:"Dossier & documenten", body:"Alle brieven, verstuurde communicatie en AI-analyses per schuldeiser." },
                ]},
                { cat:"Community", color:B.rose, items:[
                  { icon:"👥", naam:"Peer community (Circle.so)", body:"Externe community. Pseudoniemen verplicht. Volledig gescheiden van het dossier-systeem." },
                ]},
              ].map((cat,ci) => (
                <div key={ci} style={{ marginBottom:ci < 5 ? 20 : 0 }}>
                  <div style={{ fontWeight:700, fontSize:11, color:cat.color, marginBottom:10,
                    textTransform:"uppercase", letterSpacing:0.5 }}>
                    <span style={{ display:"inline-block", width:8, height:8, borderRadius:"50%",
                      background:cat.color, marginRight:6 }}/>
                    {cat.cat}
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
                    {cat.items.map((item,j) => (
                      <div key={j} style={{ background:cat.color+"08", borderRadius:10, padding:14,
                        border:`1px solid ${cat.color}20` }}>
                        <div style={{ fontSize:20, marginBottom:6 }}>{item.icon}</div>
                        <div style={{ fontWeight:700, fontSize:12, color:B.ink, marginBottom:4 }}>{item.naam}</div>
                        <div style={{ fontSize:11, color:B.muted, lineHeight:1.6 }}>{item.body}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </Card>
          </div>
        )}

        {/* ══ TAB 1: CLOUD ARCHITECTUUR ══════════════════════════════ */}
        {tab===1 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>Cloud Architectuur</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>
                Volledig cloud — geen eigen server nodig
              </h2>
              <p style={{ color:B.muted, fontSize:13, lineHeight:1.65 }}>
                Elke laag van het systeem draait op een gespecialiseerde cloud-dienst. Alles in Europa. Geen infrastructuurbeheer.
              </p>
            </div>

            {/* Diensten per laag */}
            <Card title="Cloud-stack per laag" accent={B.primary} style={{ marginBottom:20 }}>
              {[
                {
                  n:"1", label:"Gebruikerslaag", color:B.sky,
                  diensten:[
                    { s:"Vercel", r:"Portaal (webapplicatie)", region:"EU Edge" },
                    { s:"WhatsApp Business API", r:"Gesprekken via WhatsApp", region:"Meta / versleuteld" },
                    { s:"Twilio", r:"SMS-verificatie inloggen", region:"EU routing" },
                  ],
                  waarom:"Gebruikers loggen in via sms-code. Het portaal draait op Vercel. WhatsApp-berichten komen binnen via de Meta API.",
                },
                {
                  n:"2", label:"Backend Orchestrator", color:B.primary,
                  diensten:[
                    { s:"Railway", r:"Node.js API + orchestrator", region:"EU West" },
                  ],
                  waarom:"Railway host de volledige backend code. Geen server nodig. Automatische deployment via GitHub. Verwerkt alle inkomende verzoeken en stuurt agents aan.",
                },
                {
                  n:"3", label:"Privacy Laag", color:B.gold,
                  diensten:[
                    { s:"Azure Document Intelligence", r:"OCR — tekst uit PDF en foto", region:"Amsterdam 🇳🇱" },
                    { s:"Azure Text Analytics PII", r:"BSN, IBAN, naam verwijderen", region:"Amsterdam 🇳🇱" },
                  ],
                  waarom:"Microsoft Azure vervangt de lokale Tesseract en Presidio tools volledig. Beide diensten geconfigureerd op de Amsterdam-regio — data blijft in Nederland.",
                },
                {
                  n:"4", label:"AI Agents", color:B.lav,
                  diensten:[
                    { s:"Anthropic Claude API", r:"Alle vier agents (stateless)", region:"VS — ontvangt geen PII" },
                  ],
                  waarom:"Claude ontvangt uitsluitend geanonimiseerde tekst — nooit namen, BSN of IBAN. Na elke sessie wordt de context gewist. Geen persistent geheugen bij de AI.",
                },
                {
                  n:"5", label:"Database & Opslag", color:B.sage,
                  diensten:[
                    { s:"Supabase", r:"PostgreSQL database + file storage", region:"Frankfurt 🇩🇪" },
                  ],
                  waarom:"Supabase beheert alle tabellen, opslag van documenten en de versleutelde token-mapping tabel. Volledig zelfbeheerd via het Supabase dashboard — geen technische serverkennis nodig.",
                },
                {
                  n:"6", label:"Communicatie output", color:B.orange,
                  diensten:[
                    { s:"SendGrid", r:"E-mail naar schuldeisers", region:"EU optie" },
                    { s:"WhatsApp Business API", r:"Antwoorden naar gebruikers", region:"Meta / versleuteld" },
                  ],
                  waarom:"Na akkoord van de gebruiker verstuurt het systeem communicatie naar schuldeisers via SendGrid. Antwoorden aan gebruikers gaan via WhatsApp.",
                },
              ].map((laag,i) => (
                <div key={i} style={{ display:"grid", gridTemplateColumns:"28px 1fr 1fr 1.5fr",
                  gap:16, alignItems:"start", padding:16, marginBottom:8,
                  background:laag.color+"06", borderRadius:12, border:`1px solid ${laag.color}20` }}>
                  <div style={{ background:laag.color, color:"white", width:26, height:26,
                    borderRadius:"50%", display:"flex", alignItems:"center",
                    justifyContent:"center", fontWeight:800, fontSize:12 }}>{laag.n}</div>
                  <div>
                    <div style={{ fontWeight:700, fontSize:13, color:laag.color, marginBottom:8 }}>{laag.label}</div>
                    {laag.diensten.map((d,j) => (
                      <div key={j} style={{ marginBottom:6 }}>
                        <div style={{ fontWeight:600, fontSize:12, color:B.ink }}>☁️ {d.s}</div>
                        <div style={{ fontSize:11, color:B.muted }}>{d.r} · {d.region}</div>
                      </div>
                    ))}
                  </div>
                  <div/>
                  <div style={{ fontSize:12, color:B.muted, lineHeight:1.65,
                    padding:"10px 14px", background:B.white, borderRadius:8,
                    border:`1px solid ${B.stone}` }}>{laag.waarom}</div>
                </div>
              ))}
            </Card>

            {/* Kosten overzicht */}
            <Card title="Maandelijkse cloud-kosten bij lancering" accent={B.gold}>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:16 }}>
                {[
                  { l:"Supabase Pro", v:"€25", c:B.sage, r:"Frankfurt 🇩🇪" },
                  { l:"Railway", v:"€10–20", c:B.primary, r:"EU West" },
                  { l:"Vercel Pro", v:"€20", c:B.sky, r:"EU Edge" },
                  { l:"Azure (PII + OCR)", v:"€20–50", c:"#0078D4", r:"Amsterdam 🇳🇱" },
                  { l:"Anthropic Claude", v:"€30–100", c:B.lav, r:"Per gebruik" },
                  { l:"Twilio SMS", v:"€10–20", c:B.gold, r:"EU routing" },
                  { l:"SendGrid", v:"€0–15", c:B.orange, r:"Per e-mail" },
                  { l:"Circle.so", v:"€50–100", c:B.rose, r:"Community" },
                ].map((k,i) => (
                  <div key={i} style={{ textAlign:"center", background:k.c+"08",
                    borderRadius:10, padding:14, border:`1px solid ${k.c}25` }}>
                    <div style={{ fontFamily:serif, fontSize:18, fontWeight:700, color:k.c, marginBottom:4 }}>{k.v}</div>
                    <div style={{ fontSize:11, color:B.ink, fontWeight:600, marginBottom:2 }}>{k.l}</div>
                    <div style={{ fontSize:10, color:B.muted }}>{k.r}</div>
                  </div>
                ))}
              </div>
              <div style={{ background:B.navy, borderRadius:10, padding:16, color:"white", fontSize:13, lineHeight:1.7 }}>
                <strong style={{ color:B.primary }}>Totaal: ~€165–350 per maand</strong> bij lancering.
                Schaalbaar — kosten groeien alleen mee met gebruik. Geen grote investeringen vooraf.
                Start gratis op Supabase Free-tier tijdens development.
              </div>
            </Card>
          </div>
        )}

        {/* ══ TAB 2: PRIVACY ════════════════════════════════════════ */}
        {tab===2 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>Privacy & Beveiliging</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>
                Privacy in de cloud — hoe het werkt
              </h2>
              <p style={{ color:B.muted, fontSize:13, lineHeight:1.65 }}>
                De cloud-aanpak verandert niets aan de privacy-principes — maar wél aan welke diensten de anonimisering uitvoeren.
              </p>
            </div>

            {/* Drie datastromen */}
            <Card title="De drie datastromen" accent={B.rose} style={{ marginBottom:20 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14 }}>
                {[
                  { label:"Stroom A: Gebruiker ↔ Portaal", color:B.sky,
                    items:["Directe databasekoppeling (Supabase)","Portaal toont echte persoonsgegevens","Geen AI betrokken bij weergave","Beveiligd via JWT + Row Level Security"] },
                  { label:"Stroom B: Systeem → Azure → Claude", color:B.lav,
                    items:["Azure Document Intelligence leest tekst","Azure Text Analytics verwijdert PII","Schone tekst gaat naar Claude AI","Claude ziet nooit naam, BSN of IBAN"] },
                  { label:"Stroom C: Platform → Schuldeisers", color:B.sage,
                    items:["Na akkoord: de-anonimisering door Railway","SendGrid verstuurt e-mail met echte naam","API-koppeling voor B2B-partners","Gelogd in Supabase audit trail"] },
                ].map((s,i) => (
                  <div key={i} style={{ background:s.color+"08", borderRadius:12, padding:16, border:`1px solid ${s.color}25` }}>
                    <div style={{ fontWeight:700, fontSize:13, color:s.color, marginBottom:12 }}>{s.label}</div>
                    {s.items.map((item,j) => (
                      <div key={j} style={{ display:"flex", gap:8, fontSize:12, marginBottom:6 }}>
                        <span style={{ color:s.color }}>▸</span>
                        <span style={{ color:B.muted }}>{item}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </Card>

            {/* Privacy flow */}
            <Card title="Verwerkingsstappen — cloud versie" accent={B.gold} style={{ marginBottom:20 }}>
              <Step n={1} color={B.sky} title="Document upload → Supabase Storage (Frankfurt)"
                sub="Origineel bestand versleuteld opgeslagen. Gekoppeld aan UUID. Geen AI betrokken." />
              <Step n={2} color="#0078D4" title="Azure Document Intelligence (Amsterdam) → tekst extraheren"
                sub="PDF of foto gaat naar Azure EU-regio. Terugkrijgen: ruwe tekst. Data blijft in Amsterdam." />
              <Step n={3} color="#0078D4" title="Azure Text Analytics PII (Amsterdam) → persoonsgegevens verwijderen"
                sub="Tekst gaat naar Azure. BSN, IBAN, namen worden vervangen door tokens. Data blijft in Amsterdam." />
              <Step n={4} color={B.lav} title="Anthropic Claude API → analyse"
                sub="Geanonimiseerde tekst gaat naar Claude. Nooit persoonsgegevens. Sessie gewist na afloop." />
              <Step n={5} color={B.sage} title="Resultaat → Supabase (Frankfurt)"
                sub="AI-output opgeslagen, gekoppeld aan UUID. Origineel document blijft apart bewaard." last />
            </Card>

            {/* EU compliance per dienst */}
            <Card title="EU-compliancestatus per cloud-dienst" accent={B.primary}>
              {[
                { dienst:"Supabase", regio:"Frankfurt, Duitsland", gdpr:"✅ Volledig EU", note:"Verwerkersovereenkomst beschikbaar. Data nooit buiten EU." },
                { dienst:"Railway", regio:"EU West", gdpr:"✅ EU hosting", note:"Code en tijdelijke verwerking in EU. Geen persoonsdata permanent opgeslagen." },
                { dienst:"Vercel", regio:"EU Edge", gdpr:"✅ EU Edge nodes", note:"Alleen UI-code. Geen persoonsdata opgeslagen op Vercel." },
                { dienst:"Azure Text Analytics + Doc Intelligence", regio:"Amsterdam, Nederland", gdpr:"✅ EU Data Boundary", note:"Microsoft EU Data Boundary garandeert data in NL/EU. GDPR-compliant." },
                { dienst:"Anthropic Claude API", regio:"VS", gdpr:"⚠️ Ontvangt NOOIT PII", note:"Data gaat wel buiten EU — maar bevat uitsluitend anonieme tokens. Geen persoonsgegevens." },
                { dienst:"Twilio (SMS)", regio:"EU routing beschikbaar", gdpr:"🟡 Alleen telefoonnummer", note:"Alleen telefoonnummer gaat naar Twilio. Geen naam of dossierdata." },
                { dienst:"SendGrid", regio:"EU optie", gdpr:"🟡 Na akkoord", note:"Alleen verstuurd na expliciete akkoord. Naam in e-mail is noodzakelijk voor communicatie." },
                { dienst:"WhatsApp Business API", regio:"Meta (VS) — versleuteld", gdpr:"🟡 Versleuteld", note:"End-to-end versleuteld. Meta ziet inhoud niet. Metadata is bij Meta." },
              ].map((item,i) => (
                <div key={i} style={{ display:"grid", gridTemplateColumns:"1.5fr 1fr 1fr 2fr",
                  gap:12, padding:"10px 0", borderBottom:`1px solid ${B.stone}`,
                  background:i%2===0?"transparent":B.bg+"80", alignItems:"center" }}>
                  <div style={{ fontWeight:700, fontSize:13, color:B.ink }}>{item.dienst}</div>
                  <div style={{ fontSize:11, color:B.muted }}>📍 {item.regio}</div>
                  <div style={{ fontSize:11, fontWeight:700 }}>{item.gdpr}</div>
                  <div style={{ fontSize:11, color:B.muted, lineHeight:1.5 }}>{item.note}</div>
                </div>
              ))}
            </Card>
          </div>
        )}

        {/* ══ TAB 3: AGENTS ════════════════════════════════════════ */}
        {tab===3 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>AI Agent Systeem</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>
                Vier agents via Anthropic Claude API
              </h2>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {[
                { naam:"🎩 James", sub:"Psychologische agent", color:B.primary,
                  input:"Anonieme dossier-samenvatting + WhatsApp bericht",
                  doet:["Voert gesprekken via WhatsApp","Verzamelt informatie stap voor stap","Herkent emotionele signalen","Vraagt akkoord bij elke actie"],
                  output:"Antwoord via WhatsApp (Meta API)", sessie:"Gewist na elk bericht" },
                { naam:"📄 Extractie Agent", sub:"Document analyse", color:B.lav,
                  input:"Geanonimiseerde tekst (na Azure PII)",
                  doet:["Haalt feiten uit brief","Bepaalt type brief","Stelt urgentie vast","Output: JSON structuur"],
                  output:"JSON naar Supabase (dossier)", sessie:"Gewist direct na extractie" },
                { naam:"⚖️ Juridische Agent", sub:"Rechtsbeoordeling", color:B.sky,
                  input:"Geanonimiseerd dossier + volledige brief",
                  doet:["Toetst incassokosten (wet BIK)","Controleert verjaringstermijnen","Bepaalt traject (minnelijk/WSNP)","Schrijft verweer of bezwaarbrief"],
                  output:"JSON + conceptbrief naar Supabase", sessie:"Gewist na analyse" },
                { naam:"💰 Financiële Agent", sub:"Schuldhulp berekeningen", color:B.sage,
                  input:"Anonieme schuldenlijst + inkomen",
                  doet:["Berekent beslagvrije voet","Prioriteert schulden","Berekent aflossingsruimte","Genereert MSNP-voorstel"],
                  output:"JSON financieel plan naar Supabase", sessie:"Gewist na berekening" },
              ].map((agent,i) => (
                <div key={i} style={{ background:B.white, borderRadius:14, padding:20,
                  border:`1px solid ${B.stone}`, borderTop:`3px solid ${agent.color}` }}>
                  <div style={{ display:"flex", gap:8, alignItems:"baseline", marginBottom:14 }}>
                    <div style={{ fontFamily:serif, fontSize:16, fontWeight:700, color:B.ink }}>{agent.naam}</div>
                    <Tag c={agent.color}>{agent.sub}</Tag>
                  </div>
                  <div style={{ fontSize:12, color:B.muted, marginBottom:10, padding:"8px 12px",
                    background:agent.color+"08", borderRadius:8 }}>
                    <strong style={{ color:agent.color }}>Input:</strong> {agent.input}
                  </div>
                  {agent.doet.map((d,j) => (
                    <div key={j} style={{ display:"flex", gap:8, fontSize:12, marginBottom:5 }}>
                      <span style={{ color:agent.color }}>▸</span><span style={{ color:B.muted }}>{d}</span>
                    </div>
                  ))}
                  <div style={{ marginTop:10, fontSize:11, color:B.sage }}>✓ Output: {agent.output}</div>
                  <div style={{ marginTop:4, fontSize:11, color:B.muted, fontStyle:"italic" }}>⏱ {agent.sessie}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ TAB 4: SWOT ════════════════════════════════════════════ */}
        {tab===4 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>Strategische Analyse</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>SWOT</h2>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:20 }}>
              {[
                { key:"S", label:"Strengths", icon:"💪", color:B.sage, items:[
                  ["WhatsApp-first","Laagste drempel in de markt — geen app, geen formulieren"],
                  ["Privacy by design","AI ziet nooit persoonsgegevens — vertrouwen bij gebruikers én regulators"],
                  ["Cloud-first","Geen eigen servers, geen beheer. Snel schaalbaar. Lage opstartkosten."],
                  ["B2B-model","Schuldeisers en gemeenten betalen — niet de kwetsbare doelgroep"],
                  ["Azure EU","PII-detectie in Amsterdam — sterker privacy-verhaal dan lokale setup"],
                  ["Breed platform","Extractie, juridisch, financieel én psychologisch in één oplossing"],
                ]},
                { key:"W", label:"Weaknesses", icon:"⚠️", color:B.gold, items:[
                  ["Twee cloud-afhankelijkheden","Zowel Anthropic als Azure zijn extern. Storing bij één raakt het hele platform."],
                  ["Azure PII niet perfect","Kan soms namen missen in complexe Nederlandse tekst. Vereist testset van 100+ brieven."],
                  ["Aansprakelijkheid advies","AI-advies kan fouten bevatten. Disclaimers en menselijke review essentieel."],
                  ["Vergunningsvraag","Positie als schuldhulpverlener moet juridisch worden vastgesteld vóór lancering."],
                  ["Moderatiebelasting","Community vereist actieve moderatie — tijdsinvestering die groeit."],
                ]},
                { key:"O", label:"Opportunities", icon:"🚀", color:B.sky, items:[
                  ["800.000+ huishoudens","Grote, groeiende markt in NL — en vergelijkbaar in BE, DE, FR"],
                  ["Gemeentepartnership","Gemeenten zoeken actief digitale schuldhulp-oplossingen. Subsidie mogelijk."],
                  ["PSD2 Open Banking","Na AISP-vergunning: directe bankkoppeling voor automatische budgetanalyse"],
                  ["Azure Marketplace","HeyJames kan als dienst worden aangeboden via Azure Marketplace"],
                  ["Schuldeisers willen meewerken","Snellere minnelijke regelingen = lagere incassokosten voor schuldeisers"],
                ]},
                { key:"T", label:"Threats", icon:"🌩️", color:B.rose, items:[
                  ["EU AI Act","Strengere regels voor AI in juridische context. Compliance monitoring vereist."],
                  ["Azure prijswijziging","Microsoft kan kosten verhogen. Backup-plan voor PII-detectie nodig."],
                  ["Datalek","Eén lek van schuldendata = einde platform. Beveiliging is altijd prioriteit één."],
                  ["Concurrentie","Gevestigde partijen kunnen digitaliseren met meer middelen."],
                  ["Wantrouwen doelgroep","Vertrouwen opbouwen bij mensen met schulden kost tijd."],
                ]},
              ].map((kw,i) => (
                <div key={i} onClick={() => setSwotOpen(swotOpen===kw.key ? null : kw.key)}
                  style={{ background:kw.color+"08", borderRadius:14, padding:20,
                    border:`2px solid ${swotOpen===kw.key ? kw.color : kw.color+"35"}`,
                    cursor:"pointer", transition:"all 0.2s" }}>
                  <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:12 }}>
                    <span style={{ fontSize:24 }}>{kw.icon}</span>
                    <div style={{ fontFamily:serif, fontSize:16, fontWeight:700, color:kw.color }}>{kw.label}</div>
                    <span style={{ marginLeft:"auto", color:kw.color }}>{swotOpen===kw.key?"▲":"▼"}</span>
                  </div>
                  {kw.items.slice(0, swotOpen===kw.key ? kw.items.length : 3).map(([titel,body],j) => (
                    <div key={j} style={{ marginBottom:8 }}>
                      <div style={{ fontWeight:700, fontSize:12, color:B.ink }}>{titel}</div>
                      {swotOpen===kw.key && <div style={{ fontSize:12, color:B.muted, lineHeight:1.55, marginTop:2 }}>{body}</div>}
                    </div>
                  ))}
                  {swotOpen!==kw.key && kw.items.length > 3 && (
                    <div style={{ fontSize:11, color:kw.color }}>+ {kw.items.length-3} meer</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ TAB 5: BUCA ════════════════════════════════════════════ */}
        {tab===5 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>Risico Analyse</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>BUCA</h2>
            </div>
            <Card style={{ marginBottom:20 }}>
              <div style={{ display:"grid", gridTemplateColumns:"2.5fr 1fr 1fr 1fr 1fr", gap:8, marginBottom:10 }}>
                <div style={{ fontSize:11, fontWeight:700, color:B.primary }}>Risicofactor</div>
                {["Beheersbaar","Uitdagend","Critiek","Acceptabel"].map((h,i) => (
                  <div key={i} style={{ fontSize:10, color:B.muted, textAlign:"center", fontWeight:700 }}>{h}</div>
                ))}
              </div>
              {[
                ["Datalek persoonsgegevens","Nee","Nee","JA","Nee",B.rose],
                ["Fout juridisch advies AI","Nee","Nee","JA","Nee",B.rose],
                ["Azure PII mist persoonsgegevens","Nee","JA","Nee","Nee",B.gold],
                ["Anthropic API storing","JA","Nee","Nee","JA",B.sage],
                ["Azure storing (OCR/PII)","JA","Nee","Nee","JA",B.sage],
                ["Supabase storing","JA","Nee","Nee","JA",B.sage],
                ["Vergunningsplicht schuldhulp","JA","Nee","Nee","JA",B.sage],
                ["EU AI Act beperkingen","Nee","JA","Nee","Nee",B.gold],
                ["Schuldeisers weigeren samenwerking","JA","Nee","Nee","JA",B.sage],
                ["Community bevat slecht advies","JA","Nee","Nee","JA",B.sage],
                ["WhatsApp API beperkingen (Meta)","Nee","JA","Nee","Nee",B.gold],
                ["Azure prijsverhoging","JA","Nee","Nee","JA",B.sage],
              ].map((row,i) => {
                const [factor,...rest] = row;
                const color = rest[rest.length-1];
                const vals = rest.slice(0,-1);
                const cols = [B.sage, B.gold, B.rose, B.primary];
                return (
                  <div key={i} style={{ display:"grid", gridTemplateColumns:"2.5fr 1fr 1fr 1fr 1fr",
                    gap:8, padding:"9px 0", borderBottom:`1px solid ${B.stone}`,
                    background:i%2===0?"transparent":B.bg+"80" }}>
                    <div style={{ fontSize:12, color:B.ink, fontWeight:500 }}>{factor}</div>
                    {vals.map((v,j) => (
                      <div key={j} style={{ textAlign:"center" }}>
                        {v==="JA" && (
                          <span style={{ background:cols[j]+"20", color:cols[j],
                            padding:"2px 10px", borderRadius:20, fontSize:11,
                            fontWeight:700, border:`1px solid ${cols[j]}40` }}>{v}</span>
                        )}
                      </div>
                    ))}
                  </div>
                );
              })}
            </Card>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              <Card title="🚨 Kritieke risico's" accent={B.rose}>
                {[
                  { r:"Datalek", m:"AES-256 encryptie, Row Level Security in Supabase, pentest vóór lancering, DPIA" },
                  { r:"Fout AI-advies", m:"Disclaimer bij alle AI-output, menselijke review optie, gesloten pilotfase" },
                ].map((item,i) => (
                  <div key={i} style={{ marginBottom:12 }}>
                    <div style={{ fontWeight:700, fontSize:13, color:B.ink }}>{item.r}</div>
                    <div style={{ fontSize:12, color:B.muted, lineHeight:1.6 }}>Mitigatie: {item.m}</div>
                  </div>
                ))}
              </Card>
              <Card title="💛 Azure-specifieke risico's" accent={B.gold}>
                {[
                  { r:"Azure PII mist namen", m:"Testset van 100+ Nederlandse brieven. Fallback: handmatige review markering." },
                  { r:"Azure storing", m:"Retry-mechanisme bouwen. Bij langere storing: tijdelijk handmatige upload met validatie." },
                ].map((item,i) => (
                  <div key={i} style={{ marginBottom:12 }}>
                    <div style={{ fontWeight:700, fontSize:13, color:B.ink }}>{item.r}</div>
                    <div style={{ fontSize:12, color:B.muted, lineHeight:1.6 }}>Aanpak: {item.m}</div>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        )}

        {/* ══ TAB 6: JURIDISCH ════════════════════════════════════════ */}
        {tab===6 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>Juridisch Kader</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>
                Wat mag HeyJames — en wat niet?
              </h2>
            </div>
            <Card title="Positie van HeyJames" accent={B.sky} style={{ marginBottom:20 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                <div>
                  <div style={{ fontWeight:700, fontSize:13, color:B.rose, marginBottom:10 }}>❌ Wat HeyJames NIET is</div>
                  {["Erkend schuldhulpverlener","Juridisch adviseur","Bewindvoerder","MSNP-aanbieder"].map((l,i) => (
                    <div key={i} style={{ padding:"8px 12px", background:"#FEF0EE", borderRadius:6, marginBottom:6, fontSize:12 }}>
                      {l}
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontWeight:700, fontSize:13, color:B.sage, marginBottom:10 }}>✅ Wat HeyJames WEL is</div>
                  {["Digitale assistent","Informatieverstrekker","Communicatieplatform (met machtiging)","Technisch tussenpersoon"].map((l,i) => (
                    <div key={i} style={{ padding:"8px 12px", background:"#EDFBF5", borderRadius:6, marginBottom:6, fontSize:12 }}>
                      {l}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
            <Card title="Verplichte juridische acties vóór lancering" accent={B.rose}>
              <Step n={1} color={B.rose} title="Advocaat — vergunningsplicht beoordelen"
                sub="Week 1. Budget ~€1.000–2.000. Bepaalt de juridische positie van het platform." />
              <Step n={2} color={B.rose} title="DPIA opstellen"
                sub="Data Protection Impact Assessment. Wettelijk verplicht. Door privacy-consultant. ~€1.500–3.000." />
              <Step n={3} color={B.gold} title="Verwerkersovereenkomsten afsluiten"
                sub="Met Supabase, Railway, Azure, Anthropic, Twilio, SendGrid, Meta. Standaard templates aanpassen." />
              <Step n={4} color={B.gold} title="Machtigingsformulier en disclaimers opstellen"
                sub="Gebruikers ondertekenen machtiging voor communicatie namens hen. Disclaimer bij elk AI-advies." />
              <Step n={5} color={B.sky} title="AISP-registratie DNB (voor PSD2 Open Banking)"
                sub="Alleen voor de Open Banking feature. Doorlooptijd 3-6 maanden. Plan vroeg." last />
            </Card>
          </div>
        )}

        {/* ══ TAB 7: PLAN VAN AANPAK ════════════════════════════════ */}
        {tab===7 && (
          <div>
            <div style={{ marginBottom:24 }}>
              <Tag>Plan van Aanpak</Tag>
              <h2 style={{ fontFamily:serif, fontSize:26, fontWeight:700, color:B.ink, margin:"8px 0 6px" }}>
                20 weken — cloud-first bouwvolgorde
              </h2>
            </div>

            {[
              {
                fase:"Fase 1", periode:"Week 1–3", titel:"Compliance & cloud-setup",
                color:B.primary, doel:"Juridische zekerheid + alle cloud-accounts live",
                budget:"€3.000–7.000",
                stappen:[
                  { t:"Juridisch advies", b:"Vergunningsplicht, positie HeyJames", tag:"Vereist", tc:B.rose },
                  { t:"DPIA opstellen", b:"Privacy impact assessment", tag:"Vereist", tc:B.rose },
                  { t:"Supabase account aanmaken", b:"Regio Frankfurt kiezen, eerste database", tag:"Cloud", tc:B.sage },
                  { t:"Railway + Vercel opzetten", b:"Backend en frontend hosting live", tag:"Cloud", tc:B.sage },
                  { t:"Azure resources aanmaken", b:"Document Intelligence + Text Analytics, regio Amsterdam", tag:"Cloud", tc:B.sage },
                ],
              },
              {
                fase:"Fase 2", periode:"Week 4–7", titel:"Database & authenticatie",
                color:B.gold, doel:"Gebruikers kunnen inloggen, database is ingericht",
                budget:"€2.000–4.000",
                stappen:[
                  { t:"Supabase tabellen aanmaken", b:"gebruikers, dossiers, schulden, documenten, token_mappings", tag:"Technisch", tc:B.sky },
                  { t:"UUID-architectuur + encryptie", b:"AES-256 voor persoonsgegevens, Row Level Security", tag:"Technisch", tc:B.sky },
                  { t:"SMS-login (Twilio)", b:"Telefoonnummer + sms-code verificatie", tag:"Technisch", tc:B.sky },
                  { t:"JWT-authenticatie", b:"Beveiligde sessies tussen portaal en backend", tag:"Technisch", tc:B.sky },
                  { t:"Document upload endpoint", b:"Upload naar Supabase Storage, gekoppeld aan UUID", tag:"Technisch", tc:B.sky },
                ],
              },
              {
                fase:"Fase 3", periode:"Week 8–12", titel:"Privacy engine + agents",
                color:B.lav, doel:"Documenten worden geanonimiseerd en geanalyseerd",
                budget:"€3.000–6.000",
                stappen:[
                  { t:"Azure Document Intelligence koppelen", b:"OCR via Amsterdam-regio API", tag:"Azure", tc:"#0078D4" },
                  { t:"Azure Text Analytics PII koppelen", b:"BSN, IBAN, namen verwijderen via Amsterdam-regio", tag:"Azure", tc:"#0078D4" },
                  { t:"Tokenizer bouwen", b:"Versleutelde token_mappings tabel in Supabase", tag:"Technisch", tc:B.sky },
                  { t:"WhatsApp Business API koppelen", b:"Meta for Developers account, webhook via Railway", tag:"Extern", tc:B.gold },
                  { t:"James + alle agents bouwen", b:"Vier agents via Anthropic Claude API, stateless sessies", tag:"Technisch", tc:B.sky },
                ],
              },
              {
                fase:"Fase 4", periode:"Week 13–17", titel:"Portaal & communicatie",
                color:B.sky, doel:"Volledig werkend platform voor testgebruikers",
                budget:"€3.000–5.000",
                stappen:[
                  { t:"Next.js portaal (Vercel)", b:"Login, schuldenoverzicht, budgetoverzicht, dossier, akkoord", tag:"Technisch", tc:B.sky },
                  { t:"Akkoord-systeem", b:"Preview + goedkeuren per actie, audit log in Supabase", tag:"Technisch", tc:B.sky },
                  { t:"SendGrid e-mail koppeling", b:"Na akkoord: de-anonimisering + versturen naar schuldeiser", tag:"Technisch", tc:B.sky },
                  { t:"Schulden opvragen", b:"Automatische e-mail namens gebruiker met machtigingsverwijzing", tag:"Technisch", tc:B.sky },
                  { t:"Bankafschrift verwerking", b:"Azure OCR + Azure PII + categorisering via Claude", tag:"Technisch", tc:B.sky },
                ],
              },
              {
                fase:"Fase 5", periode:"Week 18–20", titel:"Testen & lanceren",
                color:B.sage, doel:"Platform live voor eerste 50 gebruikers",
                budget:"€3.000–6.000",
                stappen:[
                  { t:"Beveiligingstest (pentest)", b:"Externe partij, alle kritieke bevindingen oplossen", tag:"Vereist", tc:B.rose },
                  { t:"Azure PII validatie", b:"100+ echte brieven testen op anonimiseringsnauwkeurigheid", tag:"Testen", tc:B.lav },
                  { t:"Gesloten beta — 20 gebruikers", b:"Via gemeente, handmatig monitoren", tag:"Pilot", tc:B.primary },
                  { t:"Eerste B2B-partner koppelen", b:"API-koppeling schuldeiser of gemeente", tag:"Business", tc:B.sage },
                  { t:"Publieke lancering", b:"Persbericht, gemeente-aankondiging, doel: 50 gebruikers", tag:"Launch", tc:B.primary },
                ],
              },
            ].map((fase,fi) => (
              <div key={fi} style={{ marginBottom:20 }}>
                <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:10, flexWrap:"wrap" }}>
                  <div style={{ background:fase.color, color:"white", borderRadius:8,
                    padding:"4px 14px", fontSize:12, fontWeight:700 }}>{fase.fase}</div>
                  <div style={{ fontFamily:serif, fontSize:17, fontWeight:700, color:B.ink }}>{fase.titel}</div>
                  <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
                    <Tag c={B.muted}>{fase.periode}</Tag>
                    <Tag c={fase.color}>{fase.budget}</Tag>
                  </div>
                </div>
                <div style={{ background:fase.color+"08", borderRadius:8, padding:"8px 14px",
                  marginBottom:10, fontSize:12, color:B.ink, borderLeft:`3px solid ${fase.color}` }}>
                  🎯 {fase.doel}
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                  {fase.stappen.map((s,j) => (
                    <div key={j} style={{ background:B.white, borderRadius:10, padding:14,
                      border:`1px solid ${B.stone}`, borderLeft:`3px solid ${fase.color}` }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5, gap:8 }}>
                        <div style={{ fontWeight:700, fontSize:13, color:B.ink }}>{s.t}</div>
                        <Tag c={s.tc}>{s.tag}</Tag>
                      </div>
                      <div style={{ fontSize:12, color:B.muted, lineHeight:1.55 }}>{s.b}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <Card title="Totale begroting — 20 weken" accent={B.gold}>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:10, marginBottom:14 }}>
                {[
                  { l:"Juridisch & DPIA", v:"€2.500–5.000", c:B.rose },
                  { l:"Cloud accounts (jaar 1)", v:"€2.000–4.200", c:B.primary },
                  { l:"Developer review", v:"€3.000–8.000", c:B.sky },
                  { l:"Azure API-gebruik", v:"€500–1.500", c:"#0078D4" },
                  { l:"Pentest", v:"€1.500–3.000", c:B.orange },
                ].map((k,i) => (
                  <div key={i} style={{ textAlign:"center", background:k.c+"08",
                    borderRadius:10, padding:14, border:`1px solid ${k.c}25` }}>
                    <div style={{ fontFamily:serif, fontSize:16, fontWeight:700, color:k.c, marginBottom:4 }}>{k.v}</div>
                    <div style={{ fontSize:10, color:B.muted }}>{k.l}</div>
                  </div>
                ))}
              </div>
              <div style={{ background:B.navy, borderRadius:10, padding:16, color:"white", fontSize:13, lineHeight:1.7 }}>
                <strong style={{ color:B.primary }}>Totaal: ~€9.500–21.700</strong> voor de eerste 20 weken.
                Cloud-first is iets duurder in gebruik dan volledig lokaal — maar geen investering in hardware,
                geen serverbeheer, en je kunt morgen beginnen.
              </div>
            </Card>
          </div>
        )}

      </div>

      {/* Footer */}
      <div style={{ borderTop:`1px solid ${B.stone}`, padding:"16px 40px",
        display:"flex", justifyContent:"space-between", alignItems:"center", background:B.white }}>
        <Logo size={90}/>
        <div style={{ fontSize:11, color:B.muted }}>Totaal Projectplan v5.0 · Cloud-first · April 2026 · Vertrouwelijk</div>
      </div>
    </div>
  );
}
