'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import styles from '@/components/client/MobileNav.module.css';

const NAV_LINKS = [
  { href: '#about', label: '소개' },
  { href: '#skills', label: '기술 스택' },
  { href: '#experience', label: '경력' },
  { href: '#projects', label: '프로젝트' },
  { href: '#contact', label: '연락처' },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const overlay = isOpen && (
    <div className={styles.backdrop} onClick={() => setIsOpen(false)}>
      <nav className={styles.panel} onClick={(e) => e.stopPropagation()}>
        {NAV_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={styles.navLink}
            onClick={() => setIsOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );

  return (
    <>
      <button
        type="button"
        className={styles.menuButton}
        aria-label={isOpen ? '메뉴 닫기' : '메뉴 열기'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className={`${styles.bar} ${isOpen ? styles.barOpen : ''}`} />
        <span className={`${styles.bar} ${isOpen ? styles.barOpen : ''}`} />
        <span className={`${styles.bar} ${isOpen ? styles.barOpen : ''}`} />
      </button>

      {/* position:fixed 오버레이를 헤더(backdrop-filter로 인해 새 containing
          block이 되는) 바깥, document.body에 직접 붙여서 뷰포트 기준으로
          꽉 차게 렌더링한다. */}
      {mounted && createPortal(overlay, document.body)}
    </>
  );
}
