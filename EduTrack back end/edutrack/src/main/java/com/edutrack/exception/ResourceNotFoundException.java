package com.edutrack.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

// Annotation này sẽ tự động trả về HTTP Status 404 khi exception này được ném ra từ Controller
@ResponseStatus(HttpStatus.NOT_FOUND)
public class    ResourceNotFoundException extends RuntimeException {

    // Constructor nhận vào một thông báo lỗi
    public ResourceNotFoundException(String message) {
        super(message); // Gọi constructor của lớp cha (RuntimeException)
    }

    // Constructor nhận vào thông báo lỗi và nguyên nhân gốc (cause)
    public ResourceNotFoundException(String message, Throwable cause) {
        super(message, cause);
    }
}