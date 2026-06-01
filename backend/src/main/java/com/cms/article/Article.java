package com.cms.article;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import com.cms.common.BaseEntity;
import lombok.Data;
import lombok.EqualsAndHashCode;

import java.time.LocalDateTime;

@Data
@EqualsAndHashCode(callSuper = true)
@TableName("cms_article")
public class Article extends BaseEntity {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String articleCode;
    private String folderCode;
    private String title;
    private String contentMd;
    private String status;
    private LocalDateTime publishedAt;
    private Integer sort;
}
