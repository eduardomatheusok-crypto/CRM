package com.freelancer.crm.dto.response;

import com.freelancer.crm.entity.enums.FormaPagamento;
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
public class PagamentoResponse {

    private final UUID id;
    private final BigDecimal valor;
    private final LocalDate dataPagamento;
    private final FormaPagamento formaPagamento;
    private final UUID projetoId;
    private final String projetoNome;
    private final LocalDateTime createdAt;
}
