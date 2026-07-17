package com.complaint.management.repository;

import com.complaint.management.model.Complaint;
import com.complaint.management.model.Status;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    List<Complaint> findByUserId(Long userId);

    List<Complaint> findByStatus(Status status);

    List<Complaint> findByCategory(String category);

    long countByStatus(Status status);
}
