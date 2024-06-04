export interface MainBanner {
  link: Link;
  src: Src;
  title: string;
  id: string;
}

export interface Link {
  url: string;
  target: string;
}

export interface Src {
  desktop: string;
  mobile: string;
}
