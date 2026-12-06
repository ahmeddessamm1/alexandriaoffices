// Photo registry. Only images with a free license (public domain, CC0, CC BY, CC BY-SA) from Wikimedia Commons.
// Every photo shows its credit wherever it is displayed (see components/Photo.astro).
import type { ImageMetadata } from 'astro';
import corniche from '../assets/photos/corniche.jpg';
import saadZaghloul from '../assets/photos/saad-zaghloul-square.jpg';
import sportingClub from '../assets/photos/sporting-club.jpg';
import sidiGaber from '../assets/photos/sidi-gaber-station.jpg';
import smouha from '../assets/photos/smouha.jpg';
import sanStefano from '../assets/photos/san-stefano.jpg';

export interface Photo {
  file: ImageMetadata;
  alt: { en: string; ar: string };
  author: string;
  license: string;
  licenseUrl: string;
  source: string; // Commons file page
}

export const PHOTOS = {
  corniche: {
    file: corniche,
    alt: { en: 'The Alexandria Corniche curving along the Mediterranean on a sunny day', ar: 'كورنيش إسكندرية على البحر المتوسط في يوم مشمس' },
    author: 'Abdelrhman 1990', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Corniche_of_Alexandria.jpg',
  },
  saadZaghloul: {
    file: saadZaghloul,
    alt: { en: 'Saad Zaghloul Square near Raml Station, with palm trees and the sea behind', ar: 'ميدان سعد زغلول جنب محطة الرمل، بالنخل والبحر وراه' },
    author: 'Marsupium', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Saad_Zaghloul_square_04.jpg',
  },
  sportingClub: {
    file: sportingClub,
    alt: { en: 'The entrance gate of the Alexandria Sporting Club', ar: 'بوابة نادي سبورتنج في إسكندرية' },
    author: 'Abdelrhman 1990', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Alexandria_Sporting_Club.jpg',
  },
  sidiGaber: {
    file: sidiGaber,
    alt: { en: 'The modern concourse of Sidi Gaber railway station in Alexandria', ar: 'صالة محطة قطر سيدي جابر في إسكندرية' },
    author: 'Mohammed Mahdy', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:%D9%85%D8%AD%D8%B7%D8%A9_%D9%82%D8%B7%D8%A7%D8%B1_%D8%B3%D9%8A%D8%AF%D9%8A_%D8%AC%D8%A7%D8%A8%D8%B1_%D8%A7%D9%84%D8%A7%D8%B3%D9%83%D9%86%D8%AF%D8%B1%D9%8A%D8%A9.jpg',
  },
  smouha: {
    file: smouha,
    alt: { en: 'Modern residential and office buildings along a palm-lined street in Smouha', ar: 'عماير سكنية ومكاتب حديثة على شارع فيه نخل في سموحة' },
    author: 'Abdelrhman 1990', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Smouha.jpg',
  },
  sanStefano: {
    file: sanStefano,
    alt: { en: 'The San Stefano Grand Plaza towers on the Alexandria seafront', ar: 'أبراج سان ستيفانو جراند بلازا على بحر إسكندرية' },
    author: 'Sowr', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:San_Stefano_Grand_Plaza,_Alexandria,_Egypt.jpg',
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

// Which photo leads each district page and guide (by guide `key`).
export const AREA_PHOTOS: Partial<Record<string, PhotoKey>> = {
  'seafront-east': 'sanStefano',
  'smouha': 'smouha',
  'sidi-gaber': 'sidiGaber',
  'downtown-raml': 'saadZaghloul',
  'sporting-ibrahimiya': 'sportingClub',
};
export const GUIDE_PHOTOS: Partial<Record<string, PhotoKey>> = {
  'lease': 'saadZaghloul',
  'venues': 'sanStefano',
  foreign: 'sidiGaber',
  compare: 'smouha',
  districts: 'corniche',
};
