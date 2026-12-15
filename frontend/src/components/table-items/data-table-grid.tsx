import { FlexRender, type ReactTable, type RowData } from '@tanstack/react-table'
import { features } from "./table-features";
import { closestCenter, DndContext, type DragEndEvent, type SensorDescriptor, type SensorOptions, type UniqueIdentifier } from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { DraggableRow } from './table-draggable';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ChevronLeftIcon, ChevronRightIcon, ChevronsLeftIcon, ChevronsRightIcon } from 'lucide-react';
import React from 'react';
import { Sheet, SheetContent } from '../ui/sheet';
import { useLeaveStore } from '@/store/useLeaveStore';
import { toast } from '../ui/toast';

function DataTableGrid<TData extends RowData>({
    table, dataIds, sensors, sortableId, onDragEnd, columnsLength, renderRowSheet, getRowId
}: {
    table: ReactTable<typeof features, TData>
    dataIds: UniqueIdentifier[],
    sensors: SensorDescriptor<SensorOptions>[]
    sortableId: string,
    onDragEnd: (event: DragEndEvent) => void,
    columnsLength: number,
    renderRowSheet?: (row: TData) => React.ReactNode
    getRowId: (row: TData) => number
}) {

    const [selectedRow, setSelectedRow] = React.useState<TData | null>(null)
    const [sheetOpen, setSheetOpen] = React.useState(false)

    const getLeaveStats = useLeaveStore((s) => s.getLeaveStats)

    const handleRowClick = async (row: TData) => {
        const { error } = await getLeaveStats(getRowId(row))
        if (error) {
            toast.add({
                type: "error",
                description: error
            })
        }
        setSelectedRow(row)
        setSheetOpen(true)
    }

    return (
        <>
            <div className="overflow-hidden rounded-lg border">
                <DndContext
                    collisionDetection={closestCenter}
                    modifiers={[restrictToVerticalAxis]}
                    onDragEnd={onDragEnd}
                    sensors={sensors}
                    id={sortableId}
                >
                    <Table>
                        <TableHeader className="sticky top-0 z-10 bg-muted">
                            {table.getHeaderGroups().map((headerGroup) => (
                                <TableRow key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => {
                                        return (
                                            <TableHead key={header.id} colSpan={header.colSpan}>
                                                {header.isPlaceholder ? null : (
                                                    <FlexRender header={header} />
                                                )}
                                            </TableHead>
                                        )
                                    })}
                                </TableRow>
                            ))}
                        </TableHeader>
                        <TableBody className="**:data-[slot=table-cell]:first:w-8">
                            {table.getRowModel().rows?.length ? (
                                <SortableContext
                                    items={dataIds}
                                    strategy={verticalListSortingStrategy}
                                >
                                    {table.getRowModel().rows.map((row) => (
                                        <DraggableRow<TData>
                                            key={row.id}
                                            row={row}
                                            getRowId={(row) => getRowId(row)}
                                            onRowClick={renderRowSheet ? handleRowClick : undefined} />
                                    ))}
                                </SortableContext>
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={columnsLength}
                                        className="h-24 text-center"
                                    >
                                        { }
                                        No results.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </DndContext>
            </div>
            <div className="flex items-center justify-between px-4">

                <div className="flex w-full items-center gap-8 lg:w-fit">
                    <div className="hidden items-center gap-2 lg:flex">
                        <Label htmlFor="rows-per-page" className="text-sm font-medium">
                            Rows per page
                        </Label>
                        <Select
                            value={`${table.state.pagination.pageSize}`}
                            onValueChange={(value) => {
                                table.setPageSize(Number(value))
                            }}
                            items={[5,10, 20, 30, 40, 50].map((pageSize) => ({
                                label: `${pageSize}`,
                                value: `${pageSize}`,
                            }))}
                        >
                            <SelectTrigger size="sm" className="w-20" id="rows-per-page">
                                <SelectValue placeholder={table.state.pagination.pageSize} />
                            </SelectTrigger>
                            <SelectContent side="top">
                                <SelectGroup>
                                    {[5,10, 20, 30, 40, 50].map((pageSize) => (
                                        <SelectItem key={pageSize} value={`${pageSize}`}>
                                            {pageSize}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex w-fit items-center justify-center text-sm font-medium">
                        Page {table.state.pagination.pageIndex + 1} of{" "}
                        {table.getPageCount()}
                    </div>
                    <div className="ml-auto flex items-center gap-2 lg:ml-0">
                        <Button
                            variant="outline"
                            className="hidden h-8 w-8 p-0 lg:flex"
                            onClick={() => table.setPageIndex(0)}
                            disabled={!table.getCanPreviousPage()}
                        >
                            <span className="sr-only">Go to first page</span>
                            <ChevronsLeftIcon
                            />
                        </Button>
                        <Button
                            variant="outline"
                            className="size-8"
                            size="icon"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            <span className="sr-only">Go to previous page</span>
                            <ChevronLeftIcon
                            />
                        </Button>
                        <Button
                            variant="outline"
                            className="size-8"
                            size="icon"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            <span className="sr-only">Go to next page</span>
                            <ChevronRightIcon
                            />
                        </Button>
                        <Button
                            variant="outline"
                            className="hidden size-8 lg:flex"
                            size="icon"
                            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                            disabled={!table.getCanNextPage()}
                        >
                            <span className="sr-only">Go to last page</span>
                            <ChevronsRightIcon
                            />
                        </Button>
                    </div>
                </div>
            </div>

            {renderRowSheet && (
                <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                    <SheetContent side="right" className="inset-y-1.5! right-1.5! h-auto! rounded-lg border p-1">
                        {selectedRow && renderRowSheet(selectedRow)}
                    </SheetContent>
                </Sheet>
            )}
        </>
    )
}

export default DataTableGrid    