package com.freelancer.crm.controller;

import com.freelancer.crm.dto.request.TimelineEventRequest;
import com.freelancer.crm.dto.response.TimelineEventResponse;
import com.freelancer.crm.service.TimelineEventService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/timeline")
@RequiredArgsConstructor
public class TimelineEventController {

    private final TimelineEventService timelineEventService;

    @GetMapping("/cliente/{clienteId}")
    public ResponseEntity<List<TimelineEventResponse>> buscarPorCliente(@PathVariable UUID clienteId) {
        return ResponseEntity.ok(timelineEventService.buscarPorCliente(clienteId));
    }

    @PostMapping
    public ResponseEntity<TimelineEventResponse> criar(@Valid @RequestBody TimelineEventRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(timelineEventService.criar(request));
    }
}
