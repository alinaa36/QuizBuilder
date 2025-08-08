import React from "react";
import styles from "./AllQuizPage.module.css";
import Button from "../../components/button/Button";
import { useNavigate } from "react-router-dom";
import { useApi } from "../../hooks/useApi";
import { getQuizzes } from "../../api/quiz.api";
import QuizCard, { Quiz } from "../../components/quiz-card/QuizCard";

export const AllQuizPage: React.FC = () => {
  const navigate = useNavigate();

  const {
    data: quizzes,
    loading,
    error,
  } = useApi(getQuizzes, { autoExecute: true });

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.headerTitle}>My Quizzes</h1>
        <p className={styles.headerSubtitle}>
          Manage and organize your quiz collection
        </p>
      </div>

      <div className={styles.headerActions}>
        <div className={styles.headerInfo}>
          <h2 className={styles.quizCount}>{quizzes?.length ?? 0}</h2>
          <p className={styles.lastUpdated}>Last updated: just now</p>
        </div>
        <Button onClick={() => navigate("/create")}>
          <span>+</span>
          New Quiz
        </Button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p>Error loading quizzes</p>}
      {quizzes &&
        quizzes.map((quiz: Quiz) => (
          <QuizCard
            key={quiz.id}
            quiz={quiz}
            onDelete={() => {}}
            onView={() => {}}
          />
        ))}
    </div>
  );
};
