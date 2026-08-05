package com.freelancer.crm.service;

import com.freelancer.crm.dto.request.NotaRequest;
import com.freelancer.crm.dto.response.NotaResponse;
import com.freelancer.crm.entity.Cliente;
import com.freelancer.crm.entity.Nota;
import com.freelancer.crm.exception.ResourceNotFoundException;
import com.freelancer.crm.mapper.NotaMapper;
import com.freelancer.crm.repository.NotaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotaService {

    private final NotaRepository notaRepository;
    private final ClienteService clienteService;

    @Transactional(readOnly = true)
    public List<NotaResponse> buscarPorCliente(UUID clienteId) {
        clienteService.buscarEntidadePorId(clienteId);
        return NotaMapper.toResponseList(notaRepository.findByClienteIdOrderByCreatedAtDesc(clienteId));
    }

    @Transactional
    public NotaResponse criar(NotaRequest request) {
        Cliente cliente = clienteService.buscarEntidadePorId(request.getClienteId());
        Nota nota = NotaMapper.toEntity(request, cliente);
        Nota notaSalva = notaRepository.save(nota);
        return NotaMapper.toResponse(notaSalva);
    }

    @Transactional
    public void deletar(UUID id) {
        Nota nota = notaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Nota", id));
        notaRepository.delete(nota);
    }
}
