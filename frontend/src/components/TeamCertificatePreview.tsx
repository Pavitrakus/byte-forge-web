import { forwardRef } from 'react';

interface TeamCertificateProps {
  name: string;
  role: string;
  credentialId: string;
  note?: string;
}

const TeamCertificatePreview = forwardRef<HTMLDivElement, TeamCertificateProps>(
  ({ name, role, credentialId, note }, ref) => {
    return (
      <div
        ref={ref}
        style={{
          width: '1000px',
          height: '700px',
          background: 'radial-gradient(circle at center, #ffffff 0%, #fdfbf7 70%, #f4eee0 100%)',
          position: 'relative',
          overflow: 'hidden',
          fontFamily: '"Playfair", "Playfair Display", Georgia, serif',
          color: '#1a1a2e',
          boxShadow: 'inset 0 0 40px rgba(0,0,0,0.03)',
        }}
      >
        {/* ===== MULTI-LAYERED PREMIUM BORDERS ===== */}
        <div
          style={{
            position: 'absolute',
            inset: '20px',
            border: '4px solid #1a1a2e',
            borderRadius: '2px',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: '30px',
            border: '1px solid #c9b86c',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: '36px',
            border: '2px solid #c9b86c',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* ===== INTRICATE CORNER ORNAMENTS ===== */}
        {/* Top-left */}
        <svg style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 3 }} width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M0 80 L0 0 L80 0" stroke="#1a1a2e" strokeWidth="8" fill="none" />
          <path d="M10 70 L10 10 L70 10" stroke="#c9b86c" strokeWidth="2" fill="none" />
          <path d="M16 64 L16 16 L64 16" stroke="#c9b86c" strokeWidth="4" fill="none" />
          <path d="M0 40 Q 40 40 40 0" stroke="#1a1a2e" strokeWidth="3" fill="none" />
          <path d="M16 40 Q 40 40 40 16" stroke="#c9b86c" strokeWidth="2" fill="none" />
          <circle cx="28" cy="28" r="4" fill="#c9b86c" />
        </svg>
        {/* Top-right */}
        <svg style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 3, transform: 'scaleX(-1)' }} width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M0 80 L0 0 L80 0" stroke="#1a1a2e" strokeWidth="8" fill="none" />
          <path d="M10 70 L10 10 L70 10" stroke="#c9b86c" strokeWidth="2" fill="none" />
          <path d="M16 64 L16 16 L64 16" stroke="#c9b86c" strokeWidth="4" fill="none" />
          <path d="M0 40 Q 40 40 40 0" stroke="#1a1a2e" strokeWidth="3" fill="none" />
          <path d="M16 40 Q 40 40 40 16" stroke="#c9b86c" strokeWidth="2" fill="none" />
          <circle cx="28" cy="28" r="4" fill="#c9b86c" />
        </svg>
        {/* Bottom-left */}
        <svg style={{ position: 'absolute', bottom: '20px', left: '20px', zIndex: 3, transform: 'scaleY(-1)' }} width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M0 80 L0 0 L80 0" stroke="#1a1a2e" strokeWidth="8" fill="none" />
          <path d="M10 70 L10 10 L70 10" stroke="#c9b86c" strokeWidth="2" fill="none" />
          <path d="M16 64 L16 16 L64 16" stroke="#c9b86c" strokeWidth="4" fill="none" />
          <path d="M0 40 Q 40 40 40 0" stroke="#1a1a2e" strokeWidth="3" fill="none" />
          <path d="M16 40 Q 40 40 40 16" stroke="#c9b86c" strokeWidth="2" fill="none" />
          <circle cx="28" cy="28" r="4" fill="#c9b86c" />
        </svg>
        {/* Bottom-right */}
        <svg style={{ position: 'absolute', bottom: '20px', right: '20px', zIndex: 3, transform: 'scale(-1,-1)' }} width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M0 80 L0 0 L80 0" stroke="#1a1a2e" strokeWidth="8" fill="none" />
          <path d="M10 70 L10 10 L70 10" stroke="#c9b86c" strokeWidth="2" fill="none" />
          <path d="M16 64 L16 16 L64 16" stroke="#c9b86c" strokeWidth="4" fill="none" />
          <path d="M0 40 Q 40 40 40 0" stroke="#1a1a2e" strokeWidth="3" fill="none" />
          <path d="M16 40 Q 40 40 40 16" stroke="#c9b86c" strokeWidth="2" fill="none" />
          <circle cx="28" cy="28" r="4" fill="#c9b86c" />
        </svg>

        {/* ===== GRAND WATERMARK ===== */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '600px',
            zIndex: 1,
            opacity: 0.03,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <svg viewBox="0 0 200 200" fill="none" stroke="#1a1a2e" strokeWidth="1">
            <circle cx="100" cy="100" r="98" />
            <circle cx="100" cy="100" r="90" strokeDasharray="4 4" />
            <circle cx="100" cy="100" r="80" />
            <path d="M100 0 L100 200 M0 100 L200 100" />
            <path d="M29 29 L171 171 M29 171 L171 29" />
            <path d="M100 10 L115 85 L190 100 L115 115 L100 190 L85 115 L10 100 L85 85 Z" fill="#1a1a2e" opacity="0.1" />
          </svg>
        </div>

        {/* ===== CONTENT CONTAINER ===== */}
        {/* Adjusted padding to prevent overflow at the bottom */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '45px 80px 40px',
          }}
        >
          {/* ===== TOP LOGOS ROW ===== */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '30px',
              marginBottom: '10px',
            }}
          >
            <img src="/techkriti-logo.png" alt="Techkriti" style={{ height: '45px', objectFit: 'contain' }} crossOrigin="anonymous" />
            <div style={{ width: '1px', height: '30px', background: 'linear-gradient(to bottom, transparent, #c9b86c, transparent)' }} />
            <img src="/iitk-logo.jpg" alt="IIT Kanpur" style={{ height: '45px', objectFit: 'contain' }} crossOrigin="anonymous" />
            <div style={{ width: '1px', height: '30px', background: 'linear-gradient(to bottom, transparent, #c9b86c, transparent)' }} />
            <div style={{
              width: '48px', height: '48px', borderRadius: '50%', background: '#000', padding: '1px', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <img src="/byteforgelogo.jpeg" alt="Byte Forge" style={{ height: '100%', width: '100%', objectFit: 'cover', borderRadius: '50%' }} crossOrigin="anonymous" />
            </div>
          </div>

          {/* ===== MAIN TITLE ===== */}
          <h1
            style={{
              fontSize: '48px',
              fontWeight: 900,
              color: '#1a1a2e',
              margin: '0 0 10px 0',
              letterSpacing: '3px',
              fontFamily: '"Playfair", "Playfair Display", Georgia, serif',
              lineHeight: 1,
              textTransform: 'uppercase',
              textShadow: '2px 2px 0px rgba(201, 184, 108, 0.1)',
            }}
          >
            Certificate of Excellence
          </h1>

          {/* ===== ORNATE DIVIDER ===== */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px', width: '60%' }}>
            <div style={{ flex: 1, height: '2px', background: 'linear-gradient(to right, transparent, #c9b86c)' }} />
            <div style={{ width: '10px', height: '10px', background: '#1a1a2e', transform: 'rotate(45deg)' }} />
            <div style={{ width: '6px', height: '6px', background: '#c9b86c', transform: 'rotate(45deg)' }} />
            <div style={{ width: '10px', height: '10px', background: '#1a1a2e', transform: 'rotate(45deg)' }} />
            <div style={{ flex: 1, height: '2px', background: 'linear-gradient(to left, transparent, #c9b86c)' }} />
          </div>

          {/* ===== ROLE RIBBON ===== */}
          <div
            style={{
              position: 'relative',
              background: '#1a1a2e',
              color: '#c9b86c',
              padding: '6px 30px',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '5px',
              textTransform: 'uppercase',
              marginBottom: '15px',
              fontFamily: 'monospace',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '4px', background: '#c9b86c' }} />
            <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '4px', background: '#c9b86c' }} />
            {role}
          </div>

          {/* ===== PRESENTED TO ===== */}
          <p
            style={{
              fontSize: '12px',
              color: '#555',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              margin: '0 0 5px 0',
              fontWeight: 400,
              fontFamily: '"Playfair", serif',
            }}
          >
            Is hereby proudly presented to
          </p>

          {/* ===== NAME ===== */}
          <h2
            style={{
              fontSize: '56px',
              fontWeight: 700,
              color: '#c9b86c', // Gold text for name
              margin: '0 0 5px 0',
              fontFamily: '"Playfair", "Playfair Display", Georgia, serif',
              fontStyle: 'italic',
              lineHeight: 1.1,
              textShadow: '1px 1px 2px rgba(0,0,0,0.1)',
            }}
          >
            {name}
          </h2>

          {/* ===== NAME UNDERLINE (Intricate) ===== */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '15px', width: '50%' }}>
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, #1a1a2e)' }} />
            <div style={{ width: '30px', height: '3px', background: '#1a1a2e' }} />
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, #1a1a2e)' }} />
          </div>

          {/* ===== DESCRIPTION ===== */}
          <p
            style={{
              fontSize: '14px',
              color: '#333',
              maxWidth: '680px',
              lineHeight: 1.6,
              textAlign: 'center',
              margin: '0 0 10px 0',
              fontFamily: '"Playfair", Georgia, serif',
            }}
          >
            For demonstrating exemplary leadership, unwavering commitment, and outstanding 
            contributions to the success of the <strong style={{ color: '#1a1a2e', fontWeight: 700 }}>Byte Forge</strong> initiative. 
            Your efforts have played a vital role in our collaboration with <strong style={{ color: '#1a1a2e', fontWeight: 700 }}>Techkriti, IIT Kanpur</strong>.
          </p>

          {/* ===== PERSONAL NOTE (WITH EMOTICONS) ===== */}
          {note && (
            <div
              style={{
                fontSize: '18px',
                color: '#c9b86c', // Gold color for the personal note
                fontFamily: '"Playfair", "Playfair Display", Georgia, serif',
                fontStyle: 'italic',
                fontWeight: 600,
                textAlign: 'center',
                maxWidth: '600px',
                margin: '0 0 15px 0',
                background: 'rgba(201, 184, 108, 0.05)',
                padding: '8px 20px',
                borderRadius: '4px',
                border: '1px dashed rgba(201, 184, 108, 0.4)',
              }}
            >
              "{note}"
            </div>
          )}

          {/* ===== BOTTOM SECTION (Signatures & Seal) ===== */}
          {/* Adjusted margins so they don't get cut off at the bottom */}
          <div
            style={{
              marginTop: 'auto',
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              padding: '0 10px',
            }}
          >
            {/* Signature Left - Founder */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '200px' }}>
              <div
                style={{
                  fontFamily: '"Playfair", "Playfair Display", Georgia, serif',
                  fontSize: '28px',
                  fontStyle: 'italic',
                  color: '#1a1a2e',
                  marginBottom: '2px',
                  transform: 'rotate(-2deg)', // Handwritten feel
                  opacity: 0.9,
                }}
              >
                Pavitra Kushwaha
              </div>
              <div style={{ width: '100%', height: '2px', background: '#1a1a2e', marginBottom: '6px' }} />
              <span style={{ fontSize: '9px', color: '#1a1a2e', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'monospace' }}>
                Founder & President
              </span>
              <span style={{ fontSize: '8px', color: '#888', letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: '3px', fontFamily: 'monospace' }}>
                Byte Forge
              </span>
            </div>

            {/* Center - Grand Seal & Credential */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              {/* Grand Seal */}
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #e6d385, #c9b86c, #9c8433)',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  border: '2px solid #fff',
                }}
              >
                <svg style={{ position: 'absolute', inset: -5, zIndex: 1 }} viewBox="0 0 100 100" fill="none">
                  <path d="M50 0 L55 5 L64 2 L67 9 L76 7 L78 15 L87 15 L87 23 L95 25 L93 33 L100 37 L96 45 L100 50 L96 55 L100 63 L93 67 L95 75 L87 77 L87 85 L78 85 L76 93 L67 91 L64 98 L55 95 L50 100 L45 95 L36 98 L33 91 L24 93 L22 85 L13 85 L13 77 L5 75 L7 67 L0 63 L4 55 L0 50 L4 45 L0 37 L7 33 L5 25 L13 23 L13 15 L22 15 L24 7 L33 9 L36 2 L45 5 Z" stroke="#c9b86c" strokeWidth="1" />
                </svg>
                
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    border: '1.5px dashed rgba(255,255,255,0.6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    zIndex: 2,
                  }}
                >
                  <span style={{ fontSize: '8px', fontWeight: 900, letterSpacing: '2px', color: '#fff', textTransform: 'uppercase', fontFamily: '"Playfair", serif', textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>BYTE</span>
                  <div style={{ width: '24px', height: '1px', background: 'rgba(255,255,255,0.5)', margin: '3px 0' }} />
                  <span style={{ fontSize: '8px', fontWeight: 900, letterSpacing: '2px', color: '#fff', textTransform: 'uppercase', fontFamily: '"Playfair", serif', textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>FORGE</span>
                </div>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '2px' }}>
                <div style={{ fontSize: '9px', color: '#666', fontFamily: 'monospace', letterSpacing: '1.5px', fontWeight: 600 }}>
                  ISSUED: MAY 2026
                </div>
                <div style={{ fontSize: '8px', color: '#999', fontFamily: 'monospace', letterSpacing: '1px', marginTop: '1px' }}>
                  ID: {credentialId}
                </div>
              </div>
            </div>

            {/* Signature Right - Techkriti */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '200px' }}>
              <div
                style={{
                  fontFamily: '"Playfair", "Playfair Display", Georgia, serif',
                  fontSize: '28px',
                  fontStyle: 'italic',
                  color: '#1a1a2e',
                  marginBottom: '2px',
                  transform: 'rotate(-2deg)', // Handwritten feel
                  opacity: 0.9,
                }}
              >
                Techkriti '26
              </div>
              <div style={{ width: '100%', height: '2px', background: '#1a1a2e', marginBottom: '6px' }} />
              <span style={{ fontSize: '9px', color: '#1a1a2e', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'monospace' }}>
                Techkriti, IITK
              </span>
              <span style={{ fontSize: '8px', color: '#888', letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: '3px', fontFamily: 'monospace' }}>
                IIT Kanpur
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

export default TeamCertificatePreview;
