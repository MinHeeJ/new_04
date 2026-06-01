package com.cms.attachment;

import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface AttachmentService {
    Attachment upload(MultipartFile file);
    Attachment get(String code);
    List<Attachment> query(String refType, String refCode);
    Resource download(String code);
    void delete(String code);
}
