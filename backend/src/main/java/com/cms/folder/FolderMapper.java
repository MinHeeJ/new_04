package com.cms.folder;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface FolderMapper extends BaseMapper<Folder> {
    List<Folder> selectRootFolders();
    List<Folder> selectChildren(@Param("parentFolderCode") String parentFolderCode);
}
