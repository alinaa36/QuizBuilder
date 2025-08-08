// components/QuestionTypeIcon/QuestionTypeIcon.tsx
import React from "react";
import styles from "./QuestionTypeIcon.module.css";
import { QUESTION_TYPE } from "../../types/question.type";

interface QuestionTypeIconProps {
  type: QUESTION_TYPE;
}

export const QuestionTypeIcon: React.FC<QuestionTypeIconProps> = ({ type }) => {
  const icons = {
    BOOLEAN: "✓",
    INPUT: "✍️",
    CHECKBOX: "☑",
  };

  const labels = {
    BOOLEAN: "True/False",
    INPUT: "Text Answer",
    CHECKBOX: "Multiple Choice",
  };

  return (
    <div className={styles.container}>
      <span>{icons[type]}</span>
      {labels[type]}
    </div>
  );
};
