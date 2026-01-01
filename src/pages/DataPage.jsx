import { useAuth } from '../context/AuthContext';

const DataPage = ({ onBack, onLogout }) => {
  const { selectedCourses, currentUser } = useAuth();

  const allCourses = {
    'web-dev': { name: 'Web Development', progress: 65, grade: 'A-', assignments: 8, nextClass: 'Mon, 10:00 AM' },
    'data-science': { name: 'Data Science', progress: 45, grade: 'B+', assignments: 6, nextClass: 'Tue, 2:00 PM' },
    'mobile-dev': { name: 'Mobile App Development', progress: 80, grade: 'A', assignments: 10, nextClass: 'Wed, 11:00 AM' },
    'ai-ml': { name: 'AI & Machine Learning', progress: 30, grade: 'B', assignments: 4, nextClass: 'Thu, 3:00 PM' },
    'cloud': { name: 'Cloud Computing', progress: 90, grade: 'A+', assignments: 12, nextClass: 'Fri, 9:00 AM' },
    'cybersecurity': { name: 'Cybersecurity', progress: 55, grade: 'B+', assignments: 7, nextClass: 'Mon, 1:00 PM' }
  };

  const enrolledData = selectedCourses.map(id => ({id, ...allCourses[id]}));
  const avgProgress = enrolledData.length > 0 ? Math.round(enrolledData.reduce((sum, c) => sum + c.progress, 0) / enrolledData.length) : 0;

  return (
    <div style={styles.page}>
      <div style={styles.navbar}>
        <button onClick={onBack} style={styles.backBtn}>← Back to Courses</button>
        <h1 style={styles.navTitle}>📈 My Course Data</h1>
        <button onClick={onLogout} style={styles.logoutBtn}>🚪 Logout</button>
      </div>

      <div style={styles.content}>
        <div style={styles.statsBar}>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>📚</div>
            <h4 style={styles.statNumber}>{selectedCourses.length}</h4>
            <p style={styles.statLabel}>Enrolled Courses</p>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>📝</div>
            <h4 style={styles.statNumber}>{enrolledData.reduce((sum, c) => sum + c.assignments, 0)}</h4>
            <p style={styles.statLabel}>Total Assignments</p>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>📊</div>
            <h4 style={styles.statNumber}>{avgProgress}%</h4>
            <p style={styles.statLabel}>Average Progress</p>
          </div>
        </div>

        <h2 style={styles.pageTitle}>📋 Course Details</h2>
        {enrolledData.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📚</div>
            <h3 style={styles.emptyTitle}>No Courses Enrolled Yet</h3>
            <p style={styles.emptyText}>Go back and select some courses to get started!</p>
            <button onClick={onBack} style={styles.emptyButton}>Browse Courses</button>
          </div>
        ) : (
          <div style={styles.dataGrid}>
            {enrolledData.map(course => (
              <div key={course.id} style={styles.dataCard}>
                <h3 style={styles.dataCardTitle}>{course.name}</h3>
                <div style={styles.dataRow}>
                  <span style={styles.dataLabel}>Progress:</span>
                  <div style={styles.progressBar}>
                    <div style={{...styles.progressFill, width: `${course.progress}%`}}></div>
                  </div>
                  <span style={styles.progressText}>{course.progress}%</span>
                </div>
                <div style={styles.dataRow}>
                  <span style={styles.dataLabel}>Grade:</span>
                  <span style={styles.gradeBadge}>{course.grade}</span>
                </div>
                <div style={styles.dataRow}>
                  <span style={styles.dataLabel}>Assignments:</span>
                  <span style={styles.dataValue}>{course.assignments} completed</span>
                </div>
                <div style={styles.dataRow}>
                  <span style={styles.dataLabel}>Next Class:</span>
                  <span style={styles.dataValue}>🕐 {course.nextClass}</span>
                </div>
              </div>
            ))}
          </div>
        )}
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
  backBtn: {
    padding: '10px 20px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease'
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
  statsBar: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '40px'
  },
  statCard: {
    background: 'white',
    padding: '25px',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
  },
  statIcon: {
    fontSize: '36px',
    marginBottom: '10px'
  },
  statNumber: {
    fontSize: '36px',
    color: '#667eea',
    margin: '10px 0',
    fontWeight: '700'
  },
  statLabel: {
    color: '#718096',
    fontSize: '14px',
    margin: 0
  },
  pageTitle: {
    fontSize: '32px',
    color: '#2d3748',
    marginBottom: '30px',
    fontWeight: '700'
  },
  dataGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '25px'
  },
  dataCard: {
    background: 'white',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
  },
  dataCardTitle: {
    fontSize: '20px',
    color: '#2d3748',
    marginBottom: '20px',
    fontWeight: '600',
    borderBottom: '2px solid #e2e8f0',
    paddingBottom: '10px'
  },
  dataRow: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '15px',
    gap: '10px'
  },
  dataLabel: {
    color: '#4a5568',
    fontWeight: '600',
    fontSize: '14px',
    minWidth: '100px'
  },
  progressBar: {
    flex: 1,
    height: '12px',
    background: '#e2e8f0',
    borderRadius: '6px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
    transition: 'width 0.5s ease',
    borderRadius: '6px'
  },
  progressText: {
    color: '#4a5568',
    fontSize: '14px',
    fontWeight: '600',
    minWidth: '45px'
  },
  gradeBadge: {
    background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
    color: 'white',
    padding: '8px 18px',
    borderRadius: '20px',
    fontWeight: '600',
    fontSize: '14px',
    boxShadow: '0 2px 8px rgba(72,187,120,0.3)'
  },
  dataValue: {
    color: '#4a5568',
    fontSize: '14px'
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 20px',
    background: 'white',
    borderRadius: '15px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
  },
  emptyIcon: {
    fontSize: '80px',
    marginBottom: '20px'
  },
  emptyTitle: {
    fontSize: '24px',
    color: '#2d3748',
    margin: '0 0 10px 0',
    fontWeight: '600'
  },
  emptyText: {
    color: '#718096',
    fontSize: '16px',
    marginBottom: '30px'
  },
  emptyButton: {
    padding: '12px 30px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(102,126,234,0.4)'
  }
};

export default DataPage;