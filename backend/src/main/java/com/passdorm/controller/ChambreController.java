package com.passdorm.controller;

import com.passdorm.entity.Chambre;
import com.passdorm.service.ChambreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chambres")
public class ChambreController {

    @Autowired
    private ChambreService service;

    @GetMapping
    public List<Chambre> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Chambre create(@RequestBody Chambre chambre) {
        return service.save(chambre);
    }
}
