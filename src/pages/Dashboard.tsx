import React from 'react';
import { Card } from '../components/UI/Card';
import styles from './Dashboard.module.css';

export const Dashboard: React.FC = () => {
    const stats = [
        { label: 'إجمالي العملاء', value: '24', icon: '🏢', color: 'var(--color-primary)' },
        { label: 'الحملات النشطة', value: '12', icon: '📈', color: 'var(--color-success)' },
        { label: 'المستخدمين', value: '8', icon: '👥', color: 'var(--color-warning)' },
        { label: 'التحليلات المكتملة', value: '156', icon: '✅', color: 'var(--color-info)' },
    ];

    return (
        <div className={styles.dashboard}>
            <div className={styles.header}>
                <h1 className={styles.title}>لوحة التحكم</h1>
                <p className={styles.subtitle}>مرحباً بك في نظام إدارة الحملات التسويقية</p>
            </div>

            <div className={styles.statsGrid}>
                {stats.map((stat, index) => (
                    <Card key={index} className={styles.statCard} hover>
                        <div className={styles.statIcon} style={{ color: stat.color }}>
                            {stat.icon}
                        </div>
                        <div className={styles.statContent}>
                            <h3 className={styles.statValue}>{stat.value}</h3>
                            <p className={styles.statLabel}>{stat.label}</p>
                        </div>
                    </Card>
                ))}
            </div>

            <div className={styles.recentActivity}>
                <Card>
                    <h2 className={styles.sectionTitle}>النشاط الأخير</h2>
                    <div className={styles.activityList}>
                        <div className={styles.activityItem}>
                            <span className={styles.activityIcon}>📊</span>
                            <div className={styles.activityContent}>
                                <p className={styles.activityText}>تم إضافة عميل جديد: شركة النجاح</p>
                                <span className={styles.activityTime}>منذ ساعتين</span>
                            </div>
                        </div>
                        <div className={styles.activityItem}>
                            <span className={styles.activityIcon}>✅</span>
                            <div className={styles.activityContent}>
                                <p className={styles.activityText}>اكتمل تحليل حملة تيك توك للعميل ABC</p>
                                <span className={styles.activityTime}>منذ 4 ساعات</span>
                            </div>
                        </div>
                        <div className={styles.activityItem}>
                            <span className={styles.activityIcon}>👤</span>
                            <div className={styles.activityContent}>
                                <p className={styles.activityText}>تم إضافة مستخدم جديد: أحمد محمد</p>
                                <span className={styles.activityTime}>منذ يوم واحد</span>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};
