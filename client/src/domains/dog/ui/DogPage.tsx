import { AnimalType } from '../../animal/model/animal.type';
import createAnimalTablePage from '../../base/ui/AnimalTablePage';
import DogsApi from '../api/dogsApi';

const type: AnimalType = 'dog';

export const DogsPage = () => {
  return createAnimalTablePage(type, DogsApi.getDogs);
};

export const UserDogsPage = () => {
  return createAnimalTablePage(type, DogsApi.getUserDogs, DogsApi.deleteDogs);
};

export const DogsPageByOwner = () => {
  return createAnimalTablePage(type, DogsApi.getUserDogs);
};
