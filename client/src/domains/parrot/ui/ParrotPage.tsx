import { AnimalType } from '../../animal/model/animal.type';
import createAnimalTablePage from '../../base/ui/AnimalTablePage';
import ParrotsApi from '../api/parrotsApi';

const type: AnimalType = 'parrot';

export const ParrotsPage = () => {
  return createAnimalTablePage(type, ParrotsApi.getParrots);
};

export const UserParrotsPage = () => {
  return createAnimalTablePage(
    type,
    ParrotsApi.getUserParrots,
    ParrotsApi.deleteParrots,
  );
};

export const ParrotsPageByOwner = () => {
  return createAnimalTablePage(type, ParrotsApi.getUserParrots);
};
