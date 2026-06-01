package com.cms.attachment;

import com.cms.common.Result;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequestMapping("/api/attachments")
@RequiredArgsConstructor
public class AttachmentController {
    private final AttachmentService attachmentService;

    @PostMapping("/upload")
    public Result<Attachment> upload(@RequestParam("file") MultipartFile file) {
        return Result.ok(attachmentService.upload(file));
    }

    @GetMapping("/{code}")
    public Result<Attachment> get(@PathVariable String code) {
        return Result.ok(attachmentService.get(code));
    }

    @GetMapping("/query")
    public Result<List<Attachment>> query(@RequestParam(required = false) String refType,
                                          @RequestParam(required = false) String refCode) {
        return Result.ok(attachmentService.query(refType, refCode));
    }

    @GetMapping("/download")
    public ResponseEntity<Resource> download(@RequestParam String code) {
        Attachment attachment = attachmentService.get(code);
        Resource resource = attachmentService.download(code);
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(attachment.getMimeType()))
                .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.attachment()
                        .filename(attachment.getOriginalName(), StandardCharsets.UTF_8)
                        .build().toString())
                .body(resource);
    }

    @DeleteMapping("/{code}")
    public Result<Void> delete(@PathVariable String code) {
        attachmentService.delete(code);
        return Result.ok();
    }
}
