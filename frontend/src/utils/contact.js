import { BUSINESS } from '../seo/config';

const DEFAULT_MESSAGE = "Hi Errorr, I'd like a free audit for my business.";

export const whatsappUrl = (text = DEFAULT_MESSAGE) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
