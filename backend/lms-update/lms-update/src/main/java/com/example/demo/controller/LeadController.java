package com.example.demo.controller;

import com.example.demo.dto.LeadDto;
import com.example.demo.service.LeadService;
import lombok.AllArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/api/v1/leads")
@AllArgsConstructor
public class LeadController {

    private final LeadService leadService;

    @PostMapping
    public ResponseEntity<LeadDto> save(@RequestBody LeadDto dto) {
        return new ResponseEntity<>(leadService.save(dto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<LeadDto> update(
            @PathVariable Long id,
            @RequestBody LeadDto dto) {
        return ResponseEntity.ok(leadService.update(id, dto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<LeadDto> read(@PathVariable Long id) {
        return ResponseEntity.ok(leadService.read(id));
    }

    @GetMapping
    public ResponseEntity<List<LeadDto>> readAll() {
        return ResponseEntity.ok(leadService.readAll());
    }

}
