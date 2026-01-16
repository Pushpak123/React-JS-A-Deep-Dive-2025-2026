package com.example.demo.service;

import com.example.demo.dto.LeadDto;
import com.example.demo.entity.Interaction;
import com.example.demo.entity.Lead;
import com.example.demo.repository.LeadRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class LeadService {

    private LeadRepository leadRepository;

    // CREATE LEAD
    public Lead save(Lead lead) {

        if (lead.getInteractions() != null) {
            for (Interaction i : lead.getInteractions()) {
                i.setLead(lead);
            }
        }

        return leadRepository.save(lead);
    }

    // UPDATE LEAD (NO DUPLICATES)

    public Lead update(Long leadId, Lead incoming) {

        Lead lead = leadRepository.findById(leadId)
                .orElseThrow(() -> new RuntimeException("Lead not found"));

        // update basic fields
        lead.setName(incoming.getName());
        lead.setEmail(incoming.getEmail());
        lead.setMobileNumber(incoming.getMobileNumber());
        lead.setStatus(incoming.getStatus());

        // 🔥 VERY IMPORTANT: clear existing interactions
        lead.getInteractions().clear();

        // 🔥 re-add interactions from request
        if (incoming.getInteractions() != null) {
            for (Interaction i : incoming.getInteractions()) {

                Interaction interaction = new Interaction();
                interaction.setMessage(i.getMessage());
                interaction.setDate(i.getDate());
                interaction.setLead(lead);

                lead.getInteractions().add(interaction);
            }
        }

        return leadRepository.save(lead);
    }


    public Lead read(Long leadId) {
        return leadRepository.findById(leadId).orElse(null);
    }

    public LeadDto readAll() {
        LeadDto dto = new LeadDto();
        dto.setLeads(leadRepository.findAll()); // JpaRepository returns List
        return dto;
    }


}
