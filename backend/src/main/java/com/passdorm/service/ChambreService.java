package com.passdorm.service;

import com.passdorm.entity.Chambre;
import com.passdorm.repository.ChambreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChambreService {

    @Autowired
    private ChambreRepository repository;

    public List<Chambre> getAll() {
        return repository.findAll();
    }

    public Chambre save(Chambre chambre) {
        return repository.save(chambre);
    }
}
