import z from 'zod'
import { LeaveBaseSchema, LeaveStatus, ReviewRole } from './leave-base-schema'

export const LeaveHistorySchema = LeaveBaseSchema.extend({
    appliedAt: z.string(),
    status: LeaveStatus,
    reviewerName: z.string().optional(),
    reviewerRole: ReviewRole.optional(),
    reviewComment: z.string().optional(),
    reviewedAt: z.string().optional()
})

export type LeaveHistoryType = z.infer<typeof LeaveHistorySchema>