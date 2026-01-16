package com.example.demo.mapper;

import com.example.demo.dto.LeadDto;
import com.example.demo.entity.Interaction;
import com.example.demo.entity.Lead;

import java.util.stream.Collectors;

public class MapperClass {

    public static Lead toEntity(LeadDto dto) {
        Lead lead = new Lead();
        lead.setName(dto.getName());
        lead.setEmail(dto.getEmail());
        lead.setMobileNumber(dto.getMobileNumber());
        lead.setStatus(dto.getStatus());

        if (dto.getInteractions() != null) {
            lead.setInteractions(
                dto.getInteractions().stream().map(i -> {
                    Interaction in = new Interaction();
                    in.setMessage(i.getMessage());
                    in.setDate(i.getDate());
                    in.setLead(lead);
                    return in;
                }).collect(Collectors.toList())
            );
        }
        return lead;
    }

    public static LeadDto toDto(Lead lead) {
        LeadDto dto = new LeadDto();
        dto.setLeadId(lead.getLeadId());
        dto.setName(lead.getName());
        dto.setEmail(lead.getEmail());
        dto.setMobileNumber(lead.getMobileNumber());
        dto.setStatus(lead.getStatus());

        dto.setInteractions(
            lead.getInteractions().stream().map(i -> {
                LeadDto.InteractionDto idto = new LeadDto.InteractionDto();
                idto.setMessage(i.getMessage());
                idto.setDate(i.getDate());
                return idto;
            }).collect(Collectors.toList())
        );
        return dto;
    }
}
