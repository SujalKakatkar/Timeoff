package com.example.EmployeeManagement.dto.leave;

import com.example.EmployeeManagement.enums.LeaveStatus;
import com.example.EmployeeManagement.enums.ReviewerRole;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@NoArgsConstructor
@Getter
@Setter
public class LeaveHistoryResponse extends LeaveBaseResponse {

    public LeaveHistoryResponse(Integer requestId, String leaveType, LocalDate startDate, LocalDate endDate, Double numberOfDays, String reason, LeaveStatus status, LocalDate appliedAt, String reviewerName, ReviewerRole reviewerRole, String reviewComment, LocalDate reviewedAt) {
        super(requestId, leaveType, startDate, endDate, numberOfDays, reason, status, appliedAt, reviewerName, reviewerRole, reviewComment, reviewedAt);
    }
}
