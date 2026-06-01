INSERT INTO cms_user (username, password, role, active, created_at, updated_at)
VALUES ('admin', '$2b$10$LyUvObHEBmewPEPIL/jjE.bvuq3p7WGK1vA/kKzJOfjMD4zCfdS/6', 'ADMIN', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (username) DO UPDATE SET
    password = EXCLUDED.password,
    role = EXCLUDED.role,
    active = EXCLUDED.active,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO cms_folder (folder_code, parent_folder_code, title, description, active, sort, created_by, created_at, updated_by, updated_at, del_flag)
VALUES
    ('notice', '-1', '공지사항', '서비스 공지와 운영 안내를 제공하는 폴더입니다.', true, 1, 'system', CURRENT_TIMESTAMP, 'system', CURRENT_TIMESTAMP, false),
    ('guide', '-1', '사용 가이드', 'CMS 사용 방법과 작성 규칙을 정리한 폴더입니다.', true, 2, 'system', CURRENT_TIMESTAMP, 'system', CURRENT_TIMESTAMP, false),
    ('news', '-1', '뉴스', '제품 업데이트와 릴리스 소식을 공유하는 폴더입니다.', true, 3, 'system', CURRENT_TIMESTAMP, 'system', CURRENT_TIMESTAMP, false)
ON CONFLICT (folder_code) DO NOTHING;

INSERT INTO cms_article (article_code, folder_code, title, content_md, status, published_at, sort, created_by, created_at, updated_by, updated_at, del_flag)
VALUES
    ('notice-welcome', 'notice', 'CMS 오픈 안내', E'# CMS 오픈 안내\n\nGlacier CMS가 오픈되었습니다.\n\n- 포털에서 콘텐츠를 조회할 수 있습니다.\n- 관리자 화면에서 폴더와 게시글을 관리할 수 있습니다.\n- Markdown 본문과 첨부파일을 지원합니다.', 'PUBLISHED', CURRENT_TIMESTAMP, 1, 'system', CURRENT_TIMESTAMP, 'system', CURRENT_TIMESTAMP, false),
    ('notice-maintenance', 'notice', '정기 점검 안내', E'# 정기 점검 안내\n\n안정적인 서비스 제공을 위해 정기 점검을 진행합니다.\n\n| 항목 | 내용 |\n| --- | --- |\n| 대상 | CMS 전체 서비스 |\n| 영향 | 점검 중 일부 기능 제한 |', 'PUBLISHED', CURRENT_TIMESTAMP, 2, 'system', CURRENT_TIMESTAMP, 'system', CURRENT_TIMESTAMP, false),
    ('guide-writing', 'guide', 'Markdown 작성 가이드', E'# Markdown 작성 가이드\n\n게시글 본문은 Markdown으로 작성합니다.\n\n## 기본 문법\n\n- 제목은 `#`을 사용합니다.\n- 목록은 `-`을 사용합니다.\n- 코드는 백틱으로 감쌉니다.', 'PUBLISHED', CURRENT_TIMESTAMP, 1, 'system', CURRENT_TIMESTAMP, 'system', CURRENT_TIMESTAMP, false),
    ('guide-attachments', 'guide', '첨부파일 사용 가이드', E'# 첨부파일 사용 가이드\n\n이미지와 문서를 게시글에 첨부할 수 있습니다.\n\n허용 확장자는 jpg, jpeg, png, gif, pdf, doc, docx, xls, xlsx, txt, md입니다.', 'PUBLISHED', CURRENT_TIMESTAMP, 2, 'system', CURRENT_TIMESTAMP, 'system', CURRENT_TIMESTAMP, false),
    ('news-release-1', 'news', '첫 번째 릴리스 노트', E'# 첫 번째 릴리스 노트\n\n이번 릴리스에는 CMS MVP의 핵심 기능이 포함되었습니다.\n\n1. 폴더 기반 콘텐츠 관리\n2. Markdown 렌더링\n3. 통합 검색\n4. 첨부파일 관리', 'PUBLISHED', CURRENT_TIMESTAMP, 1, 'system', CURRENT_TIMESTAMP, 'system', CURRENT_TIMESTAMP, false),
    ('news-roadmap', 'news', '향후 로드맵', E'# 향후 로드맵\n\n다음 단계에서는 사용자 관리와 콘텐츠 워크플로를 강화할 예정입니다.\n\n> 안정성과 사용성을 우선으로 개선합니다.', 'PUBLISHED', CURRENT_TIMESTAMP, 2, 'system', CURRENT_TIMESTAMP, 'system', CURRENT_TIMESTAMP, false)
ON CONFLICT (article_code) DO NOTHING;
