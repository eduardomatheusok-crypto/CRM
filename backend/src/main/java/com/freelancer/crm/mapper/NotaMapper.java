package com.freelancer.crm.mapper;

import com.freelancer.crm.dto.request.NotaRequest;
import com.freelancer.crm.dto.response.NotaResponse;
import com.freelancer.crm.entity.Cliente;
import com.freelancer.crm.entity.Nota;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;

import java.util.List;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class NotaMapper {

    public static Nota toEntity(NotaRequest request, Cliente cliente) {
        return Nota.builder()
                .texto(request.getTexto())
                .cliente(cliente)
                .build();
    }

    public static NotaResponse toResponse(Nota entity) {
        return NotaResponse.builder()
                .id(entity.getId())
                .texto(entity.getTexto())
                .clienteId(entity.getCliente().getId())
                .clienteNome(entity.getCliente().getNome())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }

    public static List<NotaResponse> toResponseList(List<Nota> entities) {
        return entities.stream().map(NotaMapper::toResponse).toList();
    }
}
