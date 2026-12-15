import { useEffect, useRef } from 'react';
import { useBlocker, useNavigate } from 'react-router';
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
import Modal from '../../../shared/ui/Modal';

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

  const hasChanges = Object.keys(methods.formState.dirtyFields).length > 0;

  const hasChangesRef = useRef(hasChanges);
  hasChangesRef.current = hasChanges;

  const blocker = useBlocker(() => hasChangesRef.current);

  const isModalOpen = blocker.state === 'blocked';

  const handleConfirmLeave = () => {
    blocker.proceed?.();
  };

  const handleCancelLeave = () => {
    blocker.reset?.();
  };

  const handleCancelClick = () => {
    void navigate(redirectRoute);
  };

  return (
    <div className={commonStyles.formContainer}>
      <AnimalEditor<T>
        fields={fields(methods)}
        onSubmit={onSubmit}
        methods={methods}
        isLoading={isLoading}
        onCancel={handleCancelClick}
      />
      {isLoading && (
        <div className={commonStyles.formLoaderOverlay}>
          <LoadingComponent />
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        title="Discard changes?"
        message="All unsaved changes will be lost."
        onConfirm={handleConfirmLeave}
        onCancel={handleCancelLeave}
        isDanger
      />
    </div>
  );
}
