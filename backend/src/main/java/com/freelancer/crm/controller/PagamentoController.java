package com.freelancer.crm.controller;

import com.freelancer.crm.dto.request.PagamentoRequest;
import com.freelancer.crm.dto.response.PagamentoResponse;
import com.freelancer.crm.service.PagamentoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/pagamentos")
@RequiredArgsConstructor
public class PagamentoController {

    private final PagamentoService pagamentoService;

    @GetMapping("/projeto/{projetoId}")
    public ResponseEntity<List<PagamentoResponse>> buscarPorProjeto(@PathVariable UUID projetoId) {
        return ResponseEntity.ok(pagamentoService.buscarPorProjeto(projetoId));
    }

    @PostMapping
    public ResponseEntity<PagamentoResponse> registrar(@Valid @RequestBody PagamentoRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(pagamentoService.registrar(request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable UUID id) {
        pagamentoService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
