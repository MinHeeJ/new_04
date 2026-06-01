import { useEffect, useState } from 'react';
import api, { unwrap } from '../../api';
import { useAuthStore } from '../../store/auth-store';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import SectionCard from '../../components/SectionCard';
import ActivityItem from '../../components/ActivityItem';
import ProgressBar from '../../components/ProgressBar';
import SecondaryButton from '../../components/SecondaryButton';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import ErrorState from '../../components/ErrorState';

export default function AdminHomePage() {
  const username = useAuthStore((s) => s.username) || 'admin';
  const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [articles, setArticles] = useState<any[]>([]);
  useEffect(() => { Promise.all([api.get('/health'), api.get('/folders/root'), api.get('/search', { params: { keyword: '', portalMode: false } })]).then(([, , search]) => setArticles(unwrap(search) || [])).catch(() => setError('대시보드를 불러오지 못했습니다.')).finally(() => setLoading(false)); }, []);
  if (loading) return <LoadingSkeleton />; if (error) return <ErrorState message={error} />;
  const recentActivities = articles.slice(0, 5).map((a) => ({ title: a.title, meta: a.updatedAt || a.publishedAt, actor: a.status }));
  const published = articles.filter((a) => a.status === 'PUBLISHED').length; const draft = articles.filter((a) => a.status === 'DRAFT').length; const offline = articles.filter((a) => a.status === 'OFFLINE').length; const total = Math.max(articles.length, 1);
  return <><PageHeader title={`Welcome back, ${username}`} subtitle="System heartbeat is stable." /><div className="grid-3"><StatCard label="Total Articles" value={articles.length} /><StatCard label="Pageviews" value="—" badge="+6.2k" badgeTone="blue" /><StatCard label="Pending Review" value={draft} badge="Awaiting" badgeTone="neutral" /></div><div className="dashboard-main"><SectionCard title="Recent Activity" actionLabel="View All"><ActivityItem items={recentActivities} showAvatar showMeta /></SectionCard><div className="stack"><SectionCard title="Content Status"><ProgressBar items={[{ label: 'Published', value: Math.round(published / total * 100) }, { label: 'Draft', value: Math.round(draft / total * 100) }, { label: 'Offline', value: Math.round(offline / total * 100) }]} /></SectionCard><SectionCard title="Quick Actions" layout="grid-2x2"><SecondaryButton label="New Post" onClick={() => location.href='/admin/article/new'} /><SecondaryButton label="Upload" /><SecondaryButton label="Sync" /><SecondaryButton label="Config" /></SectionCard></div></div></>;
}
