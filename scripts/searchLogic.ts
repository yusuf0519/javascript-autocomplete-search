import { fetchData, type Country } from './api.js'

export let isSuggestionBoxOpen = false
export let doSuggestionsExist = false

const processCheckCache = checkCache()

export function debounce<T extends (...args: any[]) => any>(func: T, delay: number = 500) {
    let timerId: ReturnType<typeof setTimeout> | null = null
    return (...args: Parameters<T>): void => {
        timerId && clearTimeout(timerId)
        timerId = setTimeout(() => {
            func(...args)
        }, delay)
    }
}

function checkCache() {
    let memoryCache = new Map()
    return async function search(query: string) {
        const key = query?.toLowerCase()?.trim()
        if (!memoryCache.has(key)) {
            const res = await fetchData(key)
            memoryCache.set(key, res)
        }

        return memoryCache.get(key)
    }
}


export async function executeDebounce(value: string) {
    const getCacheOrDb = await processCheckCache(value)

    if (getCacheOrDb.length) {
        isSuggestionBoxOpen = true
        doSuggestionsExist = true
        openOrCloseSuggestionBox(getCacheOrDb)
    } else {
        hideList()
    }
}


export function openOrCloseSuggestionBox(suggestions: Country[]) {
    const suggestionBox = document.querySelector("#suggestions-list") as HTMLElement;
    if (isSuggestionBoxOpen && suggestions.length) {
        let listItem = ''
        suggestions.forEach((element: Country) => {
            listItem += `<li class="country-names" countryCode='${element.countryCode}'>${element.name}</li>`
        });

        alterClasses()
        suggestionBox.innerHTML = listItem
    }
}

export function alterClasses() {
    const inputBox = document.querySelector('#search-input') as HTMLElement
    const liParent = document.querySelector('#suggestions-list') as HTMLElement
    liParent.classList.add('suggestion-border-alternate')
    liParent.classList.remove('suggestions-hidden')
    liParent.classList.remove('d-none')
    inputBox.classList.add('remove-input-border')
}

export function hideList() {
    const inputBox = document.querySelector('#search-input') as HTMLElement
    const liParent = document.querySelector('#suggestions-list') as HTMLElement
    liParent.classList.add('d-none')
    liParent.classList.add('suggestions-hidden')
    inputBox.classList.remove('remove-input-border')
    isSuggestionBoxOpen = false
}

export function suggestionSelected(event: Event) {
    const target = event.target as HTMLElement;
    const countryCode = target?.getAttribute('countryCode')
    const innerHTML = target?.innerHTML
    const inputValue = document.getElementById('search-input') as HTMLInputElement
    inputValue.value = innerHTML
    hideList()
}



