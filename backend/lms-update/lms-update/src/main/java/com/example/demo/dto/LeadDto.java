package com.example.demo.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
public class LeadDto {

    private Long leadId;
    private String name;
    private String email;
    private Long mobileNumber;
    private String status;
    private List<InteractionDto> interactions;

    @Getter
    @Setter
    public static class InteractionDto {
        private String message;
        private LocalDateTime date;
    }
}
