export interface UnsplashImage {
  id: string;
  slug: string;
  description: string;
  alt_description: string;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    small_s3: string;
    thumb: string;
  };
  views: number;
  user: {
    name: string;
    username: string;
    profile_image: {
      small: string;
      medium: string;
      large: string;
    };
  };
}

export interface ImageDocument extends UnsplashImage {
  createdAt: string;
  searchTerm: string;
}
