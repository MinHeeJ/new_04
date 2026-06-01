import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { unwrap } from '../../api';
import PageHeader from '../../components/PageHeader';
import SearchBar from '../../components/SearchBar';
import FilterSelect from '../../components/FilterSelect';
import SectionCard from '../../components/SectionCard';
import StatusBadge from '../../components/StatusBadge';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import ErrorState from '../../components/ErrorState';

export default function PortalHomePage() {
  const [folders, setFolders] = useState<any[]>([]); const [articles, setArticles] = useState<any[]>([]); const [sort, setSort] = useState('SORT_ORDER'); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  const search = (keyword = '') => api.get('/search', { params: { keyword, portalMode: true } }).then((res) => setArticles(unwrap(res) || []));
  useEffect(() => { Promise.all([api.get('/folders/root', { params: { portalMode: true } }), api.get('/search', { params: { keyword: '', portalMode: true } })]).then(([f, a]) => { setFolders(unwrap(f) || []); setArticles(unwrap(a) || []); }).catch(() => setError('포털 홈을 불러오지 못했습니다.')).finally(() => setLoading(false)); }, []);
  if (loading) return <LoadingSkeleton />; if (error) return <ErrorState message={error} />;
  const sortedFolders = [...folders].sort((a, b) => sort === 'TITLE_ASC' ? String(a.title).localeCompare(String(b.title)) : sort === 'LATEST' ? String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')) : (a.sortOrder || 0) - (b.sortOrder || 0));
  return <><PageHeader title="Glacier CMS" subtitle="발행된 콘텐츠와 폴더를 탐색합니다." variant="hero" /><SearchBar placeholder="콘텐츠 검색" minLength={2} onSearch={search} /><div className="filters-row"><FilterSelect name="folderSort" label="정렬" options={['SORT_ORDER','TITLE_ASC','LATEST']} value={sort} onChange={setSort} /></div><SectionCard title="Folders"><div className="grid-3">{sortedFolders.map((folder) => <Link className="folder-card" to={`/portal/folder/${folder.code}`} key={folder.code}><strong>{folder.title}</strong><p className="muted">{folder.description}</p></Link>)}</div></SectionCard><br /><SectionCard title="Recent Articles"><div className="stack">{articles.slice(0,5).map((article) => <Link className="article-card" to={`/portal/article/${article.code}`} key={article.code}><strong>{article.title}</strong><p><StatusBadge value={article.folderTitle} tone="blue" /></p></Link>)}</div></SectionCard></>;
}
