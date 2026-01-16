package com.example.demo.controller;

import com.example.demo.dto.LeadDto;
import com.example.demo.entity.Lead;
import com.example.demo.service.LeadService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin
@RestController
@RequestMapping("/api/v1/leads")
@AllArgsConstructor
public class LeadController {

    private LeadService leadService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Lead save(@RequestBody Lead lead) {
        return leadService.save(lead);
    }

    @PutMapping("/{leadId}")
    public ResponseEntity<Lead> updateLead(
            @PathVariable Long leadId,
            @RequestBody Lead lead) {

        return ResponseEntity.ok(leadService.update(leadId, lead));
    }

    @GetMapping("/{leadId}")
    public Lead read(@PathVariable Long leadId) {
        return leadService.read(leadId);
    }

    @GetMapping
    public LeadDto readAll() {
        return leadService.readAll();
    }
}
