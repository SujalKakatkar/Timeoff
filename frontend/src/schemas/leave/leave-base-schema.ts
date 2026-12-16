import z from "zod";

export const LeaveStatus = z.enum(["PENDING", "APPROVED", "REJECTED", "CANCELLED"]);

export const ReviewRole = z.enum(["HR", "MANAGER"])

export const LeaveBaseSchema = z.object({
    requestId: z.number(),
    leaveType: z.string(),
    startDate: z.date(),
    endDate: z.date(),
    numberOfDays: z.number(),
    reason: z.string(),
})