import { FlexRender, type Row, type RowData } from "@tanstack/react-table";
import { TableCell, TableRow } from "../ui/table";
import type { features } from "./table-features";




export default function DataTableRow<TData extends RowData>({
    row, onRowClick
}: {
    row: Row<typeof features, TData>
    onRowClick?: (row: TData) => Promise<void>
}) {
    return (
        <TableRow
            data-state={row.getIsSelected() && "selected"}
            onClick={onRowClick ? () => onRowClick(row.original) : undefined}
        >
            {
                row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>
                        <FlexRender cell={cell} />
                    </TableCell>
                ))
            }
        </TableRow>
    )
}