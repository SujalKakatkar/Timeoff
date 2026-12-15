import { createColumnHelper } from "@tanstack/react-table";
import type z from "zod";
import type { features } from "../table-features";
import { DragHandle } from "../table-draggable";
import { CircleCheckIcon, LoaderIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge"
import type { HrEmployeeTableSchema } from "./hr-employee-table-schema";



export const columnHelper = createColumnHelper<
    typeof features,
    z.infer<typeof HrEmployeeTableSchema>
>()

export const HrEmployeeColumns = columnHelper.columns([
    columnHelper.display({
        id: "drag",
        header: () => null,
        cell: ({ row }) => <DragHandle id={row.original.userId} />,
    }),

    columnHelper.accessor("userId", {
        header: "Employee Id",
        cell: ({ row }) => {
            return <h1>{row.original.userId}</h1>
        },
        enableHiding: false,
    }),
    columnHelper.accessor("name", {
        header: "Employee Name",
        cell: ({ row }) => {
            return <h1>{row.original.name}</h1>
        },
        enableHiding: false,
    }),
    columnHelper.accessor("email", {
        header: "Email",
        cell: ({ row }) => (
            <div className="w-52">
                <h1 className="text-wrap" >
                    {row.original.email}
                </h1>
            </div>
        ),
    }),
    columnHelper.accessor("address", {
        header: "Address",
        cell: ({ row }) => (

            <p>{row.original.address}</p>
        ),
    }),
    columnHelper.accessor("phone", {
        header: "Phone",
        cell: ({ row }) => (
            <h1>{row.original.phone}</h1>
        ),
    }),
    columnHelper.accessor("dept", {
        header: "Department",
        cell: ({ row }) => (
            <h1>{row.original.dept}</h1>
        ),
    }),
    columnHelper.accessor("active", {
        header: "Active",
        cell: ({ row }) => {
            return <Badge variant="outline" className="px-1.5 text-muted-foreground">
                {row.original.active ? (
                    <>
                        <CircleCheckIcon className="fill-green-500 dark:fill-green-400" />
                        <span>Active</span>
                    </>
                ) : (
                    <>
                        <LoaderIcon
                        />
                        <span>Not Active</span>
                    </>
                )}

            </Badge>
        },
    }),


    columnHelper.accessor("role", {
        header: "Role",
        cell: ({ row }) => (
            <Badge variant="outline" className="px-1.5 text-muted-foreground">
                {row.original.role}
            </Badge>
        ),
    }),
    columnHelper.accessor("manager", {
        header: "Manager",
        cell: ({ row }) => (
            <Badge variant="outline" className="px-1.5 text-muted-foreground">
                {/* think about this what to display */}
                {row.original.manager?? "--"}
            </Badge>
        ),
    }),
]) 