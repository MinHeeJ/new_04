package com.cms.folder;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import com.cms.common.BaseEntity;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
@TableName("cms_folder")
public class Folder extends BaseEntity {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String folderCode;
    private String parentFolderCode;
    private String title;
    private String description;
    private Boolean active;
    private Integer sort;
}
