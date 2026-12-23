export interface ImageAsset {
  src: string;
  alt?: string | null;
  width?: number;
  height?: number;
}

export interface SiteMeta {
  title?: string;
  baseTitle?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  opengraph_title?: string;
  opengraph_description?: string;
  twitter_title?: string;
  twitter_description?: string;
}

export interface BreadcrumbItem {
  text: string;
  href?: string;
}

export interface UtpItem {
  name: string;
  value: string;
}

export interface IconItem {
  html: string;
}

export interface ServiceType {
  id?: number;
  name: string;
  slug: string;
  count?: number;
  count_title?: string;
}

export interface NamedItem {
  id?: number;
  name: string;
  slug?: string;
  value?: string | number;
  count?: number;
}

export interface WeatherInfo {
  service_slug?: string;
  weather?: string | number;
  country?: string;
  city?: string;
}

export interface ArticleSummary {
  id?: number;
  slug: string;
  name: string;
  date: number;
  type?: string;
  country?: string;
  country_slug?: string;
  theme?: string;
  theme_id?: number;
  picture?: ImageAsset | null;
}

export interface ArticleConstructorBlock {
  type: 'text' | 'quote' | 'slider' | string;
  text?: string;
  pictures?: ImageAsset[];
}

export interface ArticleDetail extends ArticleSummary {
  article_type?: string;
  time?: string | number;
  service?: string;
  service_slug?: string;
  service_type_slug?: string;
  detail_text?: ArticleConstructorBlock[];
}

export interface ArticlesResponse {
  total?: number;
  items?: ArticleSummary[];
}

export interface ReviewItem {
  name?: string;
  city?: string;
  service?: string;
  text?: string;
  audio?: string;
  video?: string;
  video_preview?: ImageAsset | null;
  picture?: ImageAsset | null;
}

export interface ReviewType {
  name: string;
  value: string;
  count?: number;
}

export interface ReviewsResponse {
  total?: number;
  items?: ReviewItem[];
  review_types?: ReviewType[];
}

export interface AdditionalServiceItem {
  id?: number;
  name: string;
  slug: string;
  description?: string;
  picture?: ImageAsset | null;
  utp?: UtpItem[];
}

export interface AdditionalServicesResponse {
  total?: number;
  items?: AdditionalServiceItem[];
}

export interface ServiceListItem {
  id?: number;
  name: string;
  slug: string;
  type?: string;
  country_description?: string;
  index_description?: string;
  picture?: ImageAsset | null;
  utp?: UtpItem[];
}

export interface ServicesResponse {
  name?: string;
  description?: string;
  total?: number;
  items?: ServiceListItem[];
  filter?: NamedItem[];
}

export interface AdvantageItem {
  name: string;
  value?: string;
  description?: string;
  icons?: IconItem[];
}

export interface VariantComposition {
  name: string;
  description?: string;
  compare?: boolean;
}

export interface VariantPriceItem {
  name: string;
  value?: string;
}

export interface ServiceVariant {
  name: string;
  color?: string;
  pay_system?: string;
  price?: number | string;
  currency?: string;
  price_additional?: string;
  limit?: UtpItem[];
  prices?: VariantPriceItem[];
  composition?: VariantComposition[];
}

export interface DocumentItem {
  name: string;
  description?: string;
}

export interface ProcessItem {
  time: string;
  description: string;
}

export interface ServiceDetail {
  service_id?: number;
  country_id?: number;
  name: string;
  type?: string;
  description?: string;
  picture?: ImageAsset | null;
  utp?: UtpItem[];
  tags?: string[];
  advantage_title?: string;
  advantages?: Record<string, AdvantageItem | ImageAsset[] | undefined> & {
    pictures?: ImageAsset[];
  };
  cost_text?: string;
  variants?: ServiceVariant[];
  condition?: string;
  documents?: DocumentItem[];
  process?: {
    items: ProcessItem[];
    picture?: ImageAsset | null;
  };
  test_title?: string;
  test_description?: string;
  test_image?: ImageAsset | null;
  request_description?: string;
  request_image?: ImageAsset | null;
}

export interface TeamMember {
  name: string;
  position?: string;
  description?: string;
  experience?: string;
  country?: string;
  photo?: ImageAsset | null;
  images?: ImageAsset[];
}

export interface GalleryGroup {
  name?: string;
  images: ImageAsset[];
}

export interface GalleryNumber {
  title: string;
  value: string;
}

export interface MountSliderItem {
  title: string;
  value: string | number;
}

export interface SocnetItem {
  name: string;
  link: string;
  icon: string;
}

export interface ServiceGroup {
  slug: string;
  services: NamedItem[];
}

export interface OrderInfo {
  status?: string;
  service_name?: string;
  country_name?: string;
  date_receiving_text?: string;
  date_receiving?: string;
  message?: string;
  date?: string;
}

export interface SharedPageProps {
  meta?: SiteMeta;
  breadcrumbs?: BreadcrumbItem[];
  bodyClass?: string;
  phone?: string;
  email?: string;
  address?: string;
  mapLink?: string;
  tgLink?: string;
  instLink?: string;
  wpLink?: string;
  blogArticles?: ArticleSummary[];
  blogNews?: ArticleSummary[];
  serviceTypes?: ServiceType[];
  additionalServicesResponse?: AdditionalServicesResponse;
  allServices?: NamedItem[];
  countries?: NamedItem[];
  weather?: WeatherInfo | null;
  weather_text?: string;
  article?: ArticleSummary | null;
  reviewsResponse?: ReviewsResponse;
  dehydratedState?: unknown;
}
