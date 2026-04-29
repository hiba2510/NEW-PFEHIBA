package com.passdorm.controller;

import com.passdorm.entity.Visiteur;
import com.passdorm.service.VisiteurService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/visiteurs")
public class VisiteurController {

    @Autowired
    private VisiteurService service;

    @GetMapping
    public List<Visiteur> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Visiteur create(@RequestBody Visiteur visiteur) {
        return service.save(visiteur);
    }
}
