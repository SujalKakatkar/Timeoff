import { api, getErrorMessage } from "@/api/axios";
import type { LeaveHistoryType } from "@/schemas/leave/leave-history-schema";
import type { LeaveRequestType } from "@/schemas/leave/leave-request-schema";
import type { LeaveRequest, LeaveReview, LeaveStats } from "@/types/leave";
import { create } from "zustand";


interface LeaveStore {
    leaveHistory: LeaveHistoryType[]
    leaveRequests: LeaveRequestType[]
    leaveStats: LeaveStats | null
    getLeaveHistory: (employeeId: number) => Promise<{ error: string | null }>
    getLeaveRequests: () => Promise<{ error: string | null }>
    getLeaveStats: (employeeId: number) => Promise<{ error: string | null }>
    newLeaveRequest: (leaveRequest: LeaveRequest) => Promise<{ error: string | null }>
    reviewRequest: (payload: LeaveReview) => Promise<{ error: string | null }>
}

export const useLeaveStore = create<LeaveStore>((set) => ({
    leaveHistory: [],
    leaveRequests: [],
    leaveStats: null,

    getLeaveRequests: async () => {
        try {
            console.log("get leave request runs");

            const { data } = await api.get("/leave-request")
            console.log(data);

            set({ leaveRequests: data })
            return { error: null }
        } catch (error) {
            return { error: getErrorMessage(error) }
        }
    },

    getLeaveHistory: async (employeeId) => {
        try {
            console.log("get leave request runs");

            const { data } = await api.get("/leave-request/employee", { params: { employeeId } })
            console.log(data);

            set({ leaveHistory: data })
            return { error: null }
        } catch (error) {
            return { error: getErrorMessage(error) }
        }
    },

    getLeaveStats: async (employeeId) => {
        try {
            const { data } = await api.get("/leave-request/stats", {
                params: {
                    employeeId
                }
            })
            set({ leaveStats: data })

            return { error: null }
        } catch (error) {
            return { error: getErrorMessage(error) }
        }
    },
    newLeaveRequest: async (leaveRequest) => {
        try {
            await api.post("/leave-request", leaveRequest)

            return { error: null }
        } catch (error) {
            return { error: getErrorMessage(error) }
        }
    },

    reviewRequest: async (payload) => {
        try {
            await api.patch("/leave-request/review", payload)

            return { error: null }
        } catch (error) {
            return { error: getErrorMessage(error) }
        }
    },
}))