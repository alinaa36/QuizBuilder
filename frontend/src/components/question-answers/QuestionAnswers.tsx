// components/QuestionAnswers/QuestionAnswers.tsx
import React from "react";
import styles from "./QuestionAnswers.module.css";
import { Question } from "../../types/quiz.type";

interface QuestionAnswersProps {
  question: Question;
}

const BooleanAnswer: React.FC<{ question: Question }> = ({ question }) => (
  <div className={styles.answerSection}>
    <span className={styles.answerLabel}>Correct Answer:</span>
    <div className={styles.booleanOptions}>
      {question.options.map((option) => {
        const isCorrect = question.correct.includes(option.value);
        const optionStyles = `${styles.booleanOption} ${
          isCorrect ? styles.booleanOptionCorrect : ""
        }`;

        return (
          <div key={option.id} className={optionStyles}>
            <input
              type="radio"
              checked={isCorrect}
              readOnly
              className={styles.radioInput}
            />
            <span>{option.label}</span>
            {isCorrect && (
              <span className={styles.correctIndicator}>✓ Correct</span>
            )}
          </div>
        );
      })}
    </div>
  </div>
);

const InputAnswer: React.FC<{ question: Question }> = ({ question }) => (
  <div className={styles.answerSection}>
    <span className={styles.answerLabel}>Correct Answer:</span>
    <input
      type="text"
      value={question.correct.join(", ")}
      readOnly
      className={styles.inputAnswer}
    />
  </div>
);

const CheckboxAnswer: React.FC<{ question: Question }> = ({ question }) => (
  <div className={styles.answerSection}>
    <span className={styles.answerLabel}>Answer Options:</span>
    <div className={styles.optionsList}>
      {question.options.map((option) => {
        const isCorrect = question.correct.includes(option.value);
        const optionStyles = `${styles.optionItem} ${
          isCorrect ? styles.optionItemCorrect : styles.optionItemIncorrect
        }`;

        return (
          <div key={option.id} className={optionStyles}>
            <input
              type="checkbox"
              checked={isCorrect}
              readOnly
              className={styles.optionCheckbox}
            />
            <span className={styles.optionText}>{option.label}</span>
            {isCorrect && (
              <span className={styles.correctIndicator}>✓ Correct</span>
            )}
          </div>
        );
      })}
    </div>
  </div>
);

export const QuestionAnswers: React.FC<QuestionAnswersProps> = ({
  question,
}) => {
  switch (question.type) {
    case "BOOLEAN":
      return <BooleanAnswer question={question} />;
    case "INPUT":
      return <InputAnswer question={question} />;
    case "CHECKBOX":
      return <CheckboxAnswer question={question} />;
    default:
      return null;
  }
};
