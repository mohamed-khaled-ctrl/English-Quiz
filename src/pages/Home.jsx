import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useExam } from '../context/ExamContext';

const categories = [
  {
    id: 'vocabulary',
    title: 'Vocabulary',
    description: 'Master English vocabulary with themed units covering everyday topics',
    icon: '📚',
    gradient: 'linear-gradient(135deg, #0d9488 0%, #14b8a6 100%)',
    
  },
  {
    id: 'grammar',
    title: 'Grammar',
    description: 'Strengthen your grammar skills from tenses to complex structures',
    icon: '📝',
    gradient: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Home() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { setCategory, resetAllProgress } = useExam();

  const handleCategorySelect = (cat) => {
    setCategory(cat);
    navigate(`/${cat}`);
  };

  const handleResetAll = () => {
    if (window.confirm('Are you sure you want to reset ALL exam progress? This cannot be undone.')) {
      resetAllProgress();
    }
  };

  return (
    <div className="page home-page">
      <header className="app-header">
        <h1 className="app-logo">English Exams</h1>
        <div className="header-right">
          <span className="user-greeting">Hello, {user?.username}</span>
          <button className="btn btn-ghost" onClick={handleResetAll}>Reset Progress</button>
          <button className="btn btn-ghost" onClick={logout}>Logout</button>
        </div>
      </header>

      <main className="home-main">
        <motion.div
          className="category-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.id}
              className="category-card"
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -6 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleCategorySelect(cat.id)}
              style={{ cursor: 'pointer' }}
            >
              <div
                className="card-accent"
                style={
                  cat.image
                    ? { backgroundImage: `url(${cat.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }
                    : { background: cat.gradient }
                }
              />
              <div className="card-body">
                <span className="card-icon">{cat.icon}</span>
                <h2>{cat.title}</h2>
                <p>{cat.description}</p>
                <span className="card-arrow">→</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
