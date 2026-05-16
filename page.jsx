'use client';

import { useState } from 'react';
import TechnologieKaart from '@/components/TechnologieKaart';
import ProjectPlan from '@/components/ProjectPlan';

const B = {
  primary: "#4AADA9",
  dark: "#2A7875",
  ink: "#1E3040",
  muted: "#6B8899",
  white: "#FFFFFF",
  bg: "#F4F6F5",
  stone: "#DDE4E3",
};

export default function Home() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div>
      {currentPage === 'home' && (
        <div style={{ minHeight: '100vh', background: B.bg, fontFamily: "'Nunito', sans-serif" }}>
          {/* Header */}
          <div style={{
            background: B.white,
            borderBottom: `3px solid ${B.primary}`,
            padding: '32px 40px',
            textAlign: 'center',
            boxShadow: '0 2px 12px rgba(74,173,169,0.08)'
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🎩</div>
            <h1 style={{ color: B.ink, fontSize: 36, fontWeight: 700, margin: 0 }}>HeyJames</h1>
            <p style={{ color: B.muted, fontSize: 16, marginTop: 8 }}>
              Cloud-first architectuur voor digitale schuldenoplossing
            </p>
          </div>

          {/* Main content */}
          <div style={{ maxWidth: 1000, margin: '0 auto', padding: '48px 40px', textAlign: 'center' }}>
            <h2 style={{ color: B.ink, fontSize: 28, marginBottom: 24 }}>
              Kies een overzicht
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              {/* Card 1: Technologiekaart */}
              <div onClick={() => setCurrentPage('tech')}
                style={{
                  background: B.white,
                  borderRadius: 14,
                  padding: 32,
                  border: `2px solid ${B.stone}`,
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                }}
                onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 8px 24px rgba(74,173,169,0.15)'}
                onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'}
              >
                <div style={{ fontSize: 48, marginBottom: 16 }}>🗺️</div>
                <h3 style={{ color: B.ink, fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
                  Technologiekaart
                </h3>
                <p style={{ color: B.muted, fontSize: 14, lineHeight: 1.6 }}>
                  Alle cloud-diensten, architectuur, privacy en AI agents in detail
                </p>
                <div style={{ marginTop: 16, fontSize: 12, color: B.primary, fontWeight: 700 }}>
                  → Bekijk →
                </div>
              </div>

              {/* Card 2: Projectplan */}
              <div onClick={() => setCurrentPage('plan')}
                style={{
                  background: B.white,
                  borderRadius: 14,
                  padding: 32,
                  border: `2px solid ${B.stone}`,
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                }}
                onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 8px 24px rgba(74,173,169,0.15)'}
                onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'}
              >
                <div style={{ fontSize: 48, marginBottom: 16 }}>📅</div>
                <h3 style={{ color: B.ink, fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
                  Project Plan
                </h3>
                <p style={{ color: B.muted, fontSize: 14, lineHeight: 1.6 }}>
                  20-weken roadmap, SWOT, risico's, juridisch kader en begroting
                </p>
                <div style={{ marginTop: 16, fontSize: 12, color: B.primary, fontWeight: 700 }}>
                  → Bekijk →
                </div>
              </div>
            </div>

            <div style={{ marginTop: 48, padding: 24, background: B.white, borderRadius: 12, border: `1px solid ${B.stone}` }}>
              <p style={{ color: B.muted, fontSize: 14, margin: 0 }}>
                HeyJames v0.1.0 · Cloud-first · April 2026
              </p>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'tech' && (
        <>
          <button onClick={() => setCurrentPage('home')}
            style={{
              position: 'fixed',
              top: 20,
              left: 20,
              padding: '8px 16px',
              background: B.primary,
              color: 'white',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              fontSize: 12,
              fontWeight: 700,
              zIndex: 1000,
              boxShadow: '0 4px 12px rgba(74,173,169,0.3)'
            }}
          >
            ← Terug
          </button>
          <TechnologieKaart />
        </>
      )}

      {currentPage === 'plan' && (
        <>
          <button onClick={() => setCurrentPage('home')}
            style={{
              position: 'fixed',
              top: 20,
              left: 20,
              padding: '8px 16px',
              background: B.primary,
              color: 'white',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              fontSize: 12,
              fontWeight: 700,
              zIndex: 1000,
              boxShadow: '0 4px 12px rgba(74,173,169,0.3)'
            }}
          >
            ← Terug
          </button>
          <ProjectPlan />
        </>
      )}
    </div>
  );
}
