package com.example.demo.ems_backend.mapper;

import com.example.demo.ems_backend.dto.EmployeeDto;
import com.example.demo.ems_backend.entity.Employee;

public class EmployeeMapper {
    public static Employee mapToEmployee(EmployeeDto employeeDto)
    {
        Employee employee=new Employee(
                                    employeeDto.getEmployeeId(),
                employeeDto.getFirstName(),
                employeeDto.getLastName(),
                employeeDto.getAge(),
                employeeDto.getEmail()
        );
        return employee;
    }

    public static EmployeeDto mapToEmployeeDto(Employee employee)
    {
        EmployeeDto employeeDto=new EmployeeDto(
                                            employee.getEmployeeId(),
                employee.getFirstName(),
                employee.getLastName(),
                employee.getEmail(),
                employee.getAge()
        );
        return employeeDto;
    }



}
