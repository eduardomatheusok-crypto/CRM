package com.freelancer.crm.repository;

import com.freelancer.crm.entity.Pagamento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PagamentoRepository extends JpaRepository<Pagamento, UUID> {

    List<Pagamento> findByProjetoIdOrderByDataPagamentoDesc(UUID projetoId);
}
