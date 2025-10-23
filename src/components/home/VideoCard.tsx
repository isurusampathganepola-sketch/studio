import Link from 'next/link';
import Image from 'next/image';
import type { Video } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type VideoCardProps = {
  video: Video;
};

export default function VideoCard({ video }: VideoCardProps) {
  const placeholder = PlaceHolderImages.find(p => p.id === video.thumbnailId);

  return (
    <div className="w-60 flex-shrink-0">
      <Link 
        href={`/watch/${video.id}`} 
        className="group block rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent"
        aria-label={`Play ${video.title}`}
      >
        <Card className="overflow-hidden bg-card border-transparent transition-transform duration-300 ease-in-out group-hover:scale-105">
          <CardContent className="p-0">
            <div className="aspect-video relative">
              {placeholder ? (
                <Image
                  src={placeholder.imageUrl}
                  alt={video.title}
                  fill
                  className="object-cover"
                  sizes="240px"
                  data-ai-hint={placeholder.imageHint}
                />
              ) : (
                <div className="w-full h-full bg-secondary flex items-center justify-center">
                  <p className="text-muted-foreground text-sm">Image not available</p>
                </div>
              )}
            </div>
            <div className="p-3">
              <h3 className="font-semibold truncate text-base">{video.title}</h3>
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}
