import { Controller } from 'react-hook-form';
import type { Dog } from '../../model/dog.interface';
import MultiTagsSelect from '../../../../shared/ui/MultiTagsSelect';
import DogsApi from '../../api/dogsApi';
import dogEditorSchema from '../../model/validation/dogEditorSchema';
import commonStyles from '../../../editor/ui/css/AnimalEditor.module.css';
import { ROUTES } from '../../../../shared/routes/constants/routes';
import { EditorWrapper } from '../../../editor/ui/EditorWrapper';

export default function DogEditor() {
  return (
    <EditorWrapper<Dog>
      options={{
        loadById: DogsApi.getDogById,
        createItem: async (data: Dog) => {
          const { name, birthDate, trainedCommands, description } = data;
          await DogsApi.createDog({
            name,
            birthDate,
            trainedCommands,
            description,
          });
        },
        updateItem: DogsApi.updateDog,
        validationSchema: dogEditorSchema,
        afterSubmit: ROUTES.MY_DOGS,
      }}
      redirectRoute={ROUTES.MY_DOGS}
      fields={(methods) => (
        <div className={commonStyles.field}>
          <label className={commonStyles.label}>Trained commands</label>
          <Controller
            name="trainedCommands"
            control={methods.control}
            render={({ field }) => (
              <MultiTagsSelect
                value={field.value}
                onChange={field.onChange}
                placeholder="Commands..."
              />
            )}
          />
        </div>
      )}
    />
  );
}
