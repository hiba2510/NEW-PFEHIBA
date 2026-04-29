package com.passdorm.controller;

import com.passdorm.dto.AccessRequest;
import com.passdorm.dto.AccessResponse;
import com.passdorm.service.AccessControlService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/acces")
public class AccesController {

    @Autowired
    private AccessControlService accessControlService;

    // Simulation RFID Scanner / Tourniquet
    @PostMapping("/check")
    public ResponseEntity<AccessResponse> verifyAccess(@RequestBody AccessRequest request) {
        return ResponseEntity.ok(accessControlService.handleRfidScan(request));
    }
}
