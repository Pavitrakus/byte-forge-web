import { forwardRef } from 'react';

export interface CertificateOptions {
  showLogo: boolean;
  showDate: boolean;
  showSignatures: boolean;
  showBorders: boolean;
  theme: 'minecraft' | 'dark';
}

interface Props {
  name: string;
  credentialId: string;
  options: CertificateOptions;
}

const CertificatePreview = forwardRef<HTMLDivElement, Props>(({ name, credentialId, options }, ref) => {
  const isMC = options.theme === 'minecraft';

  const bgStyle = isMC ? {
    backgroundColor: '#3E2723', // Dirt brown
    border: options.showBorders ? '12px solid #33691E' : 'none', // Grass green
    boxShadow: options.showBorders ? 'inset 0 0 0 4px #4E342E, inset 0 0 0 8px #7CB342' : 'none',
  } : {
    backgroundColor: '#050505',
    border: options.showBorders ? '1px solid #333' : 'none',
  };

  const fontStyle = isMC ? {
    fontFamily: '"Courier New", Courier, monospace', // Fallback for blocky look if no web font
  } : {};

  return (
    <div 
      ref={ref}
      style={{
        ...bgStyle,
        ...fontStyle,
        width: '1000px',
        height: '700px',
        padding: '50px',
        position: 'relative',
        color: isMC ? '#EFEBE9' : '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background Texture/Pattern for Minecraft theme */}
      {isMC && (
        <div style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.05,
          backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)',
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 10px 10px',
          zIndex: 0
        }} />
      )}

      <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {/* Header / Logo */}
        {options.showLogo && (
          <div style={{ marginBottom: '20px' }}>
            <img src="/byteforgelogo.jpeg" alt="ByteForge Logo" style={{ width: '80px', height: '80px', borderRadius: '50%', border: isMC ? '4px solid #33691E' : '1px solid #333', boxShadow: isMC ? '0 0 0 4px #000' : 'none' }} />
          </div>
        )}

        {/* Certificate Title */}
        <h1 style={{ 
          fontSize: isMC ? '2.5rem' : '3rem', 
          fontWeight: isMC ? 'bold' : 'normal',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '15px',
          fontFamily: isMC ? 'inherit' : '"Playfair Display", serif',
          fontStyle: isMC ? 'normal' : 'italic',
          textShadow: isMC ? '4px 4px 0 #000' : 'none'
        }}>
          Certificate of Participation
        </h1>

        <p style={{ fontSize: '1.2rem', marginBottom: '20px', opacity: 0.8 }}>
          This is proudly presented to
        </p>

        {/* Name */}
        <h2 style={{ 
          fontSize: '3.5rem', 
          margin: '0 0 20px 0', 
          color: isMC ? '#FFD54F' : '#00FF41',
          textShadow: isMC ? '4px 4px 0 #000' : 'none',
          borderBottom: isMC ? '4px solid #795548' : '1px solid #333',
          paddingBottom: '10px',
          width: '80%'
        }}>
          {name}
        </h2>

        {/* Description */}
        <p style={{ fontSize: '1.2rem', maxWidth: '800px', lineHeight: 1.5, marginBottom: '40px' }}>
          For actively participating in and contributing to <strong style={{ color: isMC ? '#AEEA00' : '#FFF' }}>Execron 1.0</strong>, the premier community gathering of builders, dreamers, and forged innovators.
        </p>

        {/* Footer info: Date, ID, Signatures */}
        <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', marginTop: 'auto', padding: '0 20px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-end' }}>
            {options.showDate && (
              <p style={{ margin: 0, fontSize: '1.2rem' }}>Date: <span style={{ opacity: 0.8 }}>March 19, 2026</span></p>
            )}
            <p style={{ margin: '10px 0 0 0', fontSize: '1rem', opacity: 0.6, fontFamily: 'monospace' }}>
              Cred ID: {credentialId}
            </p>
          </div>

          {options.showSignatures && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ 
                fontFamily: isMC ? 'inherit' : '"Playfair Display", serif', 
                fontSize: '2rem', 
                fontStyle: 'italic',
                color: isMC ? '#AEEA00' : '#FFF',
                borderBottom: isMC ? '4px solid #795548' : '1px solid #333',
                paddingBottom: '10px',
                marginBottom: '10px',
                width: '200px'
              }}>
                Pavitra Kushwaha
              </div>
              <span style={{ fontSize: '1rem', opacity: 0.8 }}>Founder, Byte Forge</span>
            </div>
          )}

        </div>
      </div>
    </div>
  );
});

export default CertificatePreview;
