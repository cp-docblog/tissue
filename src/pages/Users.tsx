import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { Input } from '../components/UI/Input';
import styles from './Users.module.css';

interface User {
    id: string;
    email: string;
    full_name: string | null;
    role: 'owner' | 'admin' | 'staff';
    created_at: string;
}

export const Users: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newUser, setNewUser] = useState({
        email: '',
        full_name: '',
        role: 'staff' as 'owner' | 'admin' | 'staff',
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setUsers(data || []);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddUser = async (e: React.FormEvent) => {
        e.preventDefault();
        // This would typically create a user via Supabase Auth
        // For now, we'll just show the modal functionality
        console.log('Adding user:', newUser);
        setShowAddModal(false);
        setNewUser({ email: '', full_name: '', role: 'staff' });
    };

    const getRoleBadge = (role: string) => {
        const badges = {
            owner: { label: 'مالك', color: 'var(--color-primary)' },
            admin: { label: 'مدير', color: 'var(--color-warning)' },
            staff: { label: 'موظف', color: 'var(--color-success)' },
        };
        return badges[role as keyof typeof badges] || badges.staff;
    };

    return (
        <div className={styles.users}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>إدارة المستخدمين</h1>
                    <p className={styles.subtitle}>إضافة وإدارة المستخدمين والصلاحيات</p>
                </div>
                <Button onClick={() => setShowAddModal(true)}>
                    ➕ إضافة مستخدم
                </Button>
            </div>

            {loading ? (
                <div className={styles.loading}>جاري التحميل...</div>
            ) : (
                <div className={styles.usersGrid}>
                    {users.map((user) => {
                        const badge = getRoleBadge(user.role);
                        return (
                            <Card key={user.id} className={styles.userCard} hover>
                                <div className={styles.userHeader}>
                                    <div className={styles.userAvatar}>
                                        {user.full_name?.charAt(0) || user.email.charAt(0)}
                                    </div>
                                    <div className={styles.userInfo}>
                                        <h3 className={styles.userName}>{user.full_name || 'بدون اسم'}</h3>
                                        <p className={styles.userEmail}>{user.email}</p>
                                    </div>
                                </div>
                                <div className={styles.userFooter}>
                                    <span
                                        className={styles.roleBadge}
                                        style={{ backgroundColor: badge.color + '20', color: badge.color }}
                                    >
                                        {badge.label}
                                    </span>
                                    <span className={styles.userDate}>
                                        {new Date(user.created_at).toLocaleDateString('ar-SA')}
                                    </span>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            )}

            {showAddModal && (
                <div className={styles.modal} onClick={() => setShowAddModal(false)}>
                    <Card className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                        <h2 className={styles.modalTitle}>إضافة مستخدم جديد</h2>
                        <form onSubmit={handleAddUser} className={styles.form}>
                            <Input
                                label="البريد الإلكتروني"
                                type="email"
                                value={newUser.email}
                                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                required
                            />
                            <Input
                                label="الاسم الكامل"
                                type="text"
                                value={newUser.full_name}
                                onChange={(e) => setNewUser({ ...newUser, full_name: e.target.value })}
                                required
                            />
                            <div className={styles.inputWrapper}>
                                <label className={styles.label}>الدور</label>
                                <select
                                    className={styles.select}
                                    value={newUser.role}
                                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value as any })}
                                >
                                    <option value="staff">موظف</option>
                                    <option value="admin">مدير</option>
                                    <option value="owner">مالك</option>
                                </select>
                            </div>
                            <div className={styles.modalActions}>
                                <Button type="submit">إضافة</Button>
                                <Button variant="outline" type="button" onClick={() => setShowAddModal(false)}>
                                    إلغاء
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </div>
    );
};
