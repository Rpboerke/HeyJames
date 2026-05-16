# HeyJames — Cloud-First Schuldhulp Platform

Digitale butler voor schuldenoplossing met AI agents, privacy-by-design en volledig cloud-gebaseerde architectuur.

## 🚀 Quick Start in GitHub Codespaces

### Stap 1: Open Codespaces
1. Ga naar je GitHub repository: `https://github.com/[username]/heyjames`
2. Klik op de groene knop **"Code"**
3. Selecteer het tabblad **"Codespaces"**
4. Klik op **"Create codespace on main"**
5. Wacht tot Codespaces volledig is geladen (~1-2 minuten)

### Stap 2: Project opzetten

Als je al in Codespaces bent, voer deze commando's in de terminal uit:

```bash
# Installeer dependencies
npm install

# Start de development server
npm run dev
```

Je ziet dan:
```
✓ Ready in 1234ms

  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
```

### Stap 3: Bekijk de applicatie

Klik op de URL `http://localhost:3000` in Codespaces, of open het in je browser.

Je ziet een homepagina met twee knoppen:
- **Technologiekaart** — Alle cloud-diensten, architectuur en privacy
- **Project Plan** — 20-weken roadmap, SWOT, risico's, begroting

## 📁 Project Structuur

```
heyjames/
├── app/
│   ├── page.jsx              # Homepagina met navigatie
│   ├── layout.jsx            # Root layout
│   └── globals.css           # Globale styles
├── components/
│   ├── TechnologieKaart.jsx  # Cloud-architectuur dashboard
│   └── ProjectPlan.jsx       # Project plan dashboard
├── public/                   # Statische bestanden (toekomstig)
├── package.json              # Dependencies
├── next.config.js            # Next.js configuratie
├── tsconfig.json             # TypeScript configuratie
└── README.md                 # Dit bestand
```

## 🛠️ Beschikbare Commando's

```bash
# Development server (auto-reload op wijzigingen)
npm run dev

# Build voor productie
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🏗️ Cloud Architectuur

HeyJames is gebouwd op deze cloud-diensten:

| Laag | Dienst | Regio |
|------|--------|-------|
| **Frontend** | Vercel | EU Edge |
| **Backend** | Railway | EU West |
| **Database** | Supabase | Frankfurt 🇩🇪 |
| **Privacy** | Azure (PII + OCR) | Amsterdam 🇳🇱 |
| **AI** | Anthropic Claude API | VS (alleen anonieme data) |
| **Communicatie** | WhatsApp, SMS, E-mail | Respectievelijk versleuteld |

**Totale maandelijkse kosten bij lancering:** ~€165–350

## 🔐 Privacy by Design

- ✅ Alle persoonsgegevens versleuteld (AES-256)
- ✅ Row Level Security (RLS) in database
- ✅ AI ziet NOOIT persoonsgegevens — alleen geanonimiseerde tokens
- ✅ Alle data blijft in de EU (behalve geanonimiseerde AI-requests)
- ✅ Sessies worden na elk gebruik gewist

## 🤖 Vier AI Agents

1. **🎩 James** — Psychologische agent via WhatsApp
2. **📄 Extractie Agent** — Haalt feiten uit documenten
3. **⚖️ Juridische Agent** — Rechtsbeoordeling en verweren
4. **💰 Financiële Agent** — Budget planning en MSNP-voorstel

## 📋 Features

- ✅ WhatsApp-eerste aanpak (geen app-download nodig)
- ✅ Portaal voor gebruikers (dossier, schulden, budget)
- ✅ Document upload + OCR via Azure
- ✅ Geanonimisering via Azure PII
- ✅ AI-analyse via Anthropic
- ✅ E-mail naar schuldeisers (na akkoord)
- ✅ B2B API voor schuldeisers
- ✅ Peer community (Circle.so)

## 🚧 Development Roadmap (20 weken)

**Week 1–3:** Compliance & cloud-setup (€3–7k)  
**Week 4–7:** Database & authenticatie (€2–4k)  
**Week 8–12:** Privacy engine + agents (€3–6k)  
**Week 13–17:** Portaal & communicatie (€3–5k)  
**Week 18–20:** Testen & lancering (€3–6k)

**Totaal budget:** ~€9.500–21.700

## 📚 Meer informatie

Zie de dashboards in de applicatie voor:
- Technologiekaart: Alle diensten, architectuur, privacy status
- Project Plan: Volledige roadmap, SWOT, risico's (BUCA), juridisch kader, begroting

## 💡 Tips

- **Lokale development:** `npm run dev` — wijzigingen worden direct geladen
- **Build testen:** `npm run build && npm start`
- **Pushen naar GitHub:** 
  ```bash
  git add .
  git commit -m "Your message"
  git push origin main
  ```

## 📞 Support

Voor vragen of problemen:
1. Check de dashboards in de app (veel infographic documentatie)
2. Zie `.devcontainer` folder voor Codespaces setup
3. Raadpleeg `SETUP_CODESPACES.md` voor stap-voor-stap instructies

---

**HeyJames v0.1.0** · Cloud-first · April 2026 · Vertrouwelijk
