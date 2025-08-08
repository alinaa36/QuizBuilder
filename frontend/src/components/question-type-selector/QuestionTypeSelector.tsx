import React from "react";
import styles from "./QuestionTypeSelector.module.css";
import { QUESTION_TYPE, QUESTION_TYPES } from "../../types/question.type";

interface QUESTION_TYPESelectorProps {
  activeType: QUESTION_TYPE;
  onTypeChange: (type: QUESTION_TYPE) => void;
}

interface TypeOption {
  key: QUESTION_TYPE;
  icon: string;
  label: string;
}

const types: TypeOption[] = [
  { key: QUESTION_TYPES.BOOLEAN, icon: "✓", label: "True/False" },
  { key: QUESTION_TYPES.INPUT, icon: "✍️", label: "Text Answer" },
  { key: QUESTION_TYPES.CHECKBOX, icon: "☑", label: "Multiple Choice" },
];

export const QuestionTypeSelector: React.FC<QUESTION_TYPESelectorProps> = ({
  activeType,
  onTypeChange,
}) => {
  return (
    <div className={styles.typeSelector}>
      {types.map((type) => (
        <div
          key={type.key}
          className={`${styles.typeOption} ${
            activeType === type.key ? styles.active : ""
          }`}
          onClick={() => onTypeChange(type.key)}
        >
          <div className={styles.icon}>{type.icon}</div>
          {type.label}
        </div>
      ))}
    </div>
  );
};
