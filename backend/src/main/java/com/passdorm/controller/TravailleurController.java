package com.passdorm.controller;

import com.passdorm.entity.Travailleur;
import com.passdorm.service.TravailleurService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/travailleurs")
public class TravailleurController {

    @Autowired
    private TravailleurService service;

    @GetMapping
    public List<Travailleur> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Travailleur create(@RequestBody Travailleur travailleur) {
        return service.save(travailleur);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
