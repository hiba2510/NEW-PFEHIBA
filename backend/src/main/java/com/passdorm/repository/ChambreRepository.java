package com.passdorm.repository;

import com.passdorm.entity.Chambre;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ChambreRepository extends JpaRepository<Chambre, Long> {
    Optional<Chambre> findByNumero(String numero);
}
