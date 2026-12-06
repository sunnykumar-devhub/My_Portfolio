import React from 'react';
import styles from './BulletList.module.css';

const BulletList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className={styles.list}>
    {items.map((item) => (
      <li key={item} className={styles.item}>
        {item}
      </li>
    ))}
  </ul>
);

export default BulletList;
