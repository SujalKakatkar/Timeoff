package com.example.EmployeeManagement.dto.leave;

import com.example.EmployeeManagement.enums.LeaveStatus;
import com.example.EmployeeManagement.enums.ReviewerRole;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;


@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class LeaveRequestResponse extends LeaveBaseResponse {

    private String employeeName;

    public LeaveRequestResponse(Integer requestId, String leaveType, LocalDate startDate, LocalDate endDate, Double numberOfDays, String reason, LeaveStatus status, LocalDate appliedAt, String reviewerName, ReviewerRole reviewerRole, String reviewComment, LocalDate reviewedAt, String employeeName) {
        super(requestId, leaveType, startDate, endDate, numberOfDays, reason, status, appliedAt, reviewerName, reviewerRole, reviewComment, reviewedAt);
        this.employeeName = employeeName;
    }
}
