import {
    debounce, executeDebounce, openOrCloseSuggestionBox,
    hideList, isSuggestionBoxOpen, suggestionSelected, doSuggestionsExist, alterClasses
} from "./searchLogic.js"


const searchInput = document.getElementById('search-input') as HTMLInputElement
const suggestionList = document.getElementById('suggestions-list') as HTMLElement

document.addEventListener('click', function (event) {
    const targetNode = event.target as Node

    if (!searchInput.contains(targetNode) && !suggestionList.contains(targetNode)) {
        hideList()
    }
})

searchInput.addEventListener('keyup', async function () {
    const input = document.getElementById('search-input') as HTMLInputElement
    let userInput = input?.value?.trim()
    if (userInput) {
        processDebounce(userInput)
    } else {
        isSuggestionBoxOpen && hideList()
    }
})

searchInput.addEventListener('focus', function () {
    doSuggestionsExist && alterClasses()
})

const processDebounce = debounce((inputsVal) => {
    executeDebounce(inputsVal)
}, 500)

suggestionList.addEventListener('click', function (event: Event) {
    suggestionSelected(event)
}) 