package com.freelancer.crm.service;

import com.freelancer.crm.dto.request.ProjetoRequest;
import com.freelancer.crm.dto.response.ProjetoResponse;
import com.freelancer.crm.entity.Cliente;
import com.freelancer.crm.entity.Projeto;
import com.freelancer.crm.entity.enums.Prioridade;
import com.freelancer.crm.entity.enums.StatusProjeto;
import com.freelancer.crm.exception.ResourceNotFoundException;
import com.freelancer.crm.mapper.ProjetoMapper;
import com.freelancer.crm.repository.ProjetoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProjetoService {

    private final ProjetoRepository projetoRepository;
    private final ClienteService clienteService;

    @Transactional(readOnly = true)
    public List<ProjetoResponse> buscarTodos() {
        return ProjetoMapper.toResponseList(projetoRepository.findAll());
    }

    @Transactional(readOnly = true)
    public ProjetoResponse buscarPorId(UUID id) {
        Projeto projeto = buscarEntidadePorId(id);
        return ProjetoMapper.toResponse(projeto);
    }

    @Transactional(readOnly = true)
    public List<ProjetoResponse> buscarPorStatus(StatusProjeto status) {
        return ProjetoMapper.toResponseList(projetoRepository.findByStatus(status));
    }

    @Transactional(readOnly = true)
    public List<ProjetoResponse> buscarPorPrioridade(Prioridade prioridade) {
        return ProjetoMapper.toResponseList(projetoRepository.findByPrioridade(prioridade));
    }

    @Transactional(readOnly = true)
    public List<ProjetoResponse> buscarAtivos() {
        List<StatusProjeto> statusAtivos = List.of(
                StatusProjeto.NOVO_CONTATO,
                StatusProjeto.NEGOCIACAO,
                StatusProjeto.EM_DESENVOLVIMENTO
        );
        return ProjetoMapper.toResponseList(projetoRepository.findByStatusIn(statusAtivos));
    }

    @Transactional(readOnly = true)
    public List<ProjetoResponse> buscarFinalizados() {
        List<StatusProjeto> statusFinalizados = List.of(
                StatusProjeto.FINALIZADO,
                StatusProjeto.PAGO
        );
        return ProjetoMapper.toResponseList(projetoRepository.findByStatusIn(statusFinalizados));
    }

    @Transactional
    public ProjetoResponse criar(ProjetoRequest request) {
        Cliente cliente = clienteService.buscarEntidadePorId(request.getClienteId());
        Projeto projeto = ProjetoMapper.toEntity(request, cliente);
        Projeto projetoSalvo = projetoRepository.save(projeto);
        return ProjetoMapper.toResponse(projetoSalvo);
    }

    @Transactional
    public ProjetoResponse atualizar(UUID id, ProjetoRequest request) {
        Projeto projeto = buscarEntidadePorId(id);
        if (!projeto.getCliente().getId().equals(request.getClienteId())) {
            Cliente novoCliente = clienteService.buscarEntidadePorId(request.getClienteId());
            projeto.setCliente(novoCliente);
        }
        ProjetoMapper.updateEntity(projeto, request);
        Projeto projetoAtualizado = projetoRepository.save(projeto);
        return ProjetoMapper.toResponse(projetoAtualizado);
    }

    @Transactional
    public ProjetoResponse atualizarStatus(UUID id, StatusProjeto status) {
        Projeto projeto = buscarEntidadePorId(id);
        projeto.setStatus(status);
        return ProjetoMapper.toResponse(projetoRepository.save(projeto));
    }

    @Transactional
    public ProjetoResponse atualizarFinanceiro(UUID id, java.math.BigDecimal valor, java.util.UUID clienteId) {
        Projeto projeto = buscarEntidadePorId(id);
        if (clienteId != null && !projeto.getCliente().getId().equals(clienteId)) {
            projeto.setCliente(clienteService.buscarEntidadePorId(clienteId));
        }
        if (valor != null) {
            projeto.setValor(valor);
        }
        return ProjetoMapper.toResponse(projetoRepository.save(projeto));
    }

    @Transactional
    public void deletar(UUID id) {
        Projeto projeto = buscarEntidadePorId(id);
        projetoRepository.delete(projeto);
    }

    public Projeto buscarEntidadePorId(UUID id) {
        return projetoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Projeto", id));
    }
}
