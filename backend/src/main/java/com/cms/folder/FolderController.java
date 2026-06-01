package com.cms.folder;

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
@RequestMapping("/api/folders")
@RequiredArgsConstructor
public class FolderController {
    private final FolderService folderService;

    @GetMapping("/root")
    public Result<List<Folder>> rootFolders() {
        return Result.ok(folderService.rootFolders());
    }

    @GetMapping("/{code}/children")
    public Result<List<Folder>> children(@PathVariable String code, @RequestParam(required = false) Boolean portalMode) {
        return Result.ok(folderService.children(code, portalMode));
    }

    @PostMapping
    public Result<Folder> create(@RequestBody Folder folder) {
        return Result.ok(folderService.create(folder));
    }

    @PutMapping("/{code}")
    public Result<Folder> update(@PathVariable String code, @RequestBody Folder folder) {
        return Result.ok(folderService.update(code, folder));
    }

    @DeleteMapping("/{code}")
    public Result<Void> delete(@PathVariable String code) {
        folderService.delete(code);
        return Result.ok();
    }
}
