import GridHeroes from './../../components/common/GridHeroes';
import MainLayout from './../../components/UI/MainLayout';

export default function page() {
  return (
    <MainLayout title="Superheroes">
      <GridHeroes />
    </MainLayout>
  );
}
