// pages/QuizDetail/QuizDetail.tsx
import React, { useEffect, useState } from "react";
import { useApi } from "../../hooks/useApi";
import styles from "./OneQuizPage.module.css";
import { QuizDetail as QuizDetailType } from "../../types/quiz.type";
import { getQuizById } from "../../api/quiz.api";
import { QuestionCard } from "../../components/one-question-card/OneQuestionCard";
import { useParams } from "react-router-dom";

interface QuizDetailProps {
  quizId?: string;
}

export const OneQuizPage: React.FC<QuizDetailProps> = () => {
  const { id } = useParams<{ id: string }>();

  const {
    data: quiz,
    loading,
    error,
    execute,
  } = useApi<QuizDetailType>(getQuizById, {
    autoExecute: false,
  });

  useEffect(() => {
    execute({id});
  }, [id]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("uk-UA", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!quiz) {
    return <div className={styles.container}></div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>{quiz.title}</h1>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span>📝</span>
            {quiz.questions.length} question
            {quiz.questions.length !== 1 ? "s" : ""}
          </div>
          <div className={styles.metaItem}>
            <span>📅</span>
            Created {formatDate(quiz.createdAt)}
          </div>
        </div>
      </div>
      <div className={styles.questionsContainer}>
        <div className={styles.questionsHeader}>
          <h2 className={styles.questionsTitle}>Questions</h2>
          <div className={styles.questionsCount}>
            {quiz.questions.length} total
          </div>
        </div>

        {quiz.questions.map((question, index) => (
          <QuestionCard key={question.id} question={question} index={index} />
        ))}
      </div>
    </div>
  );
};
