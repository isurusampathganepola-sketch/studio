import { getCategories, getVideosForCategory } from '@/lib/data';
import Header from '@/components/layout/Header';
import CategoryRow from '@/components/home/CategoryRow';

export default async function Home() {
  const categories = await getCategories();
  const categoryVideoPromises = categories.map(category => getVideosForCategory(category.id));
  const videosByCat = await Promise.all(categoryVideoPromises);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 container py-8 space-y-12">
        {categories.map((category, index) => (
          <CategoryRow key={category.id} category={category} videos={videosByCat[index]} />
        ))}
      </main>
    </div>
  );
}
