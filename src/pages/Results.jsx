import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useExam } from '../context/ExamContext';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

function getFeedback(percentage) {
  if (percentage >= 90) return { message: 'Excellent Work!', emoji: '🏆', color: '#10b981' };
  if (percentage >= 70) return { message: 'Great Job!', emoji: '🌟', color: '#3b82f6' };
  if (percentage >= 50) return { message: 'Good Effort!', emoji: '💪', color: '#f59e0b' };
  return { message: 'Keep Practicing!', emoji: '📚', color: '#ef4444' };
}

export default function Results() {
  const { category, unitNumber } = useParams();
  const navigate = useNavigate();
  const { questions, correctQuestions, incorrectQuestions, answers, resetExam } = useExam();

  const total = questions.length;
  const correct = correctQuestions.size;
  const incorrect = incorrectQuestions.size;
  const answered = Object.keys(answers).length;
  const unanswered = total - answered;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  const feedback = getFeedback(percentage);

  const handleRetry = () => {
    if (window.confirm('Reset this exam and try again?')) {
      resetExam();
      navigate(`/${category}/${unitNumber}`);
    }
  };

  return (
    <div className="page results-page">
      <motion.div
        className="results-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="results-header" variants={cardVariants}>
          <span className="feedback-emoji">{feedback.emoji}</span>
          <h1 style={{ color: feedback.color }}>{feedback.message}</h1>
          <p className="results-subtitle">
            Unit {unitNumber.replace('unit', '')} — {category === 'vocabulary' ? 'Vocabulary' : 'Grammar'}
          </p>
        </motion.div>

        <div className="score-circle-wrapper" variants={cardVariants} component={motion.div}>
          <motion.div
            className="score-circle"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
          >
            <span className="score-percentage" style={{ color: feedback.color }}>{percentage}%</span>
            <span className="score-label">Score</span>
          </motion.div>
        </div>

        <div className="stats-grid">
          <motion.div className="stat-card stat-total" variants={cardVariants}>
            <span className="stat-value">{total}</span>
            <span className="stat-label">Total</span>
          </motion.div>
          <motion.div className="stat-card stat-correct" variants={cardVariants}>
            <span className="stat-value">{correct}</span>
            <span className="stat-label">Correct</span>
          </motion.div>
          <motion.div className="stat-card stat-incorrect" variants={cardVariants}>
            <span className="stat-value">{incorrect}</span>
            <span className="stat-label">Incorrect</span>
          </motion.div>
          <motion.div className="stat-card stat-unanswered" variants={cardVariants}>
            <span className="stat-value">{unanswered}</span>
            <span className="stat-label">Unanswered</span>
          </motion.div>
        </div>

        <div className="results-actions">
          <motion.button
            className="btn btn-primary"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleRetry}
          >
            Retry Exam
          </motion.button>
          <motion.button
            className="btn btn-secondary"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(`/${category}`)}
          >
            Back to Units
          </motion.button>
          <motion.button
            className="btn btn-ghost"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/home')}
          >
            Home
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
