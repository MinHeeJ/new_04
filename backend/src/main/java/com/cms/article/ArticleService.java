package com.cms.article;

import java.util.List;

public interface ArticleService {
    Article get(String code, Boolean portalMode);
    List<Article> listByFolder(String folderCode, Boolean portalMode);
    Article create(Article article);
    Article update(String code, Article article);
    void delete(String code);
    Article publish(String code);
    Article offline(String code);
    List<Article> search(String keyword, Boolean portalMode);
}
