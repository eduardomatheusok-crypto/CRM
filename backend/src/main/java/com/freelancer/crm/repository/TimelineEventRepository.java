package com.freelancer.crm.repository;

import com.freelancer.crm.entity.TimelineEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface TimelineEventRepository extends JpaRepository<TimelineEvent, UUID> {

    List<TimelineEvent> findByClienteIdOrderByCreatedAtDesc(UUID clienteId);
}
