import z from "zod";
import { LeaveBaseSchema, LeaveStatus, ReviewRole } from "./leave-base-schema";

export const LeaveRequestSchema = LeaveBaseSchema.extend({
    employeeName: z.string(),
    status: LeaveStatus,
    appliedAt: z.string(),
    reviewerName: z.string().optional(),
    reviewerRole: ReviewRole.optional(),
    reviewComment: z.string().optional(),
    reviewedAt: z.string().optional()
})

export type LeaveRequestType = z.infer<typeof LeaveRequestSchema>