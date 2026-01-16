package com.example.demo.service;

import com.example.demo.dto.LeadDto;

import java.util.List;

public interface LeadService {

    LeadDto save(LeadDto leadDto);
    LeadDto update(Long id, LeadDto leadDto);
    LeadDto read(Long id);
    List<LeadDto> readAll();
}
