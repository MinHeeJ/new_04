package com.cms.attachment;

import com.cms.common.BusinessException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@Service
public class LocalStorageService {
    private final Path uploadRoot = Paths.get("./uploads").toAbsolutePath().normalize();

    public Path save(MultipartFile file, String storedName) {
        try {
            Files.createDirectories(uploadRoot);
            Path target = uploadRoot.resolve(storedName).normalize();
            if (!target.startsWith(uploadRoot)) {
                throw new BusinessException(400, "Invalid file path");
            }
            file.transferTo(target);
            return target;
        } catch (IOException e) {
            throw new BusinessException(500, "Failed to save file");
        }
    }

    public Path resolve(String storedName) {
        Path target = uploadRoot.resolve(storedName).normalize();
        if (!target.startsWith(uploadRoot)) {
            throw new BusinessException(400, "Invalid file path");
        }
        return target;
    }
}
