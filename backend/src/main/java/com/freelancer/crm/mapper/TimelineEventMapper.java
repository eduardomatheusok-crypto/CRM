package com.freelancer.crm.mapper;

import com.freelancer.crm.dto.request.TimelineEventRequest;
import com.freelancer.crm.dto.response.TimelineEventResponse;
import com.freelancer.crm.entity.Cliente;
import com.freelancer.crm.entity.TimelineEvent;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;

import java.util.List;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class TimelineEventMapper {

    public static TimelineEvent toEntity(TimelineEventRequest request, Cliente cliente) {
        return TimelineEvent.builder()
                .titulo(request.getTitulo())
                .descricao(request.getDescricao())
                .tipo(request.getTipo())
                .cliente(cliente)
                .build();
    }

    public static TimelineEventResponse toResponse(TimelineEvent entity) {
        return TimelineEventResponse.builder()
                .id(entity.getId())
                .titulo(entity.getTitulo())
                .descricao(entity.getDescricao())
                .tipo(entity.getTipo())
                .clienteId(entity.getCliente().getId())
                .clienteNome(entity.getCliente().getNome())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }

    public static List<TimelineEventResponse> toResponseList(List<TimelineEvent> entities) {
        return entities.stream().map(TimelineEventMapper::toResponse).toList();
    }
}
