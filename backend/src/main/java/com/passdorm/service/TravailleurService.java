package com.passdorm.service;

import com.passdorm.entity.Travailleur;
import com.passdorm.repository.TravailleurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TravailleurService {

    @Autowired
    private TravailleurRepository repository;

    public List<Travailleur> getAll() {
        return repository.findAll();
    }

    public Travailleur save(Travailleur travailleur) {
        return repository.save(travailleur);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
