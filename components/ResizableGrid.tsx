'use client';

import { DataGrid, type RenderHeaderCellProps, type RenderCellProps,  type Column } from 'react-data-grid';
import 'react-data-grid/lib/styles.css';

type Row = {
    id: number;
    value1: string;
    value2: string;
};

const rows: readonly Row[] = Array.from({ length: 10 }, (_, i) => ({id: i, value1: 'value1', value2: 'value2'}));

const columns: Column<Row>[] = [];

for (let i = 0; i < 4; i++) {
    const key = String(i);
    columns.push({
        key,
        name: key,
        renderHeaderCell: (props: RenderHeaderCellProps<Row, unknown>)=> (
            <p>
                {+props.column.key + 1}
            </p>
        ),
        renderCell: (props: RenderCellProps<Row, unknown>)=> (
            <p>
                {`${props.column.key}×${props.row.id}`}
            </p>
        )
    });
}

export default function ResizableGrid() {
    return (
        <DataGrid
            className="min-h-screen"
            columns={columns}
            rows={rows}
            rowHeight={50}
            headerRowHeight={35}
            defaultColumnOptions={{
                resizable: true,
            }}
        />
    );
};