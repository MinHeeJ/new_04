package com.cms.folder;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.cms.common.BusinessException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FolderServiceImpl implements FolderService {
    private final FolderMapper folderMapper;

    @Override
    public List<Folder> rootFolders() {
        return folderMapper.selectRootFolders();
    }

    @Override
    public List<Folder> children(String code, Boolean portalMode) {
        return folderMapper.selectChildren(code);
    }

    @Override
    @Transactional
    public Folder create(Folder folder) {
        if (!StringUtils.hasText(folder.getFolderCode())) {
            folder.setFolderCode("folder-" + UUID.randomUUID());
        }
        if (!StringUtils.hasText(folder.getParentFolderCode())) {
            folder.setParentFolderCode("-1");
        }
        if (folder.getActive() == null) folder.setActive(true);
        if (folder.getSort() == null) folder.setSort(0);
        folderMapper.insert(folder);
        return folder;
    }

    @Override
    @Transactional
    public Folder update(String code, Folder folder) {
        Folder current = findByCode(code);
        current.setTitle(folder.getTitle());
        current.setDescription(folder.getDescription());
        current.setParentFolderCode(StringUtils.hasText(folder.getParentFolderCode()) ? folder.getParentFolderCode() : current.getParentFolderCode());
        current.setActive(folder.getActive() != null ? folder.getActive() : current.getActive());
        current.setSort(folder.getSort() != null ? folder.getSort() : current.getSort());
        folderMapper.updateById(current);
        return current;
    }

    @Override
    @Transactional
    public void delete(String code) {
        Long childCount = folderMapper.selectCount(new LambdaQueryWrapper<Folder>()
                .eq(Folder::getParentFolderCode, code)
                .eq(Folder::getActive, true)
                .eq(Folder::getDelFlag, false));
        if (childCount != null && childCount > 0) {
            throw new BusinessException(400, "Cannot delete folder with children");
        }
        Folder current = findByCode(code);
        folderMapper.deleteById(current.getId());
    }

    private Folder findByCode(String code) {
        Folder folder = folderMapper.selectOne(new LambdaQueryWrapper<Folder>()
                .eq(Folder::getFolderCode, code)
                .eq(Folder::getDelFlag, false));
        if (folder == null) {
            throw new BusinessException(404, "Folder not found");
        }
        return folder;
    }
}
