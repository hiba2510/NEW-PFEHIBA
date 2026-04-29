package com.passdorm.repository;

import com.passdorm.entity.Periode;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PeriodeRepository extends JpaRepository<Periode, Long> {
}
