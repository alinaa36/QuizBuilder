import React, { FC } from "react";
import styles from "./QuestionBoolean.module.css";

interface BooleanQuestionProps {
  questionId: string;
  value: string;
  onChange: (value: string) => void;
}

const BooleanQuestion: FC<BooleanQuestionProps> = ({
  questionId,
  value,
  onChange,
}) => {
  const options = [
    { value: "true", label: "True" },
    { value: "false", label: "False" },
  ];

  return (
    <div className={styles.formGroup}>
      <label className={styles.formLabel}>Correct Answer *</label>
      <div className={styles.booleanOptions}>
        {options.map((option) => {
          const isSelected = value === option.value;
          const optionClass = [
            styles.radioOption,
            isSelected ? styles.radioOptionSelected : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <label
              key={option.value}
              className={optionClass}
              onClick={() => onChange(option.value)}
            >
              <input
                type="radio"
                name={`question_${questionId}_answer`}
                value={option.value}
                checked={isSelected}
                onChange={() => onChange(option.value)}
                className={styles.radioInput}
              />
              {option.label}
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default BooleanQuestion;
