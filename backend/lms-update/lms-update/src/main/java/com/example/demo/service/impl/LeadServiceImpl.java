package com.example.demo.service.impl;

import com.example.demo.dto.LeadDto;
import com.example.demo.entity.Lead;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.mapper.MapperClass;
import com.example.demo.repository.LeadRepository;
import com.example.demo.service.LeadService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class LeadServiceImpl implements LeadService {

    private final LeadRepository leadRepository;

    @Override
    public LeadDto save(LeadDto dto) {
        Lead saved = leadRepository.save(MapperClass.toEntity(dto));
        return MapperClass.toDto(saved);
    }

    @Override
    public LeadDto update(Long id, LeadDto dto) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found: " + id));

        lead.setName(dto.getName());
        lead.setEmail(dto.getEmail());
        lead.setMobileNumber(dto.getMobileNumber());
        lead.setStatus(dto.getStatus());

        lead.getInteractions().clear();
        MapperClass.toEntity(dto).getInteractions()
                .forEach(i -> {
                    i.setLead(lead);
                    lead.getInteractions().add(i);
                });

        return MapperClass.toDto(leadRepository.save(lead));
    }

    @Override
    public LeadDto read(Long id) {
        return MapperClass.toDto(
                leadRepository.findById(id)
                        .orElseThrow(() -> new ResourceNotFoundException("Lead not found: " + id))
        );
    }

    @Override
    public List<LeadDto> readAll() {
        return leadRepository.findAll()
                .stream()
                .map(MapperClass::toDto)
                .collect(Collectors.toList());
    }



}
