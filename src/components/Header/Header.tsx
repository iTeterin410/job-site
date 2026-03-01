import styles from './Header.module.css';
import logo from '../../assets/logo_hh.svg';
import userLogo from '../../assets/user-circle.svg';
import ellipse from '../../assets/Ellipse.svg';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <div className={styles.logo}>
          <img src={logo} alt="logo" />
          <span>.FrontEnd</span>
        </div>

        <div className={styles.nav}>
          <div className={styles.jobs}>
            <span>Вакансии FE</span>
            <img src={ellipse} alt="dot" className={styles.dot} />
          </div>

          <div className={styles.profile}>
            <img src={userLogo} alt="user" />
            <span>Обо мне</span>
          </div>
        </div>
      </div>
    </header>
  );
}