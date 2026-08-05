package com.freelancer.crm.repository;

import com.freelancer.crm.entity.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ClienteRepository extends JpaRepository<Cliente, UUID> {

    List<Cliente> findByNomeContainingIgnoreCase(String nome);

    List<Cliente> findByEmpresaContainingIgnoreCase(String empresa);
}
