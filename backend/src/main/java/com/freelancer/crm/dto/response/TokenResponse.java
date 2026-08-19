package com.freelancer.crm.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class TokenResponse {

    private final String token;
    private final String type = "Bearer";
    private final String username;
}
