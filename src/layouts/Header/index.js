import React from 'react';
import styles from './header.scss';
import i18n from '../../utils/i18n';

const Header = () => (
  <header className={styles.header}>
    <nav>
      <ul className={styles.row}>
        <li className={styles.title}>{i18n.home}</li>
        <li className={styles.spacer} />
        <li className={styles.link}>MIT · Offline</li>
      </ul>
    </nav>
  </header>
);

export default Header;
