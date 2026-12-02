import { type ColumnDef } from '@tanstack/react-table';
import type { ParrotResponse } from './parrot.response.interface';
import MultiTags from '../../../shared/ui/MultiTags';

const parrotAdditionalColumns: ColumnDef<ParrotResponse>[] = [
  {
    accessorKey: 'vocabulary',
    header: 'Vocabulary',
    cell: ({ getValue }) => {
      const vocabulary = getValue() as string[] | undefined;
      return <MultiTags elements={vocabulary} />;
    },
    enableSorting: false,
  },
];

export default parrotAdditionalColumns;
