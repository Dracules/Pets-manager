import createAnimalTablePage from '../../base/ui/AnimalTablePage';
import DogsApi from '../api/dogsApi';
import DogTable from './DogTable';

export const DogsPage = () => {
  return createAnimalTablePage(DogTable, DogsApi.getDogs);
};

export const UserDogsPage = () => {
  return createAnimalTablePage(
    DogTable,
    DogsApi.getUserDogs,
    DogsApi.deleteDogs,
  );
};

export const DogsPageByOwner = () => {
  return createAnimalTablePage(DogTable, DogsApi.getUserDogs);
};
