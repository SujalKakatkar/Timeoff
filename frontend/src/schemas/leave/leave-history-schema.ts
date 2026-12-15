import z from 'zod'
import { LeaveBaseSchema } from './leave-base-schema'


const LeaveStatus = z.enum(["PENDING", "APPROVED", "REJECTED", "CANCELLED"]);

const ReviewRole = z.enum(["HR", "MANAGER"])

export const LeaveHistorySchema = LeaveBaseSchema.extend({
    appliedAt: z.string(),
    status: LeaveStatus,
    reviewerName: z.string().optional(),
    reviewerRole: ReviewRole.optional(),
    reviewComment: z.string().optional(),
    reviewedAt: z.string().optional()
})

export type LeaveHistoryType = z.infer<typeof LeaveHistorySchema>