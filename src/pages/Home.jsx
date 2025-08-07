import GoogleLoginBtn from '../components/GoogleLoginBtn';

function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🚀 Welcome to Vite OAuth App</h1>
        <p style={styles.subtitle}>Sign in with your Google account to continue</p>
        <div style={styles.buttonContainer}>
          <GoogleLoginBtn />
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: '100vh',
    width: '100%',
    background: 'linear-gradient(135deg, #f5f7fa, #c3cfe2)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    background: '#fff',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    width: '100%',
    maxWidth: '400px',
  },
  title: {
    marginBottom: '16px',
    color: '#333',
    fontSize: '24px',
  },
  subtitle: {
    marginBottom: '32px',
    color: '#666',
    fontSize: '16px',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'center',
  },
};

export default Home;
