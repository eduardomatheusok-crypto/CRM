package com.freelancer.crm.dto.response;

import com.freelancer.crm.entity.enums.Prioridade;
import com.freelancer.crm.entity.enums.StatusProjeto;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Builder
@AllArgsConstructor
public class ProjetoResponse {

    private final UUID id;
    private final String nome;
    private final BigDecimal valor;
    private final LocalDate dataInicio;
    private final LocalDate prazoEntrega;
    private final Prioridade prioridade;
    private final StatusProjeto status;
    private final String observacoes;
    private final UUID clienteId;
    private final String clienteNome;
    private final BigDecimal totalRecebido;
    private final LocalDateTime createdAt;
    private final LocalDateTime updatedAt;
}
