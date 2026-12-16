

import { LeaveRequestSchema } from '@/schemas/leave/leave-request-schema'
import z from 'zod'

export const LeaveRequestTableSchema = LeaveRequestSchema.omit({
    reason: true,
    reviewerName: true,
    reviewComment: true,
    reviewedAt: true,
    reviewerRole: true,
})


export type LeaveRequestTableRow = z.infer<typeof LeaveRequestTableSchema>