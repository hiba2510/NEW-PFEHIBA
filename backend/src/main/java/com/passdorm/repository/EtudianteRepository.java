package com.passdorm.repository;

import com.passdorm.entity.Etudiante;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface EtudianteRepository extends JpaRepository<Etudiante, Long> {
    Optional<Etudiante> findByRfidUid(String rfidUid);
    Optional<Etudiante> findByCin(String cin);
}
