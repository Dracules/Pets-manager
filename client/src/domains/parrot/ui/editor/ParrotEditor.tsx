import { Controller } from 'react-hook-form';
import type { Parrot } from '../../model/parrot.interface';
import MultiTagsSelect from '../../../../shared/ui/MultiTagsSelect';
import ParrotsApi from '../../api/parrotsApi';
import parrotEditorSchema from '../../model/validation/parrotEditorSchema';
import commonStyles from '../../../editor/ui/css/AnimalEditor.module.css';
import { ROUTES } from '../../../../shared/routes/constants/routes';
import { EditorWrapper } from '../../../editor/ui/EditorWrapper';

export default function ParrotEditor() {
  return (
    <EditorWrapper<Parrot>
      options={{
        loadById: ParrotsApi.getParrotById,
        createItem: async (data: Parrot) => {
          const { name, birthDate, vocabulary, description } = data;
          await ParrotsApi.createParrot({
            name,
            birthDate,
            vocabulary,
            description,
          });
        },
        updateItem: ParrotsApi.updateParrot,
        validationSchema: parrotEditorSchema,
        afterSubmit: ROUTES.MY_PARROTS,
      }}
      redirectRoute={ROUTES.MY_PARROTS}
      fields={(methods) => (
        <div className={commonStyles.field}>
          <label className={commonStyles.label}>Parrot vocabulary</label>
          <Controller
            name="vocabulary"
            control={methods.control}
            render={({ field }) => (
              <MultiTagsSelect
                value={field.value}
                onChange={field.onChange}
                placeholder="Known words..."
              />
            )}
          />
        </div>
      )}
    />
  );
}
