package com.freelancer.crm.repository;

import com.freelancer.crm.entity.Projeto;
import com.freelancer.crm.entity.enums.Prioridade;
import com.freelancer.crm.entity.enums.StatusProjeto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Repository
public interface ProjetoRepository extends JpaRepository<Projeto, UUID> {

    List<Projeto> findByStatus(StatusProjeto status);

    List<Projeto> findByPrioridade(Prioridade prioridade);

    List<Projeto> findByStatusIn(List<StatusProjeto> statuses);

    @Query("SELECT COALESCE(SUM(p.valor), 0) FROM Projeto p")
    BigDecimal sumValorTotal();

    @Query("SELECT COALESCE(SUM(pg.valor), 0) FROM Pagamento pg")
    BigDecimal sumTotalRecebido();

    @Query("""
            SELECT COALESCE(SUM(pg.valor), 0)
            FROM Pagamento pg
            WHERE MONTH(pg.dataPagamento) = MONTH(CURRENT_DATE)
              AND YEAR(pg.dataPagamento) = YEAR(CURRENT_DATE)
            """)
    BigDecimal sumReceitaMensal();

    long countByStatus(StatusProjeto status);

    long countByStatusIn(List<StatusProjeto> statuses);
}
