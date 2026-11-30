import createAnimalTablePage from '../../base/ui/AnimalTablePage';
import CatsApi from '../api/catsApi';
import CatTable from './CatTable';

export const CatsPage = () => {
  return createAnimalTablePage(CatTable, CatsApi.getCats);
};

export const UserCatsPage = () => {
  return createAnimalTablePage(
    CatTable,
    CatsApi.getUserCats,
    CatsApi.deleteCats,
  );
};

export const CatsPageByOwner = () => {
  return createAnimalTablePage(CatTable, CatsApi.getUserCats);
};
