import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { Input } from '../components/UI/Input';
import styles from './NewClient.module.css';

export const NewClient: React.FC = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        // Client Info
        name: '',
        clickup_folder: '',
        contact_name: '',
        contact_email: '',
        contact_phone: '',
        // Credentials
        tiktok_username: '',
        tiktok_password: '',
        snapchat_username: '',
        snapchat_password: '',
        facebook_username: '',
        facebook_password: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase
                .from('clients')
                .insert([{
                    ...formData,
                    created_by: 'current-user-id', // Replace with actual user ID from auth
                }]);

            if (error) throw error;

            navigate('/clients');
        } catch (error) {
            console.error('Error creating client:', error);
            alert('حدث خطأ أثناء إضافة العميل');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className={styles.newClient}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>إضافة عميل جديد</h1>
                    <p className={styles.subtitle}>أدخل بيانات العميل وبيانات الاعتماد للمنصات</p>
                </div>
                <Button variant="outline" onClick={() => navigate('/clients')}>
                    ← رجوع
                </Button>
            </div>

            <form onSubmit={handleSubmit}>
                <Card className={styles.section}>
                    <h2 className={styles.sectionTitle}>📋 معلومات العميل</h2>
                    <div className={styles.formGrid}>
                        <Input
                            label="اسم العميل *"
                            value={formData.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            required
                        />
                        <Input
                            label="مجلد ClickUp"
                            value={formData.clickup_folder}
                            onChange={(e) => handleChange('clickup_folder', e.target.value)}
                        />
                        <Input
                            label="اسم جهة الاتصال"
                            value={formData.contact_name}
                            onChange={(e) => handleChange('contact_name', e.target.value)}
                        />
                        <Input
                            label="البريد الإلكتروني"
                            type="email"
                            value={formData.contact_email}
                            onChange={(e) => handleChange('contact_email', e.target.value)}
                        />
                        <Input
                            label="رقم الهاتف"
                            type="tel"
                            value={formData.contact_phone}
                            onChange={(e) => handleChange('contact_phone', e.target.value)}
                        />
                    </div>
                </Card>

                <Card className={styles.section}>
                    <h2 className={styles.sectionTitle}>🎵 بيانات TikTok</h2>
                    <div className={styles.formGrid}>
                        <Input
                            label="اسم المستخدم"
                            value={formData.tiktok_username}
                            onChange={(e) => handleChange('tiktok_username', e.target.value)}
                        />
                        <Input
                            label="كلمة المرور"
                            type="password"
                            value={formData.tiktok_password}
                            onChange={(e) => handleChange('tiktok_password', e.target.value)}
                        />
                    </div>
                </Card>

                <Card className={styles.section}>
                    <h2 className={styles.sectionTitle}>👻 بيانات Snapchat</h2>
                    <div className={styles.formGrid}>
                        <Input
                            label="اسم المستخدم"
                            value={formData.snapchat_username}
                            onChange={(e) => handleChange('snapchat_username', e.target.value)}
                        />
                        <Input
                            label="كلمة المرور"
                            type="password"
                            value={formData.snapchat_password}
                            onChange={(e) => handleChange('snapchat_password', e.target.value)}
                        />
                    </div>
                </Card>

                <Card className={styles.section}>
                    <h2 className={styles.sectionTitle}>📘 بيانات Facebook</h2>
                    <div className={styles.formGrid}>
                        <Input
                            label="اسم المستخدم"
                            value={formData.facebook_username}
                            onChange={(e) => handleChange('facebook_username', e.target.value)}
                        />
                        <Input
                            label="كلمة المرور"
                            type="password"
                            value={formData.facebook_password}
                            onChange={(e) => handleChange('facebook_password', e.target.value)}
                        />
                    </div>
                </Card>

                <div className={styles.actions}>
                    <Button type="submit" loading={loading} size="lg">
                        ✅ حفظ العميل
                    </Button>
                    <Button type="button" variant="outline" size="lg" onClick={() => navigate('/clients')}>
                        إلغاء
                    </Button>
                </div>
            </form>
        </div>
    );
};
