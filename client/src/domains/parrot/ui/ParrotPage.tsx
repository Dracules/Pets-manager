import createAnimalTablePage from '../../base/ui/AnimalTablePage';
import ParrotsApi from '../api/parrotsApi';
import ParrotTable from './ParrotTable';

export const ParrotsPage = () => {
  return createAnimalTablePage(ParrotTable, ParrotsApi.getParrots);
};

export const UserParrotsPage = () => {
  return createAnimalTablePage(
    ParrotTable,
    ParrotsApi.getUserParrots,
    ParrotsApi.deleteParrots,
  );
};

export const ParrotsPageByOwner = () => {
  return createAnimalTablePage(ParrotTable, ParrotsApi.getUserParrots);
};
