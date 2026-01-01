import { useAuth } from '../context/AuthContext';
import { logoutUser } from '../firebase/auth';

const DashboardPage = ({ onNavigateToCourses, onLogout }) => {
  const { currentUser } = useAuth();

  const cards = [
    { id: 1, title: 'My Courses', icon: '📚', description: 'View and manage your enrolled courses', color: '#667eea', action: onNavigateToCourses },
    { id: 2, title: 'Assignments', icon: '📝', description: 'Check your pending assignments', color: '#f093fb', action: null },
    { id: 3, title: 'Grades', icon: '🎯', description: 'View your academic performance', color: '#4facfe', action: null },
    { id: 4, title: 'Schedule', icon: '📅', description: 'Check your class schedule', color: '#43e97b', action: null },
    { id: 5, title: 'Library', icon: '📖', description: 'Access digital resources', color: '#fa709a', action: null },
    { id: 6, title: 'Profile', icon: '👤', description: 'Manage your profile settings', color: '#feca57', action: null }
  ];

  return (
    <div style={styles.page}>
      <div style={styles.navbar}>
        <h1 style={styles.navTitle}>🎓 Student Portal</h1>
        <div style={styles.navRight}>
          <span style={styles.userName}>Hello, {currentUser?.displayName || 'Student'}! 👋</span>
          <button onClick={onLogout} style={styles.logoutBtn}>🚪 Logout</button>
        </div>
      </div>

      <div style={styles.content}>
        <h2 style={styles.pageTitle}>📊 Dashboard</h2>
        <p style={styles.pageSubtitle}>Welcome to your personalized learning hub</p>
        <div style={styles.cardsGrid}>
          {cards.map(card => (
            <div
              key={card.id}
              onClick={card.action}
              style={{
                ...styles.card,
                borderTop: `4px solid ${card.color}`,
                cursor: card.action ? 'pointer' : 'default',
                transform: 'translateY(0)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (card.action) {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
              }}
            >
              <div style={styles.cardIcon}>{card.icon}</div>
              <h3 style={styles.cardTitle}>{card.title}</h3>
              <p style={styles.cardDescription}>{card.description}</p>
              {card.action && <div style={{...styles.cardBadge, background: card.color}}>Click to explore →</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f7fafc'
  },
  navbar: {
    background: 'white',
    padding: '20px 40px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px'
  },
  navTitle: {
    margin: 0,
    fontSize: '24px',
    color: '#2d3748',
    fontWeight: '700'
  },
  navRight: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  userName: {
    color: '#4a5568',
    fontSize: '16px',
    fontWeight: '500'
  },
  logoutBtn: {
    padding: '10px 20px',
    background: '#f56565',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease'
  },
  content: {
    padding: '40px',
    maxWidth: '1400px',
    margin: '0 auto'
  },
  pageTitle: {
    fontSize: '32px',
    color: '#2d3748',
    marginBottom: '10px',
    fontWeight: '700'
  },
  pageSubtitle: {
    fontSize: '16px',
    color: '#718096',
    marginBottom: '30px'
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '25px'
  },
  card: {
    background: 'white',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease'
  },
  cardIcon: {
    fontSize: '48px',
    marginBottom: '15px'
  },
  cardTitle: {
    fontSize: '20px',
    color: '#2d3748',
    marginBottom: '10px',
    fontWeight: '600'
  },
  cardDescription: {
    color: '#718096',
    fontSize: '14px',
    lineHeight: '1.6',
    marginBottom: '15px'
  },
  cardBadge: {
    display: 'inline-block',
    padding: '6px 12px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '12px',
    fontWeight: '600'
  }
};

export default DashboardPage;