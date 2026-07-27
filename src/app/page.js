"use client";

import Image from 'next/image';

export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f1f5f9',
      // Fondo claro con textura sutil y destello suave en el centro
      backgroundImage: `
        radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 1) 0%, rgba(241, 245, 249, 0.8) 100%),
        radial-gradient(circle at 20% 20%, rgba(229, 35, 32, 0.04) 0%, transparent 40%),
        linear-gradient(rgba(15, 23, 42, 0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(15, 23, 42, 0.02) 1px, transparent 1px)
      `,
      backgroundSize: '100% 100%, 100% 100%, 28px 28px, 28px 28px',
      padding: '24px',
      overflow: 'hidden',
      position: 'relative'
    }}>
      
      {/* Resplandor cálido muy sutil en el fondo */}
      <div style={{
        position: 'absolute', top: '25%', left: '20%', width: '380px', height: '380px',
        background: 'rgba(229, 35, 32, 0.05)', borderRadius: '50%', filter: 'blur(90px)', pointerEvents: 'none'
      }} />

      {/* Contenedor Flotante con Sombras Multicapa (Mantiene fondo claro sin verse plano) */}
      <div style={{
        backgroundColor: '#ffffff',
        padding: '55px 45px',
        borderRadius: '28px',
        // Sombras compuestas que separan la tarjeta del fondo de forma elegante
        boxShadow: `
          0 4px 6px -1px rgba(15, 23, 42, 0.02),
          0 20px 40px -15px rgba(15, 23, 42, 0.07),
          0 10px 15px -3px rgba(229, 35, 32, 0.03)
        `,
        border: '1px solid rgba(226, 232, 240, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        maxWidth: '500px',
        textAlign: 'center',
        position: 'relative'
      }}>

        {/* Logo Bennu */}
        <div style={{ marginBottom: '32px', width: '100%', maxWidth: '360px' }}>
          <Image 
            src="/imagenes/bennu-logo.webp"
            alt="BENNU DESARROLLOS"
            width={360}
            height={180}
            priority
            style={{ 
              objectFit: 'contain',
              filter: 'drop-shadow(0px 4px 8px rgba(15, 23, 42, 0.03))'
            }}
          />
        </div>

        {/* Separador estilizado en el rojo corporativo exacto */}
        <div style={{ position: 'relative', width: '60px', height: '4px', backgroundColor: '#e52320', marginBottom: '35px', borderRadius: '99px' }} />
        
        {/* Tipografía manteniendo colores originales de la marca */}
        <div>
          <h1 style={{
            fontSize: 'clamp(32px, 7.5vw, 48px)', 
            color: '#0f172a', 
            fontFamily: 'var(--font-bennu), sans-serif', 
            fontWeight: '800', 
            margin: '0', 
            letterSpacing: '0.5px', 
            lineHeight: '1.15'
          }}>
            ¡Bienvenido!
          </h1>
          
          <p style={{
            fontSize: 'clamp(12px, 3.5vw, 13px)', 
            color: '#64748b', 
            fontFamily: 'var(--font-bennu), sans-serif', 
            marginTop: '14px', 
            letterSpacing: '6px', 
            textTransform: 'uppercase', 
            fontWeight: '600'
          }}>
            Sitio en construcción
          </p>
        </div>

      </div>

      <style jsx global>{`
        body { margin: 0; padding: 0; background-color: #f1f5f9 !important; }
      `}</style>
    </main>
  );
}