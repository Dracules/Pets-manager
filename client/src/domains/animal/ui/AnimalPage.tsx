import createAnimalTablePage from '../../base/ui/AnimalTablePage';
import AnimalsApi from '../api/animalsApi';

export const AnimalsPage = () => {
  return createAnimalTablePage(undefined, AnimalsApi.getAnimals);
};

export const UserAnimalsPage = () => {
  return createAnimalTablePage(
    undefined,
    AnimalsApi.getUserAnimals,
    AnimalsApi.deleteAnimals,
  );
};

export const AnimalsPageByOwner = () => {
  return createAnimalTablePage(undefined, AnimalsApi.getUserAnimals);
};
