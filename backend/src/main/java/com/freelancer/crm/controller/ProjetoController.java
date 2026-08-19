package com.freelancer.crm.controller;

import com.freelancer.crm.dto.request.ProjetoRequest;
import com.freelancer.crm.dto.response.ProjetoResponse;
import com.freelancer.crm.entity.enums.Prioridade;
import com.freelancer.crm.entity.enums.StatusProjeto;
import com.freelancer.crm.service.ProjetoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/projetos")
@RequiredArgsConstructor
public class ProjetoController {

    private final ProjetoService projetoService;

    @GetMapping
    public ResponseEntity<List<ProjetoResponse>> listarTodos() {
        return ResponseEntity.ok(projetoService.buscarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProjetoResponse> buscarPorId(@PathVariable UUID id) {
        return ResponseEntity.ok(projetoService.buscarPorId(id));
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<ProjetoResponse>> buscarPorStatus(@PathVariable StatusProjeto status) {
        return ResponseEntity.ok(projetoService.buscarPorStatus(status));
    }

    @GetMapping("/prioridade/{prioridade}")
    public ResponseEntity<List<ProjetoResponse>> buscarPorPrioridade(@PathVariable Prioridade prioridade) {
        return ResponseEntity.ok(projetoService.buscarPorPrioridade(prioridade));
    }

    @GetMapping("/ativos")
    public ResponseEntity<List<ProjetoResponse>> buscarAtivos() {
        return ResponseEntity.ok(projetoService.buscarAtivos());
    }

    @GetMapping("/finalizados")
    public ResponseEntity<List<ProjetoResponse>> buscarFinalizados() {
        return ResponseEntity.ok(projetoService.buscarFinalizados());
    }

    @PostMapping
    public ResponseEntity<ProjetoResponse> criar(@Valid @RequestBody ProjetoRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(projetoService.criar(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProjetoResponse> atualizar(
            @PathVariable UUID id,
            @Valid @RequestBody ProjetoRequest request) {
        return ResponseEntity.ok(projetoService.atualizar(id, request));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ProjetoResponse> atualizarStatus(
            @PathVariable UUID id,
            @RequestParam StatusProjeto status) {
        return ResponseEntity.ok(projetoService.atualizarStatus(id, status));
    }

    @PatchMapping("/{id}/financeiro")
    public ResponseEntity<ProjetoResponse> atualizarFinanceiro(
            @PathVariable UUID id,
            @RequestParam(required = false) java.math.BigDecimal valor,
            @RequestParam(required = false) UUID clienteId) {
        return ResponseEntity.ok(projetoService.atualizarFinanceiro(id, valor, clienteId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable UUID id) {
        projetoService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
