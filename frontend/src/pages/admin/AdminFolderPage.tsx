import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { unwrap } from '../../api';
import PageHeader from '../../components/PageHeader';
import FilterSelect from '../../components/FilterSelect';
import DataTable from '../../components/DataTable';
import ConfirmDialog from '../../components/ConfirmDialog';
import Toast from '../../components/Toast';
import SecondaryButton from '../../components/SecondaryButton';

export default function AdminFolderPage() {
  const { folderCode = 'root' } = useParams(); const navigate = useNavigate();
  const [rows, setRows] = useState<any[]>([]); const [status, setStatus] = useState('ALL'); const [loading, setLoading] = useState(false); const [error, setError] = useState(''); const [target, setTarget] = useState<any>(null); const [toast, setToast] = useState('');
  const load = async () => { setLoading(true); setError(''); try { const [foldersRes, articlesRes] = await Promise.all([api.get(`/folders/${folderCode}/children`, { params: { portalMode: false } }), api.get('/articles', { params: { folderCode, portalMode: false } })]); const folders = (unwrap(foldersRes) || []).map((f: any) => ({ ...f, type: 'folder', status: f.status || 'PUBLISHED', title: f.title || f.name })); const articles = (unwrap(articlesRes) || []).map((a: any) => ({ ...a, type: 'article' })); setRows([...folders, ...articles]); } catch { setError('목록을 불러오지 못했습니다.'); } finally { setLoading(false); } };
  useEffect(() => { load(); }, [folderCode]);
  const data = useMemo(() => status === 'ALL' ? rows : rows.filter((row) => row.status === status), [rows, status]);
  const remove = async () => { if (!target) return; await api.delete(target.type === 'folder' ? `/folders/${target.code}` : `/articles/${target.code}`); setTarget(null); setToast('삭제되었습니다.'); load(); };
  return <><PageHeader title="폴더 및 게시글 관리" subtitle="선택한 폴더의 하위 폴더와 게시글을 관리합니다." primaryAction="새 게시글" secondaryAction="새 폴더" onPrimary={() => navigate('/admin/article/new')} onSecondary={() => setToast('새 폴더 생성은 POST /api/folders로 연결됩니다.')} /><div className="filters-row"><FilterSelect name="status" label="상태" options={['ALL','PUBLISHED','DRAFT','OFFLINE']} value={status} onChange={setStatus} /></div><DataTable data={data} loading={loading} error={error} columns={[{ key: 'type', label: '유형' }, { key: 'title', label: '제목' }, { key: 'status', label: '상태', render: 'StatusBadge' }, { key: 'updatedAt', label: '수정일' }, { key: 'actions', label: '작업' }]} actions={(row) => <div className="header-buttons"><SecondaryButton label="열기" onClick={() => row.type === 'folder' ? navigate(`/admin/folder/${row.code}`) : navigate(`/admin/article/${row.code}`)} /><button className="btn btn-danger" onClick={() => setTarget(row)}>삭제</button></div>} /><ConfirmDialog open={Boolean(target)} title="삭제 확인" description="선택한 항목을 삭제하시겠습니까?" onConfirm={remove} onCancel={() => setTarget(null)} /><Toast message={toast} /></>;
}
