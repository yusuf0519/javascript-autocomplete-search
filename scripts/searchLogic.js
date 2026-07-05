import { fetchData } from './api.js';
export let isSuggestionBoxOpen = false;
export let doSuggestionsExist = false;
const processCheckCache = checkCache();
export function debounce(func, delay = 500) {
    let timerId = null;
    return (...args) => {
        timerId && clearTimeout(timerId);
        timerId = setTimeout(() => {
            func(...args);
        }, delay);
    };
}
function checkCache() {
    let memoryCache = new Map();
    return async function search(query) {
        const key = query?.toLowerCase()?.trim();
        if (!memoryCache.has(key)) {
            const res = await fetchData(key);
            memoryCache.set(key, res);
        }
        return memoryCache.get(key);
    };
}
export async function executeDebounce(value) {
    const getCacheOrDb = await processCheckCache(value);
    if (getCacheOrDb.length) {
        isSuggestionBoxOpen = true;
        doSuggestionsExist = true;
        openOrCloseSuggestionBox(getCacheOrDb);
    }
    else {
        hideList();
    }
}
export function openOrCloseSuggestionBox(suggestions) {
    const suggestionBox = document.querySelector("#suggestions-list");
    if (isSuggestionBoxOpen && suggestions.length) {
        let listItem = '';
        suggestions.forEach((element) => {
            listItem += `<li class="country-names" countryCode='${element.countryCode}'>${element.name}</li>`;
        });
        alterClasses();
        suggestionBox.innerHTML = listItem;
    }
}
export function alterClasses() {
    const inputBox = document.querySelector('#search-input');
    const liParent = document.querySelector('#suggestions-list');
    liParent.classList.add('suggestion-border-alternate');
    liParent.classList.remove('suggestions-hidden');
    liParent.classList.remove('d-none');
    inputBox.classList.add('remove-input-border');
}
export function hideList() {
    const inputBox = document.querySelector('#search-input');
    const liParent = document.querySelector('#suggestions-list');
    liParent.classList.add('d-none');
    liParent.classList.add('suggestions-hidden');
    inputBox.classList.remove('remove-input-border');
    isSuggestionBoxOpen = false;
}
export function suggestionSelected(event) {
    const target = event.target;
    const countryCode = target?.getAttribute('countryCode');
    const innerHTML = target?.innerHTML;
    const inputValue = document.getElementById('search-input');
    inputValue.value = innerHTML;
    hideList();
}
//# sourceMappingURL=searchLogic.js.map