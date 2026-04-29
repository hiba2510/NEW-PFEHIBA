package com.passdorm.service;

import com.passdorm.entity.Etudiante;
import com.passdorm.repository.EtudianteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EtudianteService {

    @Autowired
    private EtudianteRepository repository;

    public List<Etudiante> getAll() {
        return repository.findAll();
    }

    public Etudiante save(Etudiante etudiante) {
        return repository.save(etudiante);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
