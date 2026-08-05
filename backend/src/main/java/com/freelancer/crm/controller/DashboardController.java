package com.freelancer.crm.controller;

import com.freelancer.crm.dto.response.DashboardResponse;
import com.freelancer.crm.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    public ResponseEntity<DashboardResponse> obterMétricas() {
        return ResponseEntity.ok(dashboardService.obterMétricas());
    }
}
