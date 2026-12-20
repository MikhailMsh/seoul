// Общие типы данных гида

/** Происхождение записи — чтобы всегда было видно, откуда информация */
export type Source = "personal" | "editorial";
/** Насколько информация проверена */
export type Verification = "verified" | "check";

export type Category =
  | "cafes"
  | "food"
  | "shopping"
  | "sights"
  | "markets"
  | "fun"
  | "favorites"
  | "other"
  | "review";

export interface Place {
  id: string;
  name: string;            // как показываем на сайте
  nameKo?: string;         // корейское название, если известно
  nameEn?: string;         // английское название, если известно
  district: string;        // id района из districts.ts или "other"
  category: Category;
  source: Source;
  verification: Verification;
  description?: string;    // короткое описание (редакционное)
  note?: string;           // оригинальная личная заметка — без изменений
  noteDate?: string;
  rating?: number;         // только если это ваша собственная оценка из Takeout
  googleUrl?: string;      // оригинальная ссылка из Takeout или поиск по названию
  query: string;           // строка поиска для Google / Naver
  lat?: number;            // координаты: из Takeout либо примерные (approx: true)
  lng?: number;
  approx?: boolean;
  photo?: string;
  origin?: string;
  address?: string;         // откуда место: отзыв, список Google и т.п.
}

export interface District {
  id: string;
  name: string;      // латиница — так названия видно на вывесках и в метро
  ru: string;        // по-русски
  ko: string;
  photo?: string;
  photoCaption?: string;
  lead: string;
  todo: string[];
  eat: string[];
  places: { name: string; query: string; note?: string }[];
  bestTime: string;
  metro: string;
  lat: number;
  lng: number;
}
