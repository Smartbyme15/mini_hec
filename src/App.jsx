import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { logoutUser } from './firebase/auth.js';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import DataPage from './pages/DataPage.jsx';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('login');
  const { currentUser, loading } = useAuth();

  const handleLoginSuccess = () => {
    setCurrentPage('dashboard');
  };

  const handleSignupSuccess = () => {
    setCurrentPage('dashboard');
  };

  const handleLogout = async () => {
    await logoutUser();
    setCurrentPage('login');
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Loading Student Portal...</p>
      </div>
    );
  }

  // Auto-redirect to dashboard if user is logged in
  if (currentUser && currentPage === 'login') {
    setCurrentPage('dashboard');
  }

  return (
    <div style={styles.app}>
      {currentPage === 'login' && (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onSwitchToSignup={() => setCurrentPage('signup')}
        />
      )}

      {currentPage === 'signup' && (
        <SignupPage
          onSignupSuccess={handleSignupSuccess}
          onSwitchToLogin={() => setCurrentPage('login')}
        />
      )}

      {currentPage === 'dashboard' && (
        <DashboardPage
          onNavigateToCourses={() => setCurrentPage('courses')}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'courses' && (
        <CoursesPage
          onNavigateToData={() => setCurrentPage('data')}
          onBack={() => setCurrentPage('dashboard')}
        />
      )}

      {currentPage === 'data' && (
        <DataPage
          onBack={() => setCurrentPage('courses')}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '5px solid rgba(255,255,255,0.3)',
    borderTop: '5px solid white',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },
  loadingText: {
    color: 'white',
    fontSize: '18px',
    marginTop: '20px',
    fontWeight: '600'
  }
};

export default App;