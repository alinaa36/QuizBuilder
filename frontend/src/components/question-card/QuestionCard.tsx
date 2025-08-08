import React from "react";
import { useState } from "react";
import Button from "../button/Button";
import styles from "./QuestionCard.module.css";
import { Question } from "../../types/question";
import Input from "../input/Input";
import { QuestionTypeSelector } from "../question-type-selector/QuestionTypeSelector";
import { QUESTION_TYPES } from "../../types/question.type";
import BooleanQuestion from "../question-boolean/QuestionBoolean";
import CheckboxQuestion from "../question-checkbox/QuestionCheckbox";

interface QuestionCardProps {
  question: Question;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updatedFields: Partial<Question>) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  onRemove,
  onUpdate,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const renderQuestionOptions = () => {
    switch (question.type) {
      case QUESTION_TYPES.BOOLEAN:
        return (
          <BooleanQuestion
            questionId={question.id}
            value={question.correctAnswer || ""}
            onChange={(value) =>
              onUpdate(question.id, { correctAnswer: value })
            }
          />
        );
      case QUESTION_TYPES.INPUT:
        return (
          <Input
            label="Correct Answer"
            required
            value={question.correctAnswer || ""}
            onChange={(e) =>
              onUpdate(question.id, { correctAnswer: e.target.value })
            }
            placeholder="Enter the correct answer..."
          />
        );
      case QUESTION_TYPES.CHECKBOX:
        return (
          <CheckboxQuestion
            options={question.options || ["", ""]}
            correctAnswers={question.correctAnswers || []}
            onOptionsChange={(options) => onUpdate(question.id, { options })}
            onCorrectAnswersChange={(correctAnswers) =>
              onUpdate(question.id, { correctAnswers })
            }
          />
        );
      default:
        return null;
    }
  };
  return (
    <div
      className={styles.questionCard}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.questionHeader}>
        <div className={styles.questionNumber}>Question {question.id}</div>
        <Button onClick={() => onRemove(question.id)}>
          <span>×</span>
          Remove
        </Button>
      </div>
      <div className={styles.questionContent}>
        <Input
          label="Question Text"
          required
          value={question.text || ""}
          onChange={(e) => onUpdate(question.id, { text: e.target.value })}
          placeholder="Enter your question..."
        />

        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Question Type</label>
          <QuestionTypeSelector
            activeType={question.type}
            onTypeChange={(type) => onUpdate(question.id, { type })}
          />
        </div>

        {renderQuestionOptions()}
      </div>
    </div>
  );
};
