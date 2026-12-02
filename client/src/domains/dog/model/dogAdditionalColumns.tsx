import { type ColumnDef } from '@tanstack/react-table';
import type { DogResponse } from './dog.response.interface';
import MultiTags from '../../../shared/ui/MultiTags';

const dogAdditionalColumns: ColumnDef<DogResponse>[] = [
  {
    accessorKey: 'trainedCommands',
    header: 'Commands',
    cell: ({ getValue }) => {
      const commands = getValue() as string[] | undefined;
      return <MultiTags elements={commands} />;
    },
    enableSorting: false,
  },
];

export default dogAdditionalColumns;
