import z from "zod";
import { LeaveBaseSchema } from "./leave-base-schema";


const LeaveStatus = z.enum(["PENDING", "APPROVED", "REJECTED", "CANCELLED"]);

export const LeaveRequestSchema = LeaveBaseSchema.extend({
    status: LeaveStatus,
    appliedAt: z.string(),
})