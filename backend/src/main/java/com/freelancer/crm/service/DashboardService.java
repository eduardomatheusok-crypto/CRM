package com.freelancer.crm.service;

import com.freelancer.crm.dto.response.DashboardResponse;
import com.freelancer.crm.entity.enums.StatusProjeto;
import com.freelancer.crm.repository.ClienteRepository;
import com.freelancer.crm.repository.ProjetoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ClienteRepository clienteRepository;
    private final ProjetoRepository projetoRepository;

    @Transactional(readOnly = true)
    public DashboardResponse obterMétricas() {
        long totalClientes = clienteRepository.count();
        long totalProjetos = projetoRepository.count();

        List<StatusProjeto> statusAndamento = List.of(
                StatusProjeto.NOVO_CONTATO,
                StatusProjeto.NEGOCIACAO,
                StatusProjeto.EM_DESENVOLVIMENTO
        );
        long projetosAndamento = projetoRepository.countByStatusIn(statusAndamento);

        List<StatusProjeto> statusFinalizados = List.of(
                StatusProjeto.FINALIZADO,
                StatusProjeto.PAGO
        );
        long projetosFinalizados = projetoRepository.countByStatusIn(statusFinalizados);

        BigDecimal valorPrevisto = projetoRepository.sumValorTotal();
        BigDecimal valorRecebido = projetoRepository.sumTotalRecebido();
        BigDecimal valorPendente = valorPrevisto.subtract(valorRecebido);
        if (valorPendente.compareTo(BigDecimal.ZERO) < 0) {
            valorPendente = BigDecimal.ZERO;
        }

        BigDecimal receitaMensal = projetoRepository.sumReceitaMensal();

        return DashboardResponse.builder()
                .totalClientes(totalClientes)
                .totalProjetos(totalProjetos)
                .projetosAndamento(projetosAndamento)
                .projetosFinalizados(projetosFinalizados)
                .valorPrevisto(valorPrevisto)
                .valorRecebido(valorRecebido)
                .valorPendente(valorPendente)
                .receitaMensal(receitaMensal)
                .build();
    }
}
