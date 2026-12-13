import { type ColumnDef } from '@tanstack/react-table';
import BaseTable from './BaseTable';
import type { AnimalTableProps } from '../model/BaseTableProps';
import { useMemo, useState } from 'react';
import type { AnimalResponse } from '../../animal/model/animal.response.interface';
import {
  AnimalIcon,
  CatIcon,
  DogIcon,
  ParrotIcon,
} from '../../../shared/ui/Icons';
import styles from './css/AnimalTableBase.module.css';
import { AnimalType } from '../../animal/model/animal.type';
import Modal from '../../../shared/ui/Modal';

const baseColumns: ColumnDef<AnimalResponse>[] = [
  {
    accessorKey: 'type',
    header: 'Type',
    cell: ({ getValue }) => {
      const type = getValue() as AnimalType;
      let IconComponent = AnimalIcon;

      switch (type) {
        case 'cat':
          IconComponent = CatIcon;
          break;
        case 'dog':
          IconComponent = DogIcon;
          break;
        case 'parrot':
          IconComponent = ParrotIcon;
          break;
      }

      return (
        <div className={styles.iconWrapper}>
          <IconComponent className={styles.icon} />
        </div>
      );
    },
    meta: { size: 70 },
    enableSorting: false,
  },
  {
    accessorKey: 'name',
    header: 'Name',
    meta: { size: 170 },
    enableSorting: true,
  },
  {
    id: 'birthDate',
    accessorKey: 'age',
    header: 'Age',
    meta: { size: 170 },
    enableSorting: true,
  },
  {
    accessorKey: 'description',
    header: 'Description',
    enableSorting: false,
  },
];

function AnimalTable<T extends AnimalResponse>({
  data,
  actionOptions,
  footerPaginationComponent,
  loading,
  additionalColumns,
  sortingOptions,
}: AnimalTableProps<T>) {
  const [itemToDelete, setItemToDelete] = useState<{
    id: string;
    type: AnimalType;
  } | null>(null);

  const sharedColumns = useMemo<ColumnDef<T>[]>(() => {
    const cols = [...baseColumns] as ColumnDef<T>[];

    if (additionalColumns) cols.push(...additionalColumns);

    if (actionOptions.type === 'owner') {
      cols.push({
        accessorKey: 'owner',
        header: 'Owner',
        cell: ({ getValue }) => {
          const owner = getValue() as
            | { _id: string; login: string }
            | undefined;
          if (!owner?.login) {
            return <span className={styles.noOwner}>Not found</span>;
          }
          return (
            <a
              href="#"
              className={styles.ownerLink}
              onClick={(e) => {
                e.preventDefault();
                actionOptions.ownerClickOptions.onOwnerClick(
                  owner._id,
                  owner.login,
                );
              }}
            >
              {owner.login}
            </a>
          );
        },
        meta: { size: 170 },
        enableSorting: false,
      });
    } else {
      const { onEdit } = actionOptions.editorOptions;

      const actionColumn: ColumnDef<T> = {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <div className={styles.actions}>
            <button
              type="button"
              className={`${styles.actionBtn} ${styles.actionBtnEdit}`}
              onClick={() => {
                onEdit(row.original._id, row.original.type);
              }}
            >
              Edit
            </button>
            <button
              type="button"
              className={`${styles.actionBtn} ${styles.actionBtnDelete}`}
              onClick={() =>
                setItemToDelete({
                  id: row.original._id,
                  type: row.original.type,
                })
              }
            >
              Delete
            </button>
          </div>
        ),
        meta: { size: 150 },
        enableSorting: false,
      };
      cols.push(actionColumn);
    }
    return cols;
  }, [actionOptions, additionalColumns]);

  const handleConfirmDelete = () => {
    if (itemToDelete && actionOptions.type !== 'owner') {
      void actionOptions.editorOptions.onDelete(
        itemToDelete.id,
        itemToDelete.type,
      );
    }
    setItemToDelete(null);
  };

  return (
    <>
      <BaseTable
        data={data}
        columns={sharedColumns}
        footerPaginationComponent={footerPaginationComponent}
        loading={loading}
        sortingOptions={sortingOptions}
      />
      {actionOptions.type !== 'owner' && (
        <Modal
          isOpen={itemToDelete !== null}
          title="Delete record ?"
          message="This action cannot be undone."
          onCancel={() => setItemToDelete(null)}
          onConfirm={handleConfirmDelete}
          isDanger
        />
      )}
    </>
  );
}

export default AnimalTable;
