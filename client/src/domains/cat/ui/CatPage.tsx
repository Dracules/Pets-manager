import { AnimalType } from '../../animal/model/animal.type';
import createAnimalTablePage from '../../base/ui/AnimalTablePage';
import CatsApi from '../api/catsApi';

const type: AnimalType = 'cat';

export const CatsPage = () => {
  return createAnimalTablePage(type, CatsApi.getCats);
};

export const UserCatsPage = () => {
  return createAnimalTablePage(type, CatsApi.getUserCats, CatsApi.deleteCats);
};

export const CatsPageByOwner = () => {
  return createAnimalTablePage(type, CatsApi.getUserCats);
};
