package com.cms.article;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.cms.common.BusinessException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ArticleServiceImpl implements ArticleService {
    private static final String DRAFT = "DRAFT";
    private static final String PUBLISHED = "PUBLISHED";
    private static final String OFFLINE = "OFFLINE";

    private final ArticleMapper articleMapper;

    @Override
    public Article get(String code, Boolean portalMode) {
        Article article = articleMapper.selectByCode(code, portalMode);
        if (article == null) {
            throw new BusinessException(404, "Article not found");
        }
        return article;
    }

    @Override
    public List<Article> listByFolder(String folderCode, Boolean portalMode) {
        return articleMapper.selectByFolder(folderCode, portalMode);
    }

    @Override
    @Transactional
    public Article create(Article article) {
        if (!StringUtils.hasText(article.getArticleCode())) {
            article.setArticleCode("article-" + UUID.randomUUID());
        }
        if (!StringUtils.hasText(article.getStatus())) {
            article.setStatus(DRAFT);
        }
        if (article.getSort() == null) article.setSort(0);
        articleMapper.insert(article);
        return article;
    }

    @Override
    @Transactional
    public Article update(String code, Article article) {
        Article current = findByCode(code);
        current.setFolderCode(StringUtils.hasText(article.getFolderCode()) ? article.getFolderCode() : current.getFolderCode());
        current.setTitle(article.getTitle());
        current.setContentMd(article.getContentMd());
        current.setSort(article.getSort() != null ? article.getSort() : current.getSort());
        if (PUBLISHED.equals(current.getStatus())) {
            current.setStatus(DRAFT);
            current.setPublishedAt(null);
        }
        articleMapper.updateById(current);
        return current;
    }

    @Override
    @Transactional
    public void delete(String code) {
        Article current = findByCode(code);
        articleMapper.deleteById(current.getId());
    }

    @Override
    @Transactional
    public Article publish(String code) {
        Article current = findByCode(code);
        if (!DRAFT.equals(current.getStatus())) {
            throw new BusinessException(400, "Only DRAFT articles can be published");
        }
        current.setStatus(PUBLISHED);
        current.setPublishedAt(LocalDateTime.now());
        articleMapper.updateById(current);
        return current;
    }

    @Override
    @Transactional
    public Article offline(String code) {
        Article current = findByCode(code);
        if (DRAFT.equals(current.getStatus())) {
            throw new BusinessException(400, "DRAFT articles cannot be offlined");
        }
        if (!PUBLISHED.equals(current.getStatus())) {
            throw new BusinessException(400, "Only PUBLISHED articles can be offlined");
        }
        current.setStatus(OFFLINE);
        articleMapper.updateById(current);
        return current;
    }

    @Override
    public List<Article> search(String keyword, Boolean portalMode) {
        if (!StringUtils.hasText(keyword) || keyword.trim().length() < 2) {
            return List.of();
        }
        return articleMapper.search(keyword.trim(), portalMode);
    }

    private Article findByCode(String code) {
        Article article = articleMapper.selectOne(new LambdaQueryWrapper<Article>()
                .eq(Article::getArticleCode, code)
                .eq(Article::getDelFlag, false));
        if (article == null) {
            throw new BusinessException(404, "Article not found");
        }
        return article;
    }
}
