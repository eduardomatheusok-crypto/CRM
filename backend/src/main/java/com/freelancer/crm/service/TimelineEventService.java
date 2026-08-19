package com.freelancer.crm.service;

import com.freelancer.crm.dto.request.TimelineEventRequest;
import com.freelancer.crm.dto.response.TimelineEventResponse;
import com.freelancer.crm.entity.Cliente;
import com.freelancer.crm.entity.TimelineEvent;
import com.freelancer.crm.mapper.TimelineEventMapper;
import com.freelancer.crm.repository.TimelineEventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TimelineEventService {

    private final TimelineEventRepository timelineEventRepository;
    private final ClienteService clienteService;

    @Transactional(readOnly = true)
    public List<TimelineEventResponse> buscarPorCliente(UUID clienteId) {
        clienteService.buscarEntidadePorId(clienteId);
        return TimelineEventMapper.toResponseList(timelineEventRepository.findByClienteIdOrderByCreatedAtDesc(clienteId));
    }

    @Transactional
    public TimelineEventResponse criar(TimelineEventRequest request) {
        Cliente cliente = clienteService.buscarEntidadePorId(request.getClienteId());
        TimelineEvent event = TimelineEventMapper.toEntity(request, cliente);
        TimelineEvent salvo = timelineEventRepository.save(event);
        return TimelineEventMapper.toResponse(salvo);
    }
}
