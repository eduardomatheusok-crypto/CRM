package com.freelancer.crm.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Builder
@AllArgsConstructor
public class ClienteResponse {

    private final UUID id;
    private final String nome;
    private final String empresa;
    private final String email;
    private final String telefone;
    private final int totalProjetos;
    private final int totalNotas;
    private final LocalDateTime createdAt;
    private final LocalDateTime updatedAt;
}
