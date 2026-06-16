import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useExam } from '../context/ExamContext';
import { useAuth } from '../context/AuthContext';
import storage from '../services/storage';

const categoryInfo = {
  vocabulary: { title: 'Vocabulary', icon: '📖', gradient: 'linear-gradient(135deg, #0d9488 0%, #14b8a6 100%)' },
  grammar: { title: 'Grammar', icon: '✏️', gradient: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)' },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};

export default function Units() {
  const { category } = useParams();
  const navigate = useNavigate();
  const { loadExam, unitCount } = useExam();
  const { user } = useAuth();
  const info = categoryInfo[category] || { title: category, icon: '📘', gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)' };

  const completedExams = user ? storage.getCompletedExams(user.username) : {};

  const handleUnitClick = (unitNum) => {
    loadExam(category, unitNum);
    navigate(`/${category}/unit${unitNum}`);
  };

  const units = Array.from({ length: unitCount }, (_, i) => {
    const num = i + 1;
    const key = `${category}_${num}`;
    const completed = completedExams[key];
    return { num, key, completed };
  });

  return (
    <div className="page units-page">
      <header className="app-header">
        <button className="btn btn-ghost back-btn" onClick={() => navigate('/home')}>
          ← Back
        </button>
        <h1 className="page-title">
          <span className="page-icon">{info.icon}</span> {info.title} Units
        </h1>
        <div />
      </header>

      <motion.div
        className="units-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {units.map(({ num, key, completed }) => (
          <motion.div
            key={num}
            className={`unit-card ${completed ? 'unit-completed' : ''}`}
            variants={cardVariants}
            whileHover={{ scale: 1.04, y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleUnitClick(num)}
          >
            <div className="unit-number">Unit {num}</div>
            {completed && (
              <div className="unit-score">
                {completed.percentage}% ✓
              </div>
            )}
            {!completed && <div className="unit-score pending">Not started</div>}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
