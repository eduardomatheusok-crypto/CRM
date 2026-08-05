package com.freelancer.crm.dto.request;

import com.freelancer.crm.entity.enums.Prioridade;
import com.freelancer.crm.entity.enums.StatusProjeto;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjetoRequest {

    @NotBlank(message = "O nome do projeto é obrigatório")
    private String nome;

    @NotNull(message = "O valor do projeto é obrigatório")
    @Positive(message = "O valor deve ser positivo")
    private BigDecimal valor;

    private LocalDate dataInicio;

    private LocalDate prazoEntrega;

    @NotNull(message = "A prioridade é obrigatória")
    private Prioridade prioridade;

    @NotNull(message = "O status é obrigatório")
    private StatusProjeto status;

    private String observacoes;

    @NotNull(message = "O ID do cliente é obrigatório")
    private UUID clienteId;
}
