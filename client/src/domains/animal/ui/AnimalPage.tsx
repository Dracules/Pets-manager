import createAnimalTablePage from '../../base/ui/AnimalTablePage';
import AnimalsApi from '../api/animalsApi';
import AnimalTable from './AnimalTable';

export const AnimalsPage = () => {
  return createAnimalTablePage(AnimalTable, AnimalsApi.getAnimals);
};

export const UserAnimalsPage = () => {
  return createAnimalTablePage(
    AnimalTable,
    AnimalsApi.getUserAnimals,
    AnimalsApi.deleteAnimals,
  );
};

export const AnimalsPageByOwner = () => {
  return createAnimalTablePage(AnimalTable, AnimalsApi.getUserAnimals);
};
