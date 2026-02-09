export interface DictionaryData {
  word: string;
  phonetic: string;
  definition: string;
  banglaTranslation: string;
  banglaSynonyms: string[];
  englishSynonyms: string[];
  origin: string;
  examples: string[];
}

export type ViewState = 'home' | 'results';
