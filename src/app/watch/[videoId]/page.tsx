import { getVideoById } from '@/lib/data';
import { notFound } from 'next/navigation';
import VideoPlayer from '@/components/watch/VideoPlayer';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default async function WatchPage({ params }: { params: { videoId: string } }) {
  const video = await getVideoById(params.videoId);

  if (!video) {
    notFound();
  }

  return (
    <div className="relative h-screen w-screen bg-black flex flex-col">
      <div className="absolute top-6 left-6 z-20">
        <Button asChild variant="outline" className="bg-black/50 text-white hover:bg-primary hover:text-primary-foreground border-white/50 hover:border-primary">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Browse
          </Link>
        </Button>
      </div>
      <VideoPlayer video={video} />
    </div>
  );
}
