package com.example.EmployeeManagement.controller;


import com.example.EmployeeManagement.dto.leave.*;
import com.example.EmployeeManagement.service.EmployeeService;
import com.example.EmployeeManagement.service.LeaveRequestService;
import com.example.EmployeeManagement.utils.Utilities;
import jakarta.validation.Valid;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@AllArgsConstructor
@RestController
@RequestMapping("/api/leave-request")
public class LeaveRequestController {

    private final LeaveRequestService leaveRequestService;
    private final EmployeeService employeeService;


    @PostMapping
    public ResponseEntity<LeaveRequestResponse> createLeaveRequest(@Valid @RequestBody LeaveRequestCreateRequest requestDto, @AuthenticationPrincipal Integer userId) {
        return ResponseEntity.status(HttpStatus.CREATED).body(leaveRequestService.requestLeave(requestDto, userId));
    }


    @GetMapping
    public ResponseEntity<List<LeaveRequestResponse>> getLeaveRequests(@AuthenticationPrincipal Integer userId, Authentication authentication){
        boolean isHr = Utilities.isHr(authentication);
        boolean isManager = Utilities.isManager(authentication);

        if(isHr){
            return ResponseEntity.status(HttpStatus.OK).body(
                    leaveRequestService.getLeaveRequests()
            );
        }

        if(isManager){
            return ResponseEntity.status(HttpStatus.OK).body(
                    leaveRequestService.getLeaveRequests(userId)
            );
        }

        return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
    }


    @GetMapping("/employee")
    public ResponseEntity<List<LeaveHistoryResponse>> get(@AuthenticationPrincipal Integer userId, @RequestParam(required = false) Integer employeeId, Authentication authentication) {

        boolean isHr = Utilities.isHr(authentication);
        boolean isManager = Utilities.isManager(authentication);

        if (isHr && employeeId != null) {
            return ResponseEntity.status(HttpStatus.OK).body(
                    leaveRequestService.getLeaveHistory(employeeId)
            );
        }

        if (isManager && employeeId != null) {
            boolean isManagerEmployee = employeeService.isManagerOfEmployee(employeeId, userId);

            if (!isManagerEmployee) {

                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
            return ResponseEntity.status(HttpStatus.OK).body(
                    leaveRequestService.getLeaveHistory(employeeId)
            );
        }

        return ResponseEntity.status(HttpStatus.OK).body(
                leaveRequestService.getLeaveHistory(userId)
        );
    }

    @PatchMapping("/review")
    public ResponseEntity<Void> reviewLeaveRequest(@Valid @RequestBody LeaveReviewRequest leaveReviewRequest, @AuthenticationPrincipal Integer userId) {
        leaveRequestService.leaveRequestReview(leaveReviewRequest, userId);

        return ResponseEntity.status(HttpStatus.OK).build();

    }

    @GetMapping("/stats")
    public ResponseEntity<LeaveStatsResponse> getLeaveStats(@AuthenticationPrincipal Integer userId, Authentication authentication, @RequestParam(required = false) Integer employeeId) {
        //hr can see all the stats
        boolean isHr = Utilities.isHr(authentication);
        boolean isManager = Utilities.isManager(authentication);

        if (isHr && employeeId != null)
            return ResponseEntity.status(HttpStatus.OK).body(leaveRequestService.getLeaveStats(employeeId));
        if (isManager && employeeId != null)
            ResponseEntity.status(HttpStatus.OK).body(leaveRequestService.getTeamMemberStats(employeeId, userId));

        return ResponseEntity.status(HttpStatus.OK).body(leaveRequestService.getLeaveStats(userId));
    }

}
