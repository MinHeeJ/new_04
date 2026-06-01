package com.cms.article;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ArticleMapper extends BaseMapper<Article> {
    Article selectByCode(@Param("articleCode") String articleCode, @Param("portalMode") Boolean portalMode);
    List<Article> selectByFolder(@Param("folderCode") String folderCode, @Param("portalMode") Boolean portalMode);
    List<Article> search(@Param("keyword") String keyword, @Param("portalMode") Boolean portalMode);
}
