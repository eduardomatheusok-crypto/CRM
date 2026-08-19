package com.freelancer.crm.mapper;

import com.freelancer.crm.dto.request.ClienteRequest;
import com.freelancer.crm.dto.response.ClienteResponse;
import com.freelancer.crm.entity.Cliente;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;

import java.util.List;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class ClienteMapper {

    public static Cliente toEntity(ClienteRequest request) {
        return Cliente.builder()
                .nome(request.getNome())
                .empresa(request.getEmpresa())
                .email(request.getEmail())
                .telefone(request.getTelefone())
                .build();
    }

    public static void updateEntity(Cliente entity, ClienteRequest request) {
        entity.setNome(request.getNome());
        entity.setEmpresa(request.getEmpresa());
        entity.setEmail(request.getEmail());
        entity.setTelefone(request.getTelefone());
    }

    public static void patchEntity(Cliente entity, String nome, String empresa, String email, String telefone) {
        if (nome != null) entity.setNome(nome);
        if (empresa != null) entity.setEmpresa(empresa);
        if (email != null) entity.setEmail(email);
        if (telefone != null) entity.setTelefone(telefone);
    }

    public static ClienteResponse toResponse(Cliente entity) {
        return ClienteResponse.builder()
                .id(entity.getId())
                .nome(entity.getNome())
                .empresa(entity.getEmpresa())
                .email(entity.getEmail())
                .telefone(entity.getTelefone())
                .totalProjetos(entity.getProjetos() != null ? entity.getProjetos().size() : 0)
                .totalNotas(entity.getNotas() != null ? entity.getNotas().size() : 0)
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }

    public static List<ClienteResponse> toResponseList(List<Cliente> entities) {
        return entities.stream().map(ClienteMapper::toResponse).toList();
    }
}
