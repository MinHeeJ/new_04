import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { unwrap } from '../../api';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';

export default function FolderPage() {
  const { folderCode = 'root' } = useParams();
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.get(`/folders/${folderCode}/children`, { params: { portalMode: true } }),
      api.get('/articles', { params: { folderCode, portalMode: true } })
    ])
      .then(([foldersRes, articlesRes]) => {
        const folders = (unwrap(foldersRes) || []).map((item: any) => ({ ...item, type: 'folder', status: item.status || 'PUBLISHED' }));
        const articles = (unwrap(articlesRes) || []).map((item: any) => ({ ...item, type: 'article' }));
        setRows([...folders, ...articles]);
      })
      .catch(() => setError('폴더 목록을 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }, [folderCode]);

  return <>
    <PageHeader title="폴더 탐색" subtitle="발행된 콘텐츠와 폴더를 탐색합니다." />
    <DataTable
      data={rows}
      loading={loading}
      error={error}
      columns={[{ key: 'type', label: '유형' }, { key: 'title', label: '제목' }, { key: 'status', label: '상태', render: 'StatusBadge' }, { key: 'updatedAt', label: '수정일' }, { key: 'actions', label: '작업' }]}
      actions={(row) => <Link className="btn btn-secondary" to={row.type === 'folder' ? `/portal/folder/${row.code}` : `/portal/article/${row.code}`}>열기</Link>}
    />
  </>;
}
