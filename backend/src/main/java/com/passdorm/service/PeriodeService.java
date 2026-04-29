package com.passdorm.service;

import com.passdorm.entity.Periode;
import com.passdorm.repository.PeriodeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PeriodeService {

    @Autowired
    private PeriodeRepository repository;

    public List<Periode> getAll() {
        return repository.findAll();
    }

    public Periode save(Periode periode) {
        return repository.save(periode);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
