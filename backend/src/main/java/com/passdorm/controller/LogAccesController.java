package com.passdorm.controller;

import com.passdorm.entity.LogAcces;
import com.passdorm.service.LogAccesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/logs")
public class LogAccesController {

    @Autowired
    private LogAccesService service;

    @GetMapping
    public List<LogAcces> getAll() {
        return service.getAll();
    }
}
