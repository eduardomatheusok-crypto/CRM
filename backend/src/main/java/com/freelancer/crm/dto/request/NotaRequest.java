package com.freelancer.crm.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NotaRequest {

    @NotBlank(message = "O texto da nota é obrigatório")
    private String texto;

    @NotNull(message = "O ID do cliente é obrigatório")
    private UUID clienteId;
}
