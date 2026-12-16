package com.example.EmployeeManagement.mapper;


import com.example.EmployeeManagement.dto.*;
import com.example.EmployeeManagement.dto.employee.EmployeeDetailedResponse;
import com.example.EmployeeManagement.dto.employee.EmployeeOverviewResponse;
import com.example.EmployeeManagement.dto.employee.ManagerOverviewResponse;
import com.example.EmployeeManagement.dto.employee.ManagerTeamDetailedResponse;
import com.example.EmployeeManagement.dto.leave.LeaveBalanceResponse;
import com.example.EmployeeManagement.dto.leave.LeaveHistoryResponse;
import com.example.EmployeeManagement.dto.leave.LeaveRequestResponse;
import com.example.EmployeeManagement.dto.leave.LeaveTypeResponse;
import com.example.EmployeeManagement.dto.user.AuthTokens;
import com.example.EmployeeManagement.dto.user.UserDetailsResponse;
import com.example.EmployeeManagement.dto.user.UserLoginResponse;
import com.example.EmployeeManagement.entity.*;

public class MapToDto {

    public static UserLoginResponse mapToLoginResponse(AuthTokens t) {
        return new UserLoginResponse(t.getUser(), t.getAccessToken());
    }

    public static UserDetailsResponse mapToUserDetailResponse(User user) {
        UserDetailsResponse userDetailsResponse = new UserDetailsResponse();
        userDetailsResponse.setUserId(user.getUserId());
        userDetailsResponse.setAddress(user.getAddress());
        userDetailsResponse.setEmail(user.getEmail());
        userDetailsResponse.setName(user.getName());
        userDetailsResponse.setDept(user.getDepartment() != null ? user.getDepartment().getName() : null);
        userDetailsResponse.setPhone(user.getPhone());
        userDetailsResponse.setRole(user.getRole());
        return userDetailsResponse;
    }

    public static EmployeeDetailedResponse mapToEmployeeDetailedResponse(User user, boolean isActive) {
        return new EmployeeDetailedResponse(user.getUserId(), user.getName(), user.getDepartment() != null ? user.getDepartment().getName() : null, isActive, user.getPhone(), user.getAddress(), user.getEmail(), user.getRole(), user.getManager() != null ? user.getManager().getName() : null);
    }


    public static EmployeeOverviewResponse mapToEmployeeOverviewResponse(User user, boolean isActive) {
        return new EmployeeOverviewResponse(user.getUserId(), user.getName(), isActive, user.getDepartment() != null ? user.getDepartment().getName() : null);
    }

    public static ManagerOverviewResponse mapToManagerOverviewResponse(User user, boolean isActive) {
        return new ManagerOverviewResponse(user.getUserId(), user.getName(), isActive);
    }

    public static ManagerTeamDetailedResponse mapToManagerTeamDetailedResponse(User user, boolean isActive) {
        return new ManagerTeamDetailedResponse(user.getUserId(), user.getName(), isActive, user.getPhone(), user.getAddress(), user.getEmail(), user.getRole());
    }

    public static DepartmentResponse mapToDepartmentResponse(Department department) {
        return new DepartmentResponse(department.getDeptId(), department.getName());
    }

    public static LeaveBalanceResponse mapToLeaveBalanceResponse(LeaveBalance leaveBalance) {
        LeaveBalanceResponse newResponse = new LeaveBalanceResponse();
        newResponse.setBalanceId(leaveBalance.getBalanceId());
        newResponse.setYear(leaveBalance.getYear());
        newResponse.setLeaveTypeName(leaveBalance.getLeaveType().getName());
        newResponse.setAllocatedDays(leaveBalance.getAllocatedDays());
        newResponse.setUsedDays(leaveBalance.getUsedDays());
        return newResponse;
    }

    public static LeaveRequestResponse mapToLeaveRequestResponse(LeaveRequest leaveRequest) {
        LeaveRequestResponse leaveRequestResponse = new LeaveRequestResponse();
        leaveRequestResponse.setRequestId(leaveRequest.getRequestId());
        leaveRequestResponse.setEmployeeName(leaveRequest.getEmployee().getName());
        leaveRequestResponse.setLeaveType(leaveRequest.getLeaveType().getName());
        leaveRequestResponse.setStartDate(leaveRequest.getStartDate());
        leaveRequestResponse.setEndDate(leaveRequest.getEndDate());
        leaveRequestResponse.setNumberOfDays(leaveRequest.getNumberOfDays());
        leaveRequestResponse.setReason(leaveRequest.getReason());
        leaveRequestResponse.setStatus(leaveRequest.getStatus());
        leaveRequestResponse.setAppliedAt(leaveRequest.getAppliedAt().toLocalDate());

        if (leaveRequest.getReviewer() != null) {
            leaveRequestResponse.setReviewerName(leaveRequest.getReviewer().getName());
            leaveRequestResponse.setReviewerRole(leaveRequest.getReviewerRole());
            leaveRequestResponse.setReviewComment(leaveRequest.getReviewComment());
            leaveRequestResponse.setReviewedAt(leaveRequest.getReviewedAt().toLocalDate());
        }
        return leaveRequestResponse;
    }

    public static LeaveHistoryResponse mapToLeaveHistoryResponse(LeaveRequest leaveRequest){
        LeaveHistoryResponse leaveHistoryResponse = new LeaveHistoryResponse();
        leaveHistoryResponse.setRequestId(leaveRequest.getRequestId());
        leaveHistoryResponse.setLeaveType(leaveRequest.getLeaveType().getName());
        leaveHistoryResponse.setStartDate(leaveRequest.getStartDate());
        leaveHistoryResponse.setEndDate(leaveRequest.getEndDate());
        leaveHistoryResponse.setNumberOfDays(leaveRequest.getNumberOfDays());
        leaveHistoryResponse.setAppliedAt(leaveRequest.getAppliedAt().toLocalDate());
        leaveHistoryResponse.setReason(leaveRequest.getReason());
        leaveHistoryResponse.setStatus(leaveRequest.getStatus());

        if (leaveRequest.getReviewer() != null) {
            leaveHistoryResponse.setReviewerName(leaveRequest.getReviewer().getName());
            leaveHistoryResponse.setReviewerRole(leaveRequest.getReviewerRole());
            leaveHistoryResponse.setReviewComment(leaveRequest.getReviewComment());
            leaveHistoryResponse.setReviewedAt(leaveRequest.getReviewedAt().toLocalDate());
        }

        return leaveHistoryResponse;
    }

    public static HolidayResponse mapToHolidayResponse(Holiday holiday) {
        HolidayResponse holidayResponse = new HolidayResponse();
        holidayResponse.setHolidayId(holiday.getHolidayId());
        holidayResponse.setName(holiday.getName());
        holidayResponse.setDate(holiday.getDate());
        return holidayResponse;
    }

    public static LeaveTypeResponse mapToLeaveTypeResponse(LeaveType leaveType) {
        return new LeaveTypeResponse(leaveType.getLeaveTypeId(), leaveType.getName(), leaveType.getDefaultDaysPerYear(), leaveType.getIsPaid(), leaveType.getCreatedAt());
    }
}
