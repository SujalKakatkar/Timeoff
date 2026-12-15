import { LeaveHistorySchema } from '@/schemas/leave/leave-history-schema'
import z from 'zod'

export const LeaveHistoryTableSchema = LeaveHistorySchema.omit({
    reason: true,
    reviewerName: true,
    reviewComment: true,
    reviewedAt: true,
    reviewerRole: true,
})

export type LeaveHistoryTableRow = z.infer<typeof LeaveHistoryTableSchema>