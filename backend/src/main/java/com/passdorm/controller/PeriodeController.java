package com.passdorm.controller;

import com.passdorm.entity.Periode;
import com.passdorm.service.PeriodeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/periodes")
public class PeriodeController {

    @Autowired
    private PeriodeService service;

    @GetMapping
    public List<Periode> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Periode create(@RequestBody Periode periode) {
        return service.save(periode);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
