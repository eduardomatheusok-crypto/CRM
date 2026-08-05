package com.freelancer.crm.service;

import com.freelancer.crm.dto.request.PagamentoRequest;
import com.freelancer.crm.dto.response.PagamentoResponse;
import com.freelancer.crm.entity.Pagamento;
import com.freelancer.crm.entity.Projeto;
import com.freelancer.crm.exception.ResourceNotFoundException;
import com.freelancer.crm.mapper.PagamentoMapper;
import com.freelancer.crm.repository.PagamentoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PagamentoService {

    private final PagamentoRepository pagamentoRepository;
    private final ProjetoService projetoService;

    @Transactional(readOnly = true)
    public List<PagamentoResponse> buscarPorProjeto(UUID projetoId) {
        // Garantir que projeto existe
        projetoService.buscarEntidadePorId(projetoId);
        return PagamentoMapper.toResponseList(pagamentoRepository.findByProjetoIdOrderByDataPagamentoDesc(projetoId));
    }

    @Transactional
    public PagamentoResponse registrar(PagamentoRequest request) {
        Projeto projeto = projetoService.buscarEntidadePorId(request.getProjetoId());
        Pagamento pagamento = PagamentoMapper.toEntity(request, projeto);
        Pagamento pagamentoSalvo = pagamentoRepository.save(pagamento);
        return PagamentoMapper.toResponse(pagamentoSalvo);
    }

    @Transactional
    public void deletar(UUID id) {
        Pagamento pagamento = pagamentoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pagamento", id));
        pagamentoRepository.delete(pagamento);
    }
}
