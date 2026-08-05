package com.freelancer.crm.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
@Builder
@AllArgsConstructor
public class DashboardResponse {

    private final long totalClientes;
    private final long totalProjetos;
    private final long projetosAndamento;
    private final long projetosFinalizados;
    private final BigDecimal valorPrevisto;
    private final BigDecimal valorRecebido;
    private final BigDecimal valorPendente;
    private final BigDecimal receitaMensal;
}
