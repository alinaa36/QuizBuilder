import React, { FC, useState, ChangeEvent } from 'react';
import styles from '../../styles/styles.module.css';
import Button from '../button/Button';

interface CheckboxQuestionProps {
  options: string[];
  correctAnswers: number[];
  onOptionsChange: (options: string[]) => void;
  onCorrectAnswersChange: (correctAnswers: number[]) => void;
}

const CheckboxQuestion: FC<CheckboxQuestionProps> = ({
  options,
  correctAnswers,
  onOptionsChange,
  onCorrectAnswersChange,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const addOption = () => {
    onOptionsChange([...options, '']);
  };

  const removeOption = (index: number) => {
    if (options.length <= 2) {
      alert('Multiple choice questions need at least 2 options.');
      return;
    }

    const newOptions = options.filter((_, i) => i !== index);
    const newCorrectAnswers = correctAnswers
      .filter((i) => i !== index)
      .map((i) => (i > index ? i - 1 : i));

    onOptionsChange(newOptions);
    onCorrectAnswersChange(newCorrectAnswers);
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    onOptionsChange(newOptions);
  };

  const toggleCorrectAnswer = (index: number) => {
    const newCorrectAnswers = correctAnswers.includes(index)
      ? correctAnswers.filter((i) => i !== index)
      : [...correctAnswers, index];
    onCorrectAnswersChange(newCorrectAnswers);
  };

  return (
    <div className={styles.formGroup}>
      <label className={styles.formLabel}>Answer Options *</label>
      <div className={styles.optionsList}>
        {options.map((option, index) => {
          const isHovered = hoveredIndex === index;
          const itemClass = isHovered
            ? `${styles.optionItem} ${styles.optionItemHover}`
            : styles.optionItem;

          return (
            <div
              key={index}
              className={itemClass}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <input
                type="checkbox"
                checked={correctAnswers.includes(index)}
                onChange={() => toggleCorrectAnswer(index)}
                className={styles.optionCheckbox}
                title="Mark as correct answer"
              />
              <input
                type="text"
                value={option}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateOption(index, e.target.value)
                }
                placeholder={`Option ${index + 1}...`}
                required
                className={styles.optionInput}
              />
              <Button
                onClick={() => removeOption(index)}
              >
                <span>×</span>
              </Button>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className={styles.addOption}
        onClick={addOption}
        onMouseEnter={(e) => {
          (e.target as HTMLElement).style.borderColor = '#f9a8d4';
          (e.target as HTMLElement).style.background = '#fdf2f8';
          (e.target as HTMLElement).style.color = '#ec4899';
        }}
        onMouseLeave={(e) => {
          (e.target as HTMLElement).style.borderColor = '#e5e7eb';
          (e.target as HTMLElement).style.background = 'transparent';
          (e.target as HTMLElement).style.color = '#6b7280';
        }}
      >
        <span>+</span> Add Another Option
      </button>
    </div>
  );
};

export default CheckboxQuestion;