package com.example.demo.ems_backend.service;

import com.example.demo.ems_backend.dto.EmployeeDto;

import java.util.List;

public interface EmployeeService {

    EmployeeDto createEmployee(EmployeeDto employeeDto);

    EmployeeDto updateEmployee(Long employeeId,EmployeeDto employeeDto);

    void deleteEmployee(Long employeeId);

    List<EmployeeDto>getAllEmployees();

    EmployeeDto getEmployee(Long employeeId);
}
