package com.example.demo.dto;

import com.example.demo.entity.Lead;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter

public class LeadDto {
    private Iterable<Lead>leads;

}
