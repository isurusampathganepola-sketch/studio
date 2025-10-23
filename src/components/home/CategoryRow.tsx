import type { Category, Video } from '@/lib/data';
import VideoCard from './VideoCard';

type CategoryRowProps = {
  category: Category;
  videos: Video[];
};

export default function CategoryRow({ category, videos }: CategoryRowProps) {
  if (videos.length === 0) return null;

  return (
    <section aria-labelledby={`category-${category.id}-heading`}>
      <h2 id={`category-${category.id}-heading`} className="text-2xl font-bold mb-4 font-headline">
        {category.name}
      </h2>
      <div className="flex space-x-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
        <div className="flex-shrink-0 w-1"></div>
      </div>
    </section>
  );
}
