import React, { useState } from "react";
import Input from "../../components/input/Input";
import ProgressBar from "../../components/progres-bar/ProgresBar";
import styles from "./CreateQuizPage.module.css";
import Button from "../../components/button/Button";
import EmptyState from "../../components/empty-state/EmptyState";
import { QUESTION_TYPES } from "../../types/question.type";
import { Question } from "../../types/question";
import { QuestionCard } from "../../components/question-card/QuestionCard";
import { useApi } from "../../hooks/useApi";
import { createQuiz } from "../../api/quiz.api";

export const CreateQuizPage: React.FC = () => {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [nextId, setNextId] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { execute: createQuizExecute, loading } = useApi(createQuiz, { autoExecute: false });

  const addQuestion = () => {
    const newQuestion: Question = {
      id: String(nextId),
      text: "",
      type: QUESTION_TYPES.BOOLEAN,
      correctAnswer: "",
      options: ["Так", "Ні"],
      correctAnswers: [],
    };
    setQuestions([...questions, newQuestion]);
    setNextId(nextId + 1);
  };

  const removeQuestion = (id: string) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    setQuestions(
      questions.map((q) => (q.id === id ? { ...q, ...updates } : q))
    );
  };

  const calculateProgress = () => {
    let progress = 0;
    let text = "Step 1: Add quiz title and questions";

    if (title.trim()) progress += 25;
    if (questions.length > 0) progress += 25;

    const filledQuestions = questions.filter((q) => q.text.trim()).length;
    if (filledQuestions > 0) progress += 25;
    if (filledQuestions === questions.length && questions.length > 0)
      progress += 25;

    if (progress === 100) {
      text = "Ready to create your quiz!";
    } else if (progress >= 75) {
      text = "Almost done! Fill in remaining questions";
    } else if (progress >= 50) {
      text = "Great progress! Keep adding questions";
    }

    return { progress, text };
  };

  const canSubmit = title.trim() && questions.length > 0;
  const { progress, text } = calculateProgress();

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (!canSubmit) {
      alert("Please add at least one question to your quiz.");
      return;
    }

    setIsSubmitting(true);

    // Форматуємо питання у потрібний API формат
    const formattedQuestions = questions.map((q) => ({
      text: q.text,
      type: q.type,
      correct:
        q.type === QUESTION_TYPES.CHECKBOX
          ? q.correctAnswers.map((i) => String(q.options[i])) // масив правильних значень
          : [q.correctAnswer],
      options:
        q.type === QUESTION_TYPES.INPUT
          ? []
          : q.options.map((opt) => ({ label: opt, value: opt })),
    }));

    const quizData = {
      title,
      questions: formattedQuestions,
    };

    try {
      await createQuizExecute({ method: "POST", body: quizData });
      alert("Quiz created successfully! 🎉");
      setTitle("");
      setQuestions([]);
      setNextId(1);
    } catch (err) {
      alert("Failed to create quiz");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.headerTitle}>Create Quiz</h1>
        <p className={styles.headerSubtitle}>
          Build an engaging quiz with different question types
        </p>
      </div>

      <ProgressBar progress={progress} text={text} />

      <div>
        <div className={styles.formSection}>
          <Input
            label="Quiz Title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., JavaScript Fundamentals Quiz"
          />
        </div>
      </div>

      <div className={styles.formSection}>
        <div className={styles.questionsHeader}>
          <h2 className={styles.questionsTitle}>Questions</h2>
          <Button onClick={addQuestion}>
            <span>+</span>
            Add Question
          </Button>
        </div>

        {questions.length === 0 ? (
          <EmptyState />
        ) : (
          questions.map((question) => (
            <QuestionCard
              key={question.id}
              question={question}
              onUpdate={updateQuestion}
              onRemove={removeQuestion}
            />
          ))
        )}
      </div>

      <div className={styles.submitSection}>
        <button
          disabled={isSubmitting || !canSubmit || loading}
          onClick={handleSubmit}
          type="button"
        >
          {isSubmitting || loading ? "Creating Quiz..." : "Create Quiz"}
        </button>
        <p className={styles.submitText}>
          {canSubmit
            ? "Your quiz is ready to be created!"
            : "Add at least one question to create your quiz"}
        </p>
      </div>
    </div>
  );
};
