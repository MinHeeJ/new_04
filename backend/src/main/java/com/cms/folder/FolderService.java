package com.cms.folder;

import java.util.List;

public interface FolderService {
    List<Folder> rootFolders();
    List<Folder> children(String code, Boolean portalMode);
    Folder create(Folder folder);
    Folder update(String code, Folder folder);
    void delete(String code);
}
