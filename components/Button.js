import styles from './Button.module.css';

export default function Button({ children, onClick }) {
  return (
    <button className={styles.animatedButton} onClick={onClick}>
      <span className={styles.buttonText}>{children}</span>
      <span className={styles.buttonGlow}></span>
    </button>
  );
}