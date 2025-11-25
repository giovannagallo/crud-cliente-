// src/main/java/umc/devapp/crud_cliente/controller/ApiExceptionHandler.java
package umc.devapp.crud_cliente.controller;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import umc.devapp.crud_cliente.service.DuplicateCpfException;

import java.util.Map;

@RestControllerAdvice
public class ApiExceptionHandler {

    @ExceptionHandler(DuplicateCpfException.class)
    public ResponseEntity<Map<String, String>> handleDuplicateCpf(DuplicateCpfException ex) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(Map.of("error", "CPF já existe", "message", ex.getMessage()));
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Map<String, String>> handleIntegrity(DataIntegrityViolationException ex) {
        // fallback para qualquer violação de constraint no banco
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(Map.of("error", "Violação de integridade", "message", ex.getMostSpecificCause().getMessage()));
    }
}
