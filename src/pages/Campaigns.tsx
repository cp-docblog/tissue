import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import styles from './Campaigns.module.css';

interface Campaign {
    id: string;
    name: string;
    platform: 'tiktok' | 'snapchat' | 'facebook';
    status: 'active' | 'paused' | 'completed';
    client_id: string;
    created_at: string;
}

export const Campaigns: React.FC = () => {
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCampaigns, setSelectedCampaigns] = useState<Set<string>>(new Set());
    const [analyzing, setAnalyzing] = useState(false);

    useEffect(() => {
        fetchCampaigns();
    }, []);

    const fetchCampaigns = async () => {
        try {
            const { data, error } = await supabase
                .from('campaigns')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setCampaigns(data || []);
        } catch (error) {
            console.error('Error fetching campaigns:', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleCampaign = (id: string) => {
        setSelectedCampaigns(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    const handleInvokeAnalysis = async () => {
        if (selectedCampaigns.size === 0) {
            alert('الرجاء اختيار حملة واحدة على الأقل');
            return;
        }

        setAnalyzing(true);

        try {
            const selectedData = campaigns.filter(c => selectedCampaigns.has(c.id));

            // Send to backend webhook
            const response = await fetch('https://aibackend.cp-devcode.com/webhooks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    campaigns: selectedData,
                    action: 'analyze',
                }),
            });

            if (!response.ok) throw new Error('فشل إرسال البيانات');

            alert('تم إرسال الحملات للتحليل بنجاح!');
            setSelectedCampaigns(new Set());
        } catch (error) {
            console.error('Error invoking analysis:', error);
            alert('حدث خطأ أثناء إرسال البيانات للتحليل');
        } finally {
            setAnalyzing(false);
        }
    };

    const getPlatformIcon = (platform: string) => {
        const icons = {
            tiktok: '🎵',
            snapchat: '👻',
            facebook: '📘',
        };
        return icons[platform as keyof typeof icons] || '📊';
    };

    const getStatusBadge = (status: string) => {
        const badges = {
            active: { label: 'نشط', color: 'var(--color-success)' },
            paused: { label: 'متوقف', color: 'var(--color-warning)' },
            completed: { label: 'مكتمل', color: 'var(--color-text-secondary)' },
        };
        return badges[status as keyof typeof badges] || badges.active;
    };

    return (
        <div className={styles.campaigns}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>تحليل الحملات</h1>
                    <p className={styles.subtitle}>اختر الحملات لإرسالها للتحليل</p>
                </div>
                <Button
                    onClick={handleInvokeAnalysis}
                    loading={analyzing}
                    disabled={selectedCampaigns.size === 0}
                    size="lg"
                >
                    📊 تحليل ({selectedCampaigns.size})
                </Button>
            </div>

            {loading ? (
                <div className={styles.loading}>جاري التحميل...</div>
            ) : campaigns.length === 0 ? (
                <Card className={styles.emptyState}>
                    <div className={styles.emptyIcon}>📈</div>
                    <h3 className={styles.emptyTitle}>لا توجد حملات متاحة</h3>
                    <p className={styles.emptyText}>سيتم عرض الحملات هنا عند توفرها</p>
                </Card>
            ) : (
                <div className={styles.campaignsGrid}>
                    {campaigns.map((campaign) => {
                        const badge = getStatusBadge(campaign.status);
                        const isSelected = selectedCampaigns.has(campaign.id);

                        return (
                            <Card
                                key={campaign.id}
                                className={`${styles.campaignCard} ${isSelected ? styles.selected : ''}`}
                                hover
                                onClick={() => toggleCampaign(campaign.id)}
                            >
                                <div className={styles.campaignHeader}>
                                    <div className={styles.platformIcon}>
                                        {getPlatformIcon(campaign.platform)}
                                    </div>
                                    <div className={styles.checkbox}>
                                        <input
                                            type="checkbox"
                                            checked={isSelected}
                                            onChange={() => { }}
                                            className={styles.checkboxInput}
                                        />
                                    </div>
                                </div>
                                <h3 className={styles.campaignName}>{campaign.name}</h3>
                                <div className={styles.campaignMeta}>
                                    <span
                                        className={styles.statusBadge}
                                        style={{ backgroundColor: badge.color + '20', color: badge.color }}
                                    >
                                        {badge.label}
                                    </span>
                                    <span className={styles.platform}>{campaign.platform}</span>
                                </div>
                                <div className={styles.campaignFooter}>
                                    <span className={styles.campaignDate}>
                                        {new Date(campaign.created_at).toLocaleDateString('ar-SA')}
                                    </span>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
};
