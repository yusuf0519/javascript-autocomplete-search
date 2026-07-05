import { type Country } from './api.js';
export declare let isSuggestionBoxOpen: boolean;
export declare let doSuggestionsExist: boolean;
export declare function debounce<T extends (...args: any[]) => any>(func: T, delay?: number): (...args: Parameters<T>) => void;
export declare function executeDebounce(value: string): Promise<void>;
export declare function openOrCloseSuggestionBox(suggestions: Country[]): void;
export declare function alterClasses(): void;
export declare function hideList(): void;
export declare function suggestionSelected(event: Event): void;
//# sourceMappingURL=searchLogic.d.ts.map