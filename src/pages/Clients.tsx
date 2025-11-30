import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import styles from './Clients.module.css';

interface Client {
    id: string;
    name: string;
    clickup_folder: string | null;
    contact_name: string | null;
    contact_email: string | null;
    created_at: string;
}

export const Clients: React.FC = () => {
    const navigate = useNavigate();
    const [clients, setClients] = useState<Client[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        try {
            const { data, error } = await supabase
                .from('clients')
                .select('id, name, clickup_folder, contact_name, contact_email, created_at')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setClients(data || []);
        } catch (error) {
            console.error('Error fetching clients:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.clients}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>إدارة العملاء</h1>
                    <p className={styles.subtitle}>عرض وإدارة بيانات العملاء</p>
                </div>
                <Button onClick={() => navigate('/clients/new')}>
                    ➕ إضافة عميل جديد
                </Button>
            </div>

            {loading ? (
                <div className={styles.loading}>جاري التحميل...</div>
            ) : clients.length === 0 ? (
                <Card className={styles.emptyState}>
                    <div className={styles.emptyIcon}>🏢</div>
                    <h3 className={styles.emptyTitle}>لا يوجد عملاء بعد</h3>
                    <p className={styles.emptyText}>ابدأ بإضافة عميل جديد</p>
                    <Button onClick={() => navigate('/clients/new')}>إضافة عميل</Button>
                </Card>
            ) : (
                <div className={styles.clientsGrid}>
                    {clients.map((client) => (
                        <Card key={client.id} className={styles.clientCard} hover>
                            <div className={styles.clientHeader}>
                                <div className={styles.clientIcon}>🏢</div>
                                <h3 className={styles.clientName}>{client.name}</h3>
                            </div>
                            <div className={styles.clientDetails}>
                                {client.contact_name && (
                                    <div className={styles.detail}>
                                        <span className={styles.detailLabel}>جهة الاتصال:</span>
                                        <span className={styles.detailValue}>{client.contact_name}</span>
                                    </div>
                                )}
                                {client.contact_email && (
                                    <div className={styles.detail}>
                                        <span className={styles.detailLabel}>البريد:</span>
                                        <span className={styles.detailValue}>{client.contact_email}</span>
                                    </div>
                                )}
                                {client.clickup_folder && (
                                    <div className={styles.detail}>
                                        <span className={styles.detailLabel}>مجلد ClickUp:</span>
                                        <span className={styles.detailValue}>{client.clickup_folder}</span>
                                    </div>
                                )}
                            </div>
                            <div className={styles.clientFooter}>
                                <span className={styles.clientDate}>
                                    {new Date(client.created_at).toLocaleDateString('ar-SA')}
                                </span>
                                <Button size="sm" variant="outline">عرض التفاصيل</Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};
