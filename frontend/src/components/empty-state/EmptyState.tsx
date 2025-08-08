import React from "react";
import styles from "./EmptyState.module.css";

const EmptyState: React.FC = () => (
  <div className={styles.emptyState}>
    <div className={styles.emptyIcon}>📝</div>
    <div className={styles.emptyTitle}>No questions yet</div>
    <p>Start building your quiz by adding your first question</p>
  </div>
);

export default EmptyState;
