package com.freelancer.crm.mapper;

import com.freelancer.crm.dto.request.PagamentoRequest;
import com.freelancer.crm.dto.response.PagamentoResponse;
import com.freelancer.crm.entity.Pagamento;
import com.freelancer.crm.entity.Projeto;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;

import java.util.List;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class PagamentoMapper {

    public static Pagamento toEntity(PagamentoRequest request, Projeto projeto) {
        return Pagamento.builder()
                .valor(request.getValor())
                .dataPagamento(request.getDataPagamento())
                .formaPagamento(request.getFormaPagamento())
                .projeto(projeto)
                .build();
    }

    public static PagamentoResponse toResponse(Pagamento entity) {
        return PagamentoResponse.builder()
                .id(entity.getId())
                .valor(entity.getValor())
                .dataPagamento(entity.getDataPagamento())
                .formaPagamento(entity.getFormaPagamento())
                .projetoId(entity.getProjeto().getId())
                .projetoNome(entity.getProjeto().getNome())
                .createdAt(entity.getCreatedAt())
                .build();
    }

    public static List<PagamentoResponse> toResponseList(List<Pagamento> entities) {
        return entities.stream().map(PagamentoMapper::toResponse).toList();
    }
}
