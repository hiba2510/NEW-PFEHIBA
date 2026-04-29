package com.passdorm.repository;

import com.passdorm.entity.Travailleur;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface TravailleurRepository extends JpaRepository<Travailleur, Long> {
    Optional<Travailleur> findByRfidUid(String rfidUid);
}
