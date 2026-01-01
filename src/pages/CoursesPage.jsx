import { useAuth } from '../context/AuthContext';

const CoursesPage = ({ onNavigateToData, onBack }) => {
  const { selectedCourses, updateCourses } = useAuth();

  const courses = [
    { id: 'web-dev', name: 'Web Development', instructor: 'Prof. Johnson', duration: '12 weeks', students: 245, color: '#667eea' },
    { id: 'data-science', name: 'Data Science', instructor: 'Dr. Smith', duration: '10 weeks', students: 198, color: '#f093fb' },
    { id: 'mobile-dev', name: 'Mobile App Development', instructor: 'Prof. Lee', duration: '14 weeks', students: 167, color: '#4facfe' },
    { id: 'ai-ml', name: 'AI & Machine Learning', instructor: 'Dr. Chen', duration: '16 weeks', students: 312, color: '#43e97b' },
    { id: 'cloud', name: 'Cloud Computing', instructor: 'Prof. Wilson', duration: '8 weeks', students: 156, color: '#fa709a' },
    { id: 'cybersecurity', name: 'Cybersecurity', instructor: 'Dr. Brown', duration: '10 weeks', students: 189, color: '#feca57' }
  ];

  const handleCourseToggle = (courseId) => {
    const newCourses = selectedCourses.includes(courseId)
      ? selectedCourses.filter(id => id !== courseId)
      : [...selectedCourses, courseId];
    updateCourses(newCourses);
  };

  return (
    <div style={styles.page}>
      <div style={styles.navbar}>
        <button onClick={onBack} style={styles.backBtn}>← Back to Dashboard</button>
        <h1 style={styles.navTitle}>📚 Select Courses</h1>
        <button 
          onClick={onNavigateToData} 
          style={{...styles.nextBtn, opacity: selectedCourses.length === 0 ? 0.5 : 1, cursor: selectedCourses.length === 0 ? 'not-allowed' : 'pointer'}}
          disabled={selectedCourses.length === 0}
        >
          View My Data → ({selectedCourses.length})
        </button>
      </div>

      <div style={styles.content}>
        <h2 style={styles.pageTitle}>🎯 Available Courses</h2>
        <p style={styles.pageSubtitle}>Select courses you want to enroll in (click to toggle)</p>
        <div style={styles.coursesGrid}>
          {courses.map(course => {
            const isSelected = selectedCourses.includes(course.id);
            return (
              <div
                key={course.id}
                onClick={() => handleCourseToggle(course.id)}
                style={{
                  ...styles.courseCard,
                  borderLeft: `6px solid ${course.color}`,
                  background: isSelected ? '#f0fff4' : 'white',
                  transform: 'translateY(0)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                }}
              >
                <div style={styles.courseHeader}>
                  <h3 style={styles.courseName}>{course.name}</h3>
                  <div style={{...styles.checkbox, background: isSelected ? course.color : 'white', borderColor: isSelected ? course.color : '#cbd5e0'}}>
                    {isSelected && <span style={{color: 'white', fontSize: '16px'}}>✓</span>}
                  </div>
                </div>
                <p style={styles.courseInstructor}>👨‍🏫 {course.instructor}</p>
                <p style={styles.courseDuration}>⏱️ Duration: {course.duration}</p>
                <p style={styles.courseStudents}>👥 {course.students} students enrolled</p>
                {isSelected && <div style={{...styles.enrolledBadge, background: course.color}}>✅ Enrolled</div>}
              </div>
            );
          })}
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
  nextBtn: {
    padding: '10px 20px',
    background: '#48bb78',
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
  coursesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '25px'
  },
  courseCard: {
    background: 'white',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  courseHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  courseName: {
    fontSize: '20px',
    color: '#2d3748',
    margin: 0,
    fontWeight: '600'
  },
  checkbox: {
    width: '28px',
    height: '28px',
    border: '2px solid #cbd5e0',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease'
  },
  courseInstructor: {
    color: '#4a5568',
    fontSize: '15px',
    margin: '8px 0'
  },
  courseDuration: {
    color: '#718096',
    fontSize: '14px',
    margin: '8px 0'
  },
  courseStudents: {
    color: '#718096',
    fontSize: '14px',
    margin: '8px 0'
  },
  enrolledBadge: {
    display: 'inline-block',
    padding: '6px 14px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '13px',
    fontWeight: '600',
    marginTop: '10px'
  }
};

export default CoursesPage;