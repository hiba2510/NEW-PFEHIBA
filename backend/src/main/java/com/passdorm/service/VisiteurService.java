package com.passdorm.service;

import com.passdorm.entity.Visiteur;
import com.passdorm.repository.VisiteurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VisiteurService {

    @Autowired
    private VisiteurRepository repository;

    public List<Visiteur> getAll() {
        return repository.findAll();
    }

    public Visiteur save(Visiteur visiteur) {
        return repository.save(visiteur);
    }
}
