export default function MirrorManPage() {
  return (
    <main style={{ 
      backgroundColor: '#000000', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      color: 'white',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <div style={{
        width: '8rem',
        height: '8rem',
        backgroundColor: 'white',
        marginBottom: '4rem',
      }} />

      <h1 style={{
        fontSize: 'clamp(3rem, 10vw, 8rem)',
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: '0.15em',
        lineHeight: '1',
        margin: '0 0 2rem 0',
        fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
      }}>
        Mirror Man
      </h1>

      <p style={{
        color: '#a1a1aa',
        maxWidth: '36rem',
        fontSize: '1.125rem',
        lineHeight: '1.6',
        margin: '0 0 4rem 0',
        fontWeight: '300',
      }}>
        A stark, high-impact psychological thriller that blurs the line between reality and reflection. Experience the next generation of cinematic storytelling in a world where every Choice has a cost.
      </p>

      <p style={{
        fontSize: '0.875rem',
        textTransform: 'uppercase',
        letterSpacing: '0.2em',
        fontWeight: '600',
        color: 'white',
      }}>
        Coming 2028 to PS5
      </p>
    </main>
  );
}