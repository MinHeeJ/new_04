package com.cms.article;

import com.cms.common.Result;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class ArticleController {
    private final ArticleService articleService;

    @GetMapping("/api/articles/{code}")
    public Result<Article> get(@PathVariable String code, @RequestParam(required = false) Boolean portalMode) {
        return Result.ok(articleService.get(code, portalMode));
    }

    @GetMapping("/api/articles")
    public Result<List<Article>> listByFolder(@RequestParam String folderCode, @RequestParam(required = false) Boolean portalMode) {
        return Result.ok(articleService.listByFolder(folderCode, portalMode));
    }

    @PostMapping("/api/articles")
    public Result<Article> create(@RequestBody Article article) {
        return Result.ok(articleService.create(article));
    }

    @PutMapping("/api/articles/{code}")
    public Result<Article> update(@PathVariable String code, @RequestBody Article article) {
        return Result.ok(articleService.update(code, article));
    }

    @DeleteMapping("/api/articles/{code}")
    public Result<Void> delete(@PathVariable String code) {
        articleService.delete(code);
        return Result.ok();
    }

    @PutMapping("/api/articles/{code}/publish")
    public Result<Article> publish(@PathVariable String code) {
        return Result.ok(articleService.publish(code));
    }

    @PutMapping("/api/articles/{code}/offline")
    public Result<Article> offline(@PathVariable String code) {
        return Result.ok(articleService.offline(code));
    }

    @GetMapping("/api/search")
    public Result<List<Article>> search(@RequestParam String keyword, @RequestParam(required = false) Boolean portalMode) {
        return Result.ok(articleService.search(keyword, portalMode));
    }
}
