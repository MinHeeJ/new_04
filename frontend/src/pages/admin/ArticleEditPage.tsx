import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { unwrap } from '../../api';
import PageHeader from '../../components/PageHeader';
import TextField from '../../components/TextField';
import EditorToolbar from '../../components/EditorToolbar';
import MarkdownEditor from '../../components/MarkdownEditor';
import RightPanel from '../../components/RightPanel';
import Toggle from '../../components/Toggle';
import SelectField from '../../components/SelectField';
import TagChip from '../../components/TagChip';
import FeatureImage from '../../components/FeatureImage';
import SectionCard from '../../components/SectionCard';
import PrimaryButton from '../../components/PrimaryButton';
import SecondaryButton from '../../components/SecondaryButton';
import DangerButton from '../../components/DangerButton';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import ErrorState from '../../components/ErrorState';

export default function ArticleEditPage() {
  const { articleCode } = useParams(); const navigate = useNavigate(); const isNew = !articleCode || articleCode === 'new';
  const [article, setArticle] = useState<any>({ title: '', contentMd: '', status: 'DRAFT', folderCode: '' }); const [folders, setFolders] = useState<any[]>([]); const [publishImmediately, setPublishImmediately] = useState(false); const [loading, setLoading] = useState(!isNew); const [error, setError] = useState('');
  useEffect(() => { api.get('/folders/root').then((res) => setFolders(unwrap(res) || [])); if (!isNew) api.get(`/articles/${articleCode}`).then((res) => setArticle(unwrap(res))).catch(() => setError('게시글을 불러오지 못했습니다.')).finally(() => setLoading(false)); }, [articleCode]);
  const saveDraft = async () => { const payload = { ...article, status: 'DRAFT' }; const res = isNew ? await api.post('/articles', payload) : await api.put(`/articles/${articleCode}`, payload); const saved = unwrap(res); navigate(`/admin/article/${saved.code || articleCode}`); };
  const publishArticle = async () => { const saved = isNew ? unwrap(await api.post('/articles', article)) : article; const code = saved.code || articleCode; await api.put(`/articles/${code}/publish`); navigate(`/admin/article/${code}`); };
  const offlineArticle = async () => { if (!isNew) await api.put(`/articles/${articleCode}/offline`); };
  const upload = async (file: File) => { const formData = new FormData(); formData.append('file', file); await api.post('/attachments/upload', formData); };
  if (loading) return <LoadingSkeleton />; if (error) return <ErrorState message={error} />;
  return <><PageHeader title="게시글 편집" actions={<><SecondaryButton label="Save Draft" onClick={saveDraft} /><PrimaryButton label="Publish" onClick={publishArticle} /></>} /><div className="editor-layout"><main className="stack"><TextField name="title" placeholder="제목을 입력하세요" variant="editor-title" value={article.title} onChange={(title) => setArticle({ ...article, title })} /><EditorToolbar tools={['bold','italic','heading','link','image','code','quote','table']} autoSaveBadge /><MarkdownEditor name="contentMd" placeholder="Markdown 본문을 입력하세요" value={article.contentMd} onChange={(contentMd) => setArticle({ ...article, contentMd })} /></main><RightPanel title="Publishing Settings"><Toggle label="Publish Immediately" checked={publishImmediately} onChange={setPublishImmediately} /><SelectField name="folderCode" label="Category" options={folders} value={article.folderCode} onChange={(folderCode) => setArticle({ ...article, folderCode })} /><TagChip items={article.tags || []} /><FeatureImage onUpload={upload} /><SectionCard title="SEO Preview"><p className="muted">{article.title || '제목 미리보기'}</p></SectionCard><DangerButton label="Offline" onClick={offlineArticle} /></RightPanel></div></>;
}
