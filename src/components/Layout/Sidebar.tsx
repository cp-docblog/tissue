import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Sidebar.module.css';

export const Sidebar: React.FC = () => {
    const location = useLocation();

    const menuItems = [
        { path: '/', label: 'لوحة التحكم', icon: '📊' },
        { path: '/users', label: 'إدارة المستخدمين', icon: '👥' },
        { path: '/clients', label: 'إدارة العملاء', icon: '🏢' },
        { path: '/campaigns', label: 'تحليل الحملات', icon: '📈' },
    ];

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                <img src="/logo.png" alt="تشويش" className={styles.logoImage} />
                <h2 className={styles.logoText}>تشويش</h2>
            </div>

            <nav className={styles.nav}>
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`${styles.navItem} ${location.pathname === item.path ? styles.active : ''}`}
                    >
                        <span className={styles.icon}>{item.icon}</span>
                        <span className={styles.label}>{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className={styles.footer}>
                <p className={styles.footerText}>© 2024 تشويش</p>
                <p className={styles.footerSubtext}>نسخة 1.0.0</p>
            </div>
        </aside>
    );
};
