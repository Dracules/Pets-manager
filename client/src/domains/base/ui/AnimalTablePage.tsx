import useFetchData from '../model/useFetchData';
import type { AnimalType } from '../../animal/model/animal.type';
import { toast } from 'react-toastify';
import {
  generatePath,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router';
import type { AnimalResponse } from '../../animal/model/animal.response.interface';
import { useCallback, useMemo } from 'react';
import type { PaginationResult } from '../../../shared/model/interfaces/pagination.result';
import PaginationComponent from './PaginationComponent';
import { LoadErrorComponent } from './ErrorComponent';
import { ColumnDef, SortingState } from '@tanstack/react-table';
import {
  isSortColumn,
  SortColumns,
} from '../../../shared/model/types/sort.columns';
import { ROUTES } from '../../../shared/routes/constants/routes';
import AnimalTable from './AnimalTableBase';
import catAdditionalColumns from '../../cat/model/catAdditionalColumns';
import dogAdditionalColumns from '../../dog/model/dogAdditionalColumns';
import parrotAdditionalColumns from '../../parrot/model/parrotAdditionalColumns';

const EMPTY_ARRAY: never[] = [];
const TABLE_ADDITIONAL_COLUMNS: Record<AnimalType, ColumnDef<any>[]> = {
  cat: catAdditionalColumns,
  dog: dogAdditionalColumns,
  parrot: parrotAdditionalColumns,
};

function createAnimalTablePage<T extends AnimalResponse>(
  type: AnimalType | undefined,
  fetchFn: (options: string, id?: string) => Promise<PaginationResult<T[]>>,
  deleteFn?: (id: string, type: AnimalType) => Promise<void>,
) {
  const additionalColumns = type
    ? (TABLE_ADDITIONAL_COLUMNS[type] as ColumnDef<T>[])
    : undefined;

  const [searchParams, setSearchParams] = useSearchParams();
  const urlPage = parseInt(searchParams.get('page') || '1', 10);
  const pageLimit = parseInt(searchParams.get('limit') || '10', 10);
  const page = urlPage - 1;

  const sortByParam = searchParams.get('sortBy');
  const sortBy: SortColumns | undefined = isSortColumn(sortByParam)
    ? sortByParam
    : undefined;
  const sortOrder = searchParams.get('sortOrder') || undefined;

  const { id } = useParams();

  const { data, totalCount, loading, error, setData, load } = useFetchData(
    fetchFn,
    page,
    pageLimit,
    sortBy,
    sortOrder === 'desc' ? 'desc' : 'asc',
    id,
  );
  const navigate = useNavigate();

  const updateUrlParams = useCallback(
    (
      newPage: number,
      newLimit: number,
      newSortBy?: string,
      newSortOrder?: string,
    ) => {
      const params: Record<string, string> = {
        page: (newPage + 1).toString(),
        limit: newLimit.toString(),
      };

      if (newPage === 0) delete params.page;
      if (newSortBy) params.sortBy = newSortBy;
      if (newSortOrder) params.sortOrder = newSortOrder;

      setSearchParams(params);
    },
    [setSearchParams],
  );

  const tableSortingState = useMemo<SortingState>(() => {
    if (!sortBy) return [];
    return [{ id: sortBy, desc: sortOrder === 'desc' }];
  }, [sortBy, sortOrder]);

  const handleSortingChange = useCallback(
    (updaterOrValue: SortingState | ((old: SortingState) => SortingState)) => {
      const newSorting =
        typeof updaterOrValue === 'function'
          ? updaterOrValue(tableSortingState)
          : updaterOrValue;

      const sortState = newSorting[0];

      const newSortBy = sortState?.id;
      const newSortOrder = sortState?.desc ? 'desc' : 'asc';

      updateUrlParams(page, pageLimit, newSortBy, newSortOrder);
    },
    [tableSortingState, page, pageLimit, updateUrlParams],
  );

  const paginationComponent = useMemo(
    () => (
      <PaginationComponent
        page={page}
        setPage={(newPage) =>
          updateUrlParams(newPage, pageLimit, sortBy, sortOrder)
        }
        pageLimit={pageLimit}
        setPageLimit={(newLimit) =>
          updateUrlParams(0, newLimit, sortBy, sortOrder)
        }
        totalCount={totalCount}
      />
    ),
    [page, pageLimit, totalCount, updateUrlParams, sortBy, sortOrder],
  );

  const tableActionOptions = useMemo(() => {
    if (deleteFn) {
      async function handleDelete(id: string, type: AnimalType) {
        const toastId = toast.loading('Deleting...');
        try {
          await deleteFn!(id, type);
          setData((current) => current!.filter((animal) => animal._id !== id));
          toast('Selected item is deleted successfully!');
        } catch {
          toast('Deletion failed!');
        } finally {
          toast.dismiss(toastId);
        }
      }

      function handleEdit(id: string, type: AnimalType) {
        const path = generatePath(ROUTES.EDIT_ID, { id });
        void navigate(`${path}?type=${type}`);
      }

      return {
        type: 'editor' as const,
        editorOptions: {
          onDelete: handleDelete,
          onEdit: handleEdit,
        },
      };
    }

    function handleOwnerClick(id: string, ownerLogin: string) {
      const path = generatePath(ROUTES.OWNER, { id });
      void navigate(path, { state: { ownerLogin } });
    }

    return {
      type: 'owner' as const,
      ownerClickOptions: { onOwnerClick: handleOwnerClick },
    };
  }, [deleteFn]);

  const tableSortingOptions = useMemo(
    () => ({
      sorting: tableSortingState,
      onSortingChange: handleSortingChange,
    }),
    [tableSortingState, handleSortingChange],
  );

  if (error)
    return (
      <LoadErrorComponent
        error={error}
        load={() => void load()}
        loading={loading}
      />
    );

  return (
    <div>
      <AnimalTable
        data={data ?? EMPTY_ARRAY}
        actionOptions={tableActionOptions}
        footerPaginationComponent={paginationComponent}
        loading={loading}
        sortingOptions={tableSortingOptions}
        additionalColumns={additionalColumns}
      />
    </div>
  );
}

export default createAnimalTablePage;
