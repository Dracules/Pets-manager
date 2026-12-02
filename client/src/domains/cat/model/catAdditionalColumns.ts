import { type ColumnDef } from '@tanstack/react-table';
import type { CatResponse } from '../model/cat.response.interface';

const catAdditionalColumns: ColumnDef<CatResponse>[] = [
  {
    accessorKey: 'litterStatus',
    header: 'Litter Status',
    meta: { size: 150 },
    enableSorting: true,
  },
];

export default catAdditionalColumns;
