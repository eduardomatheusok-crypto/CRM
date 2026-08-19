package com.freelancer.crm.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Builder
@AllArgsConstructor
public class TimelineEventResponse {

    private final UUID id;
    private final String titulo;
    private final String descricao;
    private final String tipo;
    private final UUID clienteId;
    private final String clienteNome;
    private final LocalDateTime createdAt;
    private final LocalDateTime updatedAt;
}
