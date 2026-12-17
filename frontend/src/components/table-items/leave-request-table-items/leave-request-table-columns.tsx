import { createColumnHelper } from "@tanstack/react-table";
import type z from "zod";
import type { features } from "../table-features";
import type { LeaveRequestTableSchema } from "./leave-request-table-schema";
import { Badge } from "@/components/ui/badge";
import { CheckIcon, CircleCheckIcon, CircleX, LoaderIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export const columnHelper = createColumnHelper<
    typeof features,
    z.infer<typeof LeaveRequestTableSchema>
>()

export const LeaveRequestTableColumns = columnHelper.columns([



    columnHelper.accessor("employeeName", {
        header: "Name",
        cell: ({ row }) => (
            <div className="w-40">
                <h1 >
                    {row.original.employeeName}
                </h1>
            </div>
        ),
    }),
    columnHelper.accessor("leaveType", {
        header: "Leave Type",
        cell: ({ row }) => (

            <p>{row.original.leaveType.toString()}</p>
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
        header: "Used Days",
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

    //todo: anther review with select input for approve or reject

    columnHelper.accessor("reason", {
        header: "Leave Reason",
        cell: ({ row }) => {
            const reason = row.original.reason;

            if(!reason) {
                return <span className="text-muted-foreground">—</span> 
            }

            return (
                <p className="max-w-55 truncate" title={reason}>
                    {reason}
                </p>
            )
        }
    }),

    columnHelper.display({
        id: "action",
        header: "Action",
        cell: ({ row }) => {
            if (row.original.status !== "PENDING") {
                return <span className="text-muted-foreground">—</span>
            }
            return (
                <div
                    className="flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                >
                    <Button
                        variant="ghost"
                        title="Approve"
                        className=" border border-green-600 text-green-600 hover:bg-green-500/10 hover:text-green-700 dark:text-green-500"
                    >
                        <CheckIcon className="size-4" />
                        <span className="">Approve</span>
                    </Button>
                    <Button
                        variant="ghost"
                        title="Reject"
                        className="border border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                        <XIcon className="size-4" />
                        <span className="">Reject</span>
                    </Button>
                </div>
            )
        }
    })

]) 