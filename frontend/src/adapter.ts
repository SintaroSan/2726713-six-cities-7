import type { Comment, NewComment, NewOffer, Offer, OfferPreview, User } from './types/types';
import type {
  ServerComment,
  ServerNewComment,
  ServerNewOffer,
  ServerOffer,
  ServerOfferPreview,
  ServerUser,
} from './types/server';
import { BACKEND_URL } from './const';

const getAvatarUrl = (avatarPath: string): string =>
  avatarPath.startsWith('/') ? `${BACKEND_URL}${avatarPath}` : avatarPath;

export const adaptUserToClient = ({ name, email, avatarPath, type }: ServerUser): User => ({
  name,
  email,
  type,
  avatarUrl: getAvatarUrl(avatarPath),
});

export const adaptOfferPreviewToClient = ({
  id,
  title,
  type,
  price,
  isFavorite,
  isPremium,
  city,
  previewImage,
  rating,
}: ServerOfferPreview): OfferPreview => ({
  id,
  title,
  type,
  price,
  isFavorite,
  isPremium,
  city,
  previewImage,
  rating,
});

export const adaptOfferToClient = (offer: ServerOffer): Offer => ({
  ...adaptOfferPreviewToClient(offer),
  description: offer.description,
  images: offer.images,
  bedrooms: offer.bedrooms,
  maxAdults: offer.maxAdults,
  goods: offer.goods,
  location: offer.location,
  host: adaptUserToClient(offer.author),
});

export const adaptOfferToServer = ({
  title,
  description,
  city,
  previewImage,
  images,
  isPremium,
  type,
  bedrooms,
  maxAdults,
  price,
  goods,
  location,
}: NewOffer): ServerNewOffer => ({
  title,
  description,
  city: city.name,
  previewImage,
  images,
  isPremium,
  type,
  bedrooms,
  maxAdults,
  price,
  goods,
  location,
});

export const adaptCommentToClient = ({ id, text, postDate, rating, author }: ServerComment): Comment => ({
  id,
  comment: text,
  date: postDate,
  rating,
  user: adaptUserToClient(author),
});

export const adaptCommentToServer = ({ comment, rating }: NewComment): ServerNewComment => ({
  text: comment,
  rating,
});
