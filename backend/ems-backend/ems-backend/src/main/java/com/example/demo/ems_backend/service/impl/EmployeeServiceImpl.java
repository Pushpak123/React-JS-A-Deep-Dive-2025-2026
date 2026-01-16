package com.example.demo.ems_backend.service.impl;

import com.example.demo.ems_backend.dto.EmployeeDto;
import com.example.demo.ems_backend.entity.Employee;
import com.example.demo.ems_backend.exception.ResourceNotFoundException;
import com.example.demo.ems_backend.mapper.EmployeeMapper;
import com.example.demo.ems_backend.repository.EmployeeRepository;
import com.example.demo.ems_backend.service.EmployeeService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {
    private EmployeeRepository employeeRepository;

    @Override
    public EmployeeDto createEmployee(EmployeeDto employeeDto) {
        Employee employee= EmployeeMapper.mapToEmployee(employeeDto);
        Employee savedEmployee=employeeRepository.save(employee);
        EmployeeDto savedEmployeeDto=EmployeeMapper.mapToEmployeeDto(savedEmployee);
        return savedEmployeeDto;
    }

    @Override
    public EmployeeDto updateEmployee(Long employeeId, EmployeeDto employeeDto) {
        Employee employee=employeeRepository.findById(employeeId).
                orElseThrow(()->new ResourceNotFoundException("employee not exists:"+employeeId));
        employee.setFirstName(employeeDto.getFirstName());
        employee.setLastName(employeeDto.getLastName());
        employee.setEmail(employeeDto.getEmail());
        employee.setAge(employeeDto.getAge());
        Employee updateEmployee=employeeRepository.save(employee);
        return EmployeeMapper.mapToEmployeeDto(updateEmployee);

    }

    @Override
    public void deleteEmployee(Long employeeId) {
        Employee employee=employeeRepository.findById(employeeId).
                orElseThrow(()->new ResourceNotFoundException("employee not exists:"+employeeId));
        employeeRepository.delete(employee);
    }

    @Override
    public List<EmployeeDto> getAllEmployees() {
        List<Employee>employees=employeeRepository.findAll();
        return employees.stream().map(employee->EmployeeMapper.mapToEmployeeDto(employee)).collect(Collectors.toList());
    }

    @Override
    public EmployeeDto getEmployee(Long employeeId) {
        Employee employee=employeeRepository.findById(employeeId).
                orElseThrow(()->new ResourceNotFoundException("employee not exists:"+employeeId));
        return EmployeeMapper.mapToEmployeeDto(employee);
    }
}
