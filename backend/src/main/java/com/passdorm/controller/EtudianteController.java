package com.passdorm.controller;

import com.passdorm.entity.Etudiante;
import com.passdorm.service.EtudianteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/etudiantes")
public class EtudianteController {

    @Autowired
    private EtudianteService service;

    @GetMapping
    public List<Etudiante> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Etudiante create(@RequestBody Etudiante etudiante) {
        return service.save(etudiante);
    }

    @PutMapping("/{id}")
    public Etudiante update(@PathVariable Long id, @RequestBody Etudiante etudiante) {
        etudiante.setId(id);
        return service.save(etudiante);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
