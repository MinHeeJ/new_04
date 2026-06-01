package com.cms.attachment;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.cms.common.BusinessException;
import lombok.RequiredArgsConstructor;
import org.apache.tika.Tika;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Path;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AttachmentServiceImpl implements AttachmentService {
    private final AttachmentMapper attachmentMapper;
    private final LocalStorageService localStorageService;
    private final JdbcTemplate jdbcTemplate;
    private final Tika tika = new Tika();

    @Value("${cms.attachment.max-size:10485760}")
    private long maxSize;

    @Value("${cms.attachment.allowed-extensions:jpg,jpeg,png,gif,pdf,doc,docx,xls,xlsx,txt,md}")
    private String allowedExtensions;

    @Override
    @Transactional
    public Attachment upload(MultipartFile file) {
        validate(file);
        String originalName = file.getOriginalFilename();
        String extension = extension(originalName);
        String code = "att-" + UUID.randomUUID();
        String storedName = code + (extension.isEmpty() ? "" : "." + extension);
        Path saved = localStorageService.save(file, storedName);

        Attachment attachment = new Attachment();
        attachment.setAttachmentCode(code);
        attachment.setOriginalName(originalName);
        attachment.setStoredName(storedName);
        attachment.setFileUrl("/api/attachments/" + code);
        attachment.setDownloadUrl("/api/attachments/download?code=" + code);
        attachment.setMimeType(detectMime(file));
        attachment.setFileSize(file.getSize());
        attachment.setStorageType("local");
        attachment.setDelFlag(false);
        attachmentMapper.insert(attachment);
        return attachment;
    }

    @Override
    public Attachment get(String code) {
        Attachment attachment = attachmentMapper.selectOne(new LambdaQueryWrapper<Attachment>()
                .eq(Attachment::getAttachmentCode, code)
                .eq(Attachment::getDelFlag, false));
        if (attachment == null) {
            throw new BusinessException(404, "Attachment not found");
        }
        return attachment;
    }

    @Override
    public List<Attachment> query(String refType, String refCode) {
        if (StringUtils.hasText(refType) && StringUtils.hasText(refCode)) {
            List<String> codes = jdbcTemplate.queryForList(
                    "SELECT attachment_code FROM cms_attachment_ref WHERE ref_type = ? AND ref_code = ? ORDER BY created_at DESC",
                    String.class, refType, refCode);
            if (codes.isEmpty()) return List.of();
            return attachmentMapper.selectList(new LambdaQueryWrapper<Attachment>()
                    .in(Attachment::getAttachmentCode, codes)
                    .eq(Attachment::getDelFlag, false));
        }
        return attachmentMapper.selectList(new LambdaQueryWrapper<Attachment>()
                .eq(Attachment::getDelFlag, false)
                .orderByDesc(Attachment::getCreatedAt));
    }

    @Override
    public Resource download(String code) {
        Attachment attachment = get(code);
        FileSystemResource resource = new FileSystemResource(localStorageService.resolve(attachment.getStoredName()));
        if (!resource.exists()) {
            throw new BusinessException(404, "File not found");
        }
        return resource;
    }

    @Override
    @Transactional
    public void delete(String code) {
        Attachment attachment = get(code);
        attachment.setDelFlag(true);
        attachmentMapper.updateById(attachment);
    }

    private void validate(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BusinessException(400, "File is required");
        }
        if (file.getSize() > maxSize) {
            throw new BusinessException(400, "File exceeds 10MB limit");
        }
        String extension = extension(file.getOriginalFilename());
        Set<String> allowed = Arrays.stream(allowedExtensions.split(","))
                .map(s -> s.trim().toLowerCase(Locale.ROOT))
                .collect(Collectors.toSet());
        if (!allowed.contains(extension)) {
            throw new BusinessException(400, "File extension is not allowed");
        }
        String mime = detectMime(file);
        if (!isAllowedMime(extension, mime)) {
            throw new BusinessException(400, "File MIME type is not allowed");
        }
    }

    private boolean isAllowedMime(String extension, String mime) {
        if (mime == null) return false;
        if (Set.of("jpg", "jpeg", "png", "gif").contains(extension)) return mime.startsWith("image/");
        if ("pdf".equals(extension)) return "application/pdf".equals(mime);
        if (Set.of("txt", "md").contains(extension)) return mime.startsWith("text/") || "application/octet-stream".equals(mime);
        if (Set.of("doc", "docx", "xls", "xlsx").contains(extension)) {
            return mime.contains("msword") || mime.contains("officedocument") || mime.contains("excel") || "application/zip".equals(mime) || "application/octet-stream".equals(mime);
        }
        return false;
    }

    private String detectMime(MultipartFile file) {
        try {
            String detected = tika.detect(file.getInputStream(), file.getOriginalFilename());
            return StringUtils.hasText(detected) ? detected : file.getContentType();
        } catch (Exception e) {
            return file.getContentType();
        }
    }

    private String extension(String name) {
        if (!StringUtils.hasText(name) || !name.contains(".")) {
            return "";
        }
        return name.substring(name.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
    }
}
