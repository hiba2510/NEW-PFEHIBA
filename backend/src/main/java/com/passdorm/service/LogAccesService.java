package com.passdorm.service;

import com.passdorm.entity.LogAcces;
import com.passdorm.repository.LogAccesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LogAccesService {

    @Autowired
    private LogAccesRepository repository;

    public List<LogAcces> getAll() {
        return repository.findAll();
    }
}
