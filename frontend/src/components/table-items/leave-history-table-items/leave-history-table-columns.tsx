import { createColumnHelper } from "@tanstack/react-table";
import type { features } from "../table-features";
import { Badge } from "@/components/ui/badge";
import { CircleCheckIcon, CircleX, LoaderIcon } from "lucide-react";
import type { LeaveHistory } from "@/types/leave";


export type LeaveHistoryTableRow = Pick<LeaveHistory, "requestId" | "leaveType" | "startDate" | "endDate" | "numberOfDays" | "status" | "appliedAt">

export const columnHelper = createColumnHelper<
    typeof features,
    LeaveHistoryTableRow
>()

export const LeaveHistoryColumn = columnHelper.columns([

    columnHelper.accessor("requestId", {
        header: "Request ID",
        cell: ({ row }) => (
            <div className="w-32">
                <h1 >
                    {row.original.requestId}
                </h1>
            </div>
        ),
    }),
    columnHelper.accessor("leaveType", {
        header: "Type",
        cell: ({ row }) => (
            <div className="w-32">
                <h1 >
                    {row.original.leaveType}
                </h1>
            </div>
        ),
    }),
    columnHelper.accessor("startDate", {
        header: "Start Date",
        cell: ({ row }) => (

            <p>{row.original.startDate.toString()}</p>
        ),
    }),

    columnHelper.accessor("endDate", {
        header: "End Date",
        cell: ({ row }) => (

            <p>{row.original.endDate.toString()}</p>
        ),
    }),
    columnHelper.accessor("numberOfDays", {
        header: "Requested Days",
        cell: ({ row }) => (

            <p>{row.original.numberOfDays.toString()}</p>
        ),
    }),
    columnHelper.accessor("status", {
        header: "Status",
        cell: ({ row }) => (
            <Badge variant="outline" className="px-1.5 text-muted-foreground">
                {row.original.status === "PENDING" ? (
                    <LoaderIcon
                    />
                ) : (
                    row.original.status === "APPROVED" ? (

                        <CircleCheckIcon className="fill-green-500 dark:fill-green-400" />
                    ) : (
                        <CircleX className="fill-destructive dark:fill-destructive" />
                    )

                )}
                {row.original.status}
            </Badge>
        ),
    }),

]) 