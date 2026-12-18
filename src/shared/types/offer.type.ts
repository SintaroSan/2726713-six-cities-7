import { City } from './city.enum.js';
import { Good } from './good.enum.js';
import { Location } from './location.type.js';
import { OfferType } from './offer-type.enum.js';
import { User } from './user.type.js';

// Предложение по аренде (ТЗ, п. 3.2)
export type Offer = {
  title: string; // Наименование, 10–100 символов
  description: string; // Описание, 20–1024 символа
  postDate: Date; // Дата публикации
  city: City; // Город
  previewImage: string; // Ссылка на превью
  images: string[]; // Ссылки на фотографии, всегда 6
  isPremium: boolean; // Флаг «Премиум»
  isFavorite: boolean; // Флаг «Избранное»
  rating: number; // Рейтинг 1–5, один знак после запятой
  type: OfferType; // Тип жилья
  bedrooms: number; // Количество комнат 1–8
  maxAdults: number; // Количество гостей 1–10
  price: number; // Стоимость аренды 100–100 000
  goods: Good[]; // Удобства, одно или несколько
  author: User; // Автор предложения
  commentsCount: number; // Количество комментариев, считается автоматически
  location: Location; // Координаты
};
