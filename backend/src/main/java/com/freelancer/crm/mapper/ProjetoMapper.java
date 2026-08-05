package com.freelancer.crm.mapper;

import com.freelancer.crm.dto.request.ProjetoRequest;
import com.freelancer.crm.dto.response.ProjetoResponse;
import com.freelancer.crm.entity.Cliente;
import com.freelancer.crm.entity.Projeto;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class ProjetoMapper {

    public static Projeto toEntity(ProjetoRequest request, Cliente cliente) {
        return Projeto.builder()
                .nome(request.getNome())
                .valor(request.getValor())
                .dataInicio(request.getDataInicio())
                .prazoEntrega(request.getPrazoEntrega())
                .prioridade(request.getPrioridade())
                .status(request.getStatus())
                .observacoes(request.getObservacoes())
                .cliente(cliente)
                .build();
    }

    public static void updateEntity(Projeto entity, ProjetoRequest request) {
        entity.setNome(request.getNome());
        entity.setValor(request.getValor());
        entity.setDataInicio(request.getDataInicio());
        entity.setPrazoEntrega(request.getPrazoEntrega());
        entity.setPrioridade(request.getPrioridade());
        entity.setStatus(request.getStatus());
        entity.setObservacoes(request.getObservacoes());
    }

    public static ProjetoResponse toResponse(Projeto entity) {
        BigDecimal totalRecebido = entity.getPagamentos() != null
                ? entity.getPagamentos().stream()
                    .map(p -> p.getValor())
                    .reduce(BigDecimal.ZERO, BigDecimal::add)
                : BigDecimal.ZERO;

        return ProjetoResponse.builder()
                .id(entity.getId())
                .nome(entity.getNome())
                .valor(entity.getValor())
                .dataInicio(entity.getDataInicio())
                .prazoEntrega(entity.getPrazoEntrega())
                .prioridade(entity.getPrioridade())
                .status(entity.getStatus())
                .observacoes(entity.getObservacoes())
                .clienteId(entity.getCliente().getId())
                .clienteNome(entity.getCliente().getNome())
                .totalRecebido(totalRecebido)
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }

    public static List<ProjetoResponse> toResponseList(List<Projeto> entities) {
        return entities.stream().map(ProjetoMapper::toResponse).toList();
    }
}
