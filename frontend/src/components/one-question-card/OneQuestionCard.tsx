import React from 'react';
import styles from './OneQuestionCard.module.css';
import { QuestionTypeIcon } from '../question-type-icon/QuestionTypeIcon';
import { QuestionAnswers } from '../question-answers/QuestionAnswers';
import { Question } from '../../types/quiz.type';

interface QuestionCardProps {
  question: Question;
  index: number;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, index }) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.questionNumber}>
          <span>#{index + 1}</span>
          Question {index + 1}
        </div>
        <QuestionTypeIcon type={question.type} />
      </div>
      
      <div className={styles.content}>
        <div className={styles.text}>
          {question.text}
        </div>
        <QuestionAnswers question={question} />
      </div>
    </div>
  );
};