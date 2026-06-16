import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import storage from '../services/storage';
import { getQuestions } from '../services/dataLoader';
import { useAuth } from './AuthContext';

const ExamContext = createContext(null);

const UNIT_COUNT = 12;

export function ExamProvider({ children }) {
  const { user } = useAuth();

  const [category, setCategory] = useState(() => storage.get('selectedCategory') || null);
  const [unit, setUnit] = useState(() => storage.get('selectedUnit') || null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [correctQuestions, setCorrectQuestions] = useState(new Set());
  const [incorrectQuestions, setIncorrectQuestions] = useState(new Set());
  const [examCompleted, setExamCompleted] = useState(false);

  const persistProgress = useCallback(() => {
    if (!user || !category || !unit) return;
    storage.saveExamProgress(user.username, category, unit, {
      currentIndex,
      answers,
      correctQuestions: [...correctQuestions],
      incorrectQuestions: [...incorrectQuestions],
      examCompleted,
    });
  }, [user, category, unit, currentIndex, answers, correctQuestions, incorrectQuestions, examCompleted]);

  useEffect(() => {
    if (category) storage.set('selectedCategory', category);
  }, [category]);

  useEffect(() => {
    if (unit) storage.set('selectedUnit', unit);
  }, [unit]);

  useEffect(() => {
    persistProgress();
  }, [persistProgress]);

  const loadExam = useCallback((cat, unitNum) => {
    setCategory(cat);
    setUnit(unitNum);

    const saved = user ? storage.getExamProgress(user.username, cat, unitNum) : null;
    const qs = getQuestions(cat, unitNum);
    setQuestions(qs);

    if (saved) {
      setCurrentIndex(saved.currentIndex || 0);
      setAnswers(saved.answers || {});
      setCorrectQuestions(new Set(saved.correctQuestions || []));
      setIncorrectQuestions(new Set(saved.incorrectQuestions || []));
      setExamCompleted(saved.examCompleted || false);
    } else {
      setCurrentIndex(0);
      setAnswers({});
      setCorrectQuestions(new Set());
      setIncorrectQuestions(new Set());
      setExamCompleted(false);
    }
  }, [user]);

  const selectAnswer = useCallback((questionId, selectedIndex, correctIndex) => {
    const isCorrect = selectedIndex === correctIndex;
    const newAnswers = { ...answers, [questionId]: { selected: selectedIndex, correct: correctIndex, isCorrect } };
    setAnswers(newAnswers);

    if (isCorrect) {
      setCorrectQuestions((prev) => new Set([...prev, questionId]));
      setIncorrectQuestions((prev) => {
        const next = new Set(prev);
        next.delete(questionId);
        return next;
      });
    } else {
      setIncorrectQuestions((prev) => new Set([...prev, questionId]));
      setCorrectQuestions((prev) => {
        const next = new Set(prev);
        next.delete(questionId);
        return next;
      });
    }

    return isCorrect;
  }, [answers]);

  const goToQuestion = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  const completeExam = useCallback(() => {
    setExamCompleted(true);
    if (user && category && unit) {
      const total = questions.length;
      const correct = correctQuestions.size;
      const incorrect = incorrectQuestions.size;
      const unanswered = total - correct - incorrect;
      const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

      storage.markExamCompleted(user.username, category, unit, {
        total,
        correct,
        incorrect,
        unanswered,
        percentage,
        completedAt: new Date().toISOString(),
      });
    }
  }, [user, category, unit, questions.length, correctQuestions, incorrectQuestions]);

  const resetExam = useCallback(() => {
    if (user && category && unit) {
      storage.resetExamProgress(user.username, category, unit);
    }
    setCurrentIndex(0);
    setAnswers({});
    setCorrectQuestions(new Set());
    setIncorrectQuestions(new Set());
    setExamCompleted(false);
  }, [user, category, unit]);

  const resetAllProgress = useCallback(() => {
    if (user) {
      storage.resetAllExamProgress(user.username);
    }
    setCategory(null);
    setUnit(null);
    setQuestions([]);
    setCurrentIndex(0);
    setAnswers({});
    setCorrectQuestions(new Set());
    setIncorrectQuestions(new Set());
    setExamCompleted(false);
    storage.remove('selectedCategory');
    storage.remove('selectedUnit');
  }, [user]);

  return (
    <ExamContext.Provider
      value={{
        category,
        unit,
        unitCount: UNIT_COUNT,
        questions,
        currentIndex,
        answers,
        correctQuestions,
        incorrectQuestions,
        examCompleted,
        loadExam,
        selectAnswer,
        goToQuestion,
        completeExam,
        resetExam,
        resetAllProgress,
        setCategory,
        setUnit,
      }}
    >
      {children}
    </ExamContext.Provider>
  );
}

export function useExam() {
  const context = useContext(ExamContext);
  if (!context) throw new Error('useExam must be used within ExamProvider');
  return context;
}
