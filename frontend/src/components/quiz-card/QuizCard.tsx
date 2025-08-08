import React, { useState, MouseEvent } from "react";
import styles from "./QuizCard.module.css";
import Button from "../button/Button";
import { useNavigate } from "react-router-dom";

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
  _count: { questions: number };
}

interface QuizCardProps {
  quiz: Quiz;
  onDelete: (quiz: Quiz) => void;
  onView: (quizId: string) => void;
}

export const QuizCard: React.FC<QuizCardProps> = ({
  quiz,
  onDelete,
  onView,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showDeleteBtn, setShowDeleteBtn] = useState(false);

  const navigate = useNavigate();

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleCardClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    onView(quiz.id);
  };

  const handleDeleteClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onDelete(quiz);
  };

  return (
    <div
      className={styles.quizCard}
      onMouseEnter={() => {
        setIsHovered(true);
        setShowDeleteBtn(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowDeleteBtn(false);
      }}
      onClick={handleCardClick}
    >
      <button
        className={styles.deleteBtn}
        onClick={handleDeleteClick}
        title="Delete quiz"
      >
        ×
      </button>

      <div className={styles.quizCardHeader}>
        <h3 className={styles.quizTitle}>{quiz.title}</h3>
      </div>

      <div className={styles.quizMeta}>
        <div className={styles.quizQuestionCount}>
          <span>📝</span>
          {quiz._count.questions} question
          {quiz._count.questions !== 1 ? "s" : ""}
        </div>
        <div className={styles.quizDate}>
          Created {formatDate(quiz.createdAt)}
        </div>
      </div>

      {quiz.description && (
        <div className={styles.quizDescription}>{quiz.description}</div>
      )}

      <div className={styles.quizActions}>
        <Button
          className={styles.btn}
          onClick={() => navigate(`/quizzes/${quiz.id}`)}
        >
          <span>👁</span>
          View Quiz
        </Button>
      </div>
    </div>
  );
};

export default QuizCard;
