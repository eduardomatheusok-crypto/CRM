package com.freelancer.crm.service;

import com.freelancer.crm.dto.request.ClienteRequest;
import com.freelancer.crm.dto.response.ClienteResponse;
import com.freelancer.crm.entity.Cliente;
import com.freelancer.crm.exception.ResourceNotFoundException;
import com.freelancer.crm.mapper.ClienteMapper;
import com.freelancer.crm.repository.ClienteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ClienteService {

    private final ClienteRepository clienteRepository;

    @Transactional(readOnly = true)
    public List<ClienteResponse> buscarTodos() {
        return ClienteMapper.toResponseList(clienteRepository.findAll());
    }

    @Transactional(readOnly = true)
    public ClienteResponse buscarPorId(UUID id) {
        Cliente cliente = buscarEntidadePorId(id);
        return ClienteMapper.toResponse(cliente);
    }

    @Transactional(readOnly = true)
    public List<ClienteResponse> buscarPorNome(String nome) {
        return ClienteMapper.toResponseList(clienteRepository.findByNomeContainingIgnoreCase(nome));
    }

    @Transactional(readOnly = true)
    public List<ClienteResponse> buscarPorEmpresa(String empresa) {
        return ClienteMapper.toResponseList(clienteRepository.findByEmpresaContainingIgnoreCase(empresa));
    }

    @Transactional
    public ClienteResponse criar(ClienteRequest request) {
        Cliente cliente = ClienteMapper.toEntity(request);
        Cliente clienteSalvo = clienteRepository.save(cliente);
        return ClienteMapper.toResponse(clienteSalvo);
    }

    @Transactional
    public ClienteResponse atualizar(UUID id, ClienteRequest request) {
        Cliente cliente = buscarEntidadePorId(id);
        ClienteMapper.updateEntity(cliente, request);
        Cliente clienteAtualizado = clienteRepository.save(cliente);
        return ClienteMapper.toResponse(clienteAtualizado);
    }

    @Transactional
    public ClienteResponse atualizarParcial(UUID id, String nome, String empresa, String email, String telefone) {
        Cliente cliente = buscarEntidadePorId(id);
        ClienteMapper.patchEntity(cliente, nome, empresa, email, telefone);
        Cliente clienteAtualizado = clienteRepository.save(cliente);
        return ClienteMapper.toResponse(clienteAtualizado);
    }

    @Transactional
    public void deletar(UUID id) {
        Cliente cliente = buscarEntidadePorId(id);
        clienteRepository.delete(cliente);
    }

    public Cliente buscarEntidadePorId(UUID id) {
        return clienteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cliente", id));
    }
}
