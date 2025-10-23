export type Video = {
  id: string;
  title: string;
  description: string;
  thumbnailId: string;
  videoUrl: string;
  categoryId: string;
};

export type Category = {
  id: string;
  name: string;
};

export const categories: Category[] = [
  { id: 'featured', name: 'Featured' },
  { id: 'movies', name: 'Movies' },
  { id: 'tv-shows', name: 'TV Shows' },
  { id: 'anime', name: 'Anime' },
  { id: 'documentaries', name: 'Documentaries' },
];

export const videos: Video[] = [
  // Featured
  {
    id: 'big-buck-bunny',
    title: 'Big Buck Bunny',
    description: 'A large and lovable rabbit deals with three mischievous rodents.',
    thumbnailId: '1',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    categoryId: 'featured',
  },
  {
    id: 'elephants-dream',
    title: 'Elephants Dream',
    description: 'Two strange characters explore a surreal mechanical world.',
    thumbnailId: '2',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    categoryId: 'featured',
  },
  {
    id: 'sintel',
    title: 'Sintel',
    description: 'A lonely girl, Sintel, finds a baby dragon and forms a bond with it.',
    thumbnailId: '3',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    categoryId: 'featured',
  },
  // Movies
  {
    id: 'tears-of-steel',
    title: 'Tears of Steel',
    description: 'A group of warriors and scientists fight to save the world from destructive robots.',
    thumbnailId: '4',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    categoryId: 'movies',
  },
  {
    id: 'for-bigger-blazes',
    title: 'For Bigger Blazes',
    description: 'A short film about the joy of creating.',
    thumbnailId: '5',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    categoryId: 'movies',
  },
  // TV Shows
  {
    id: 'for-bigger-escapes',
    title: 'For Bigger Escapes',
    description: 'An adventurous journey into the wild.',
    thumbnailId: '6',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    categoryId: 'tv-shows',
  },
  {
    id: 'for-bigger-fun',
    title: 'For Bigger Fun',
    description: 'A compilation of fun and exciting moments.',
    thumbnailId: '7',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    categoryId: 'tv-shows',
  },
  // Anime
  {
    id: 'for-bigger-joyrides',
    title: 'For Bigger Joyrides',
    description: 'High-speed action and thrilling chases.',
    thumbnailId: '8',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    categoryId: 'anime',
  },
  {
    id: 'we-are-going-on-bullrun',
    title: 'We Are Going On Bullrun',
    description: 'An epic tale of adventure and bravery.',
    thumbnailId: '9',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    categoryId: 'anime',
  },
  // Documentaries
  {
    id: 'what-car',
    title: 'What Car?',
    description: 'An in-depth look at the world of automobiles.',
    thumbnailId: '10',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
    categoryId: 'documentaries',
  },
  {
    id: 'subaru-outback',
    title: 'Subaru Outback On Street',
    description: 'A drive-through of city streets with the Subaru Outback.',
    thumbnailId: '11',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    categoryId: 'documentaries',
  }
];

export const getCategories = async (): Promise<Category[]> => {
  return new Promise(resolve => setTimeout(() => resolve(categories), 50));
};

export const getVideosForCategory = async (categoryId: string): Promise<Video[]> => {
  return new Promise(resolve => setTimeout(() => resolve(videos.filter((video) => video.categoryId === categoryId)), 50));
};

export const getVideoById = async (videoId: string): Promise<Video | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(videos.find((video) => video.id === videoId)), 50));
};
