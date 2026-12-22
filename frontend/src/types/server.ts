import type { City, CityName, Location, NewOffer, Type } from './types';
import type { UserType } from '../const';

export type ServerUser = {
  id: string;
  name: string;
  email: string;
  avatarPath: string;
  type: UserType;
};

export type ServerLoggedUser = ServerUser & { token: string };

export type ServerOfferPreview = {
  id: string;
  title: string;
  type: Type;
  price: number;
  isFavorite: boolean;
  isPremium: boolean;
  postDate: string;
  city: City;
  previewImage: string;
  rating: number;
  commentsCount: number;
};

export type ServerOffer = ServerOfferPreview & {
  description: string;
  images: string[];
  bedrooms: number;
  maxAdults: number;
  goods: string[];
  author: ServerUser;
  location: Location;
};

export type ServerNewOffer = Omit<NewOffer, 'city'> & { city: CityName };

export type ServerComment = {
  id: string;
  text: string;
  postDate: string;
  rating: number;
  author: ServerUser;
};

export type ServerNewComment = Pick<ServerComment, 'text' | 'rating'>;
