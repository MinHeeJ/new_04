import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import api, { unwrap } from '../../api';
import PageHeader from '../../components/PageHeader';
import MarkdownRenderer from '../../components/MarkdownRenderer';
import OutlinePanel from '../../components/OutlinePanel';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import ErrorState from '../../components/ErrorState';

export default function ArticleReadPage() {
  const { articleCode } = useParams();
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      api.get(`/articles/${articleCode}`, { params: { portalMode: true } }),
      api.get('/attachments/query', { params: { refType: 'article', refCode: articleCode } })
    ])
      .then(([articleRes]) => setArticle(unwrap(articleRes)))
      .catch(() => setError('게시글을 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }, [articleCode]);

  const headings = useMemo(() => (article?.contentMd || '')
    .split('\n')
    .filter((line: string) => /^#{1,3}\s+/.test(line))
    .map((line: string, index: number) => ({ id: `heading-${index}`, text: line.replace(/^#{1,3}\s+/, '') })), [article]);

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorState message={error} />;
  if (!article) return <ErrorState message="게시글이 없습니다." />;

  return <div className="article-read">
    <main>
      <PageHeader title={article.title} subtitle={article.folderTitle} meta={`${article.publishedAt || ''} ${article.updatedAt || ''}`} />
      <MarkdownRenderer content={article.contentMd} />
    </main>
    <OutlinePanel title="ON THIS PAGE" headings={headings} />
  </div>;
}
