import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import LoadingComponent from '../../../shared/ui/LoadingComponent';
import { Animal } from '../../animal/model/animal.interface';
import {
  useAnimalEditor,
  UseAnimalEditorOptions,
} from '../model/useAnimalEditor';
import AnimalEditor from './AnimalEditor';
import commonStyles from './css/AnimalEditor.module.css';
import { UseFormReturn } from 'react-hook-form';

interface EditorWrapperProps<T extends Animal> {
  options: UseAnimalEditorOptions<T>;
  redirectRoute: string;
  fields: (methods: UseFormReturn<T, any, T>) => React.ReactNode;
}

export function EditorWrapper<T extends Animal>({
  options,
  redirectRoute,
  fields,
}: EditorWrapperProps<T>) {
  const { methods, onSubmit, isLoading, error } = useAnimalEditor<T>(options);
  const navigate = useNavigate();

  useEffect(() => {
    if (error) {
      toast.error(error);
      void navigate(redirectRoute, { replace: true });
    }
  }, [error, redirectRoute]);

  return (
    <div className={commonStyles.formContainer}>
      <AnimalEditor<T>
        fields={fields(methods)}
        onSubmit={onSubmit}
        methods={methods}
        isLoading={isLoading}
      />
      {isLoading && (
        <div className={commonStyles.formLoaderOverlay}>
          <LoadingComponent />
        </div>
      )}
    </div>
  );
}
