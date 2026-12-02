import { useState } from 'react';
import { type AnimalType } from '../../animal/model/animal.type';
import CatEditor from '../../cat/ui/CatEditor';
import DogEditor from '../../dog/ui/editor/DogEditor';
import { useSearchParams } from 'react-router';
import styles from './css/AnimalEditorPage.module.css';
import ParrotEditor from '../../parrot/ui/editor/ParrotEditor';
import { CatIcon, DogIcon, ParrotIcon } from '../../../shared/ui/Icons';

type EditorPageMode = 'edit' | 'create';
interface AnimalEditorPageProps {
  mode: EditorPageMode;
}

const ANIMAL_TYPES = [
  { value: 'cat' as const, Icon: CatIcon, label: 'Cat' },
  { value: 'dog' as const, Icon: DogIcon, label: 'Dog' },
  { value: 'parrot' as const, Icon: ParrotIcon, label: 'Parrot' },
];

function AnimalEditorPage({ mode }: AnimalEditorPageProps) {
  const [animalType, setAnimalType] = useState<AnimalType>('cat');
  const [searchParams] = useSearchParams();

  const currentType: AnimalType =
    mode === 'edit' ? (searchParams.get('type') as AnimalType) : animalType;
  return (
    <div>
      {mode === 'create' && (
        <div className={styles.animalTypeSelector}>
          {ANIMAL_TYPES.map(({ value, Icon, label }) => (
            <label key={value} className={styles.radioLabel}>
              <input
                type="radio"
                name="animalType"
                checked={currentType === value}
                onChange={() => setAnimalType(value)}
                className={styles.radioInput}
              />
              <Icon className={styles.radioIcon} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      )}

      <div className={styles.editorWrapper}>
        {currentType === 'cat' && <CatEditor />}
        {currentType === 'dog' && <DogEditor />}
        {currentType === 'parrot' && <ParrotEditor />}
      </div>
    </div>
  );
}

export default AnimalEditorPage;
