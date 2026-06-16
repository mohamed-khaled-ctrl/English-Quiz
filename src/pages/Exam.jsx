import { useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useExam } from '../context/ExamContext';

export default function Exam() {
  const { category, unitNumber } = useParams();
  const unitNum = parseInt(unitNumber.replace('unit', ''), 10);
  const navigate = useNavigate();
  const {
    questions,
    currentIndex,
    answers,
    correctQuestions,
    incorrectQuestions,
    loadExam,
    selectAnswer,
    goToQuestion,
    completeExam,
    resetExam,
  } = useExam();

  useEffect(() => {
    loadExam(category, unitNum);
  }, [category, unitNum, loadExam]);

  const handleAnswer = useCallback(
    (questionId, selectedIndex, correctIndex) => {
      selectAnswer(questionId, selectedIndex, correctIndex);
    },
    [selectAnswer]
  );

  const handleComplete = useCallback(() => {
    completeExam();
    navigate(`/${category}/${unitNumber}/results`);
  }, [completeExam, navigate, category, unitNumber]);

  const handleReset = useCallback(() => {
    if (window.confirm('Are you sure you want to reset this exam? All progress will be lost.')) {
      resetExam();
    }
  }, [resetExam]);

  const question = questions[currentIndex];

  if (!question) {
    return (
      <div className="page exam-page">
        <div className="exam-empty">
          <p>No questions available for this unit.</p>
          <button className="btn btn-primary" onClick={() => navigate(`/${category}`)}>
            Back to Units
          </button>
        </div>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const totalCount = questions.length;
  const allAnswered = answeredCount === totalCount;

  return (
    <div className="page exam-page">
      <header className="exam-header">
        <button className="btn btn-ghost" onClick={() => navigate(`/${category}`)}>
          ← Units
        </button>
        <h2 className="exam-title">
          Unit {unitNum} — {category === 'vocabulary' ? 'Vocabulary' : 'Grammar'}
        </h2>
        <div className="exam-progress-text">
          {answeredCount}/{totalCount}
        </div>
      </header>

      <div className="exam-layout">
        <aside className="question-nav">
          <h3>Questions</h3>
          <div className="nav-grid">
            {questions.map((q, i) => {
              let navClass = 'nav-item';
              if (correctQuestions.has(q.id)) navClass += ' nav-correct';
              else if (incorrectQuestions.has(q.id)) navClass += ' nav-incorrect';
              if (i === currentIndex) navClass += ' nav-active';

              return (
                <button
                  key={q.id}
                  className={navClass}
                  onClick={() => goToQuestion(i)}
                  title={`Question ${i + 1}`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <div className="nav-legend">
            <span className="legend-item"><span className="legend-dot correct" /> Correct</span>
            <span className="legend-item"><span className="legend-dot incorrect" /> Incorrect</span>
            <span className="legend-item"><span className="legend-dot unanswered" /> Unanswered</span>
          </div>
        </aside>

        <main className="question-area" dir="ltr">
          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              className="question-card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <div className="question-header">
                <span className="question-number">Question {currentIndex + 1}</span>
              </div>

              <p className="question-text">{question.question}</p>

              {question.code && (
                <pre className="question-code">
                  <code>{question.code}</code>
                </pre>
              )}

              <div className="options-list">
                {question.options.map((option, i) => {
                  const answer = answers[question.id];
                  let optionClass = 'option-item';

                  if (answer) {
                    if (i === answer.selected) {
                      optionClass += answer.isCorrect ? ' option-correct' : ' option-incorrect';
                    }
                    if (i === answer.correct && !answer.isCorrect) {
                      optionClass += ' option-correct';
                    }
                    optionClass += ' option-disabled';
                  }

                  return (
                    <button
                      key={i}
                      className={optionClass}
                      onClick={() => !answer && handleAnswer(question.id, i, question.correctAnswer)}
                      disabled={!!answer}
                      dir="ltr"
                    >
                      <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                      <span className="option-text">{option}</span>
                      {answer && i === answer.selected && answer.isCorrect && (
                        <span className="option-badge correct-badge">✓</span>
                      )}
                      {answer && i === answer.selected && !answer.isCorrect && (
                        <span className="option-badge incorrect-badge">✗</span>
                      )}
                      {answer && i === answer.correct && !answer.isCorrect && (
                        <span className="option-badge correct-badge">✓</span>
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {answers[question.id] && (
                  <motion.div
                    className="explanation-box"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h4>Explanation</h4>
                    <p>{question.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>

          <div className="question-actions">
            <button
              className="btn btn-secondary"
              disabled={currentIndex === 0}
              onClick={() => goToQuestion(currentIndex - 1)}
            >
              ← Previous
            </button>

            {currentIndex < totalCount - 1 ? (
              <button
                className="btn btn-primary"
                onClick={() => goToQuestion(currentIndex + 1)}
              >
                Next →
              </button>
            ) : allAnswered ? (
              <button className="btn btn-accent" onClick={handleComplete}>
                View Results →
              </button>
            ) : (
              <button className="btn btn-primary" disabled>
                Answer all questions to finish
              </button>
            )}
          </div>

          <button className="btn btn-danger reset-btn" onClick={handleReset}>
            Reset Exam
          </button>
        </main>
      </div>
    </div>
  );
}
