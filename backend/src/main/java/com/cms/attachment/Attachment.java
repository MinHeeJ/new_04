package com.cms.attachment;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("cms_attachment")
public class Attachment {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String attachmentCode;
    private String originalName;
    private String storedName;
    private String fileUrl;
    private String downloadUrl;
    private String mimeType;
    private Long fileSize;
    private String storageType;
    @TableField(fill = com.baomidou.mybatisplus.annotation.FieldFill.INSERT)
    private String createdBy;
    @TableField(fill = com.baomidou.mybatisplus.annotation.FieldFill.INSERT)
    private LocalDateTime createdAt;
    private Boolean delFlag;
}
