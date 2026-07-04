import { debounce, executeDebounce, openOrCloseSuggestionBox, hideList, isSuggestionBoxOpen, suggestionSelected, doSuggestionsExist, alterClasses } from "./searchLogic.js"


const searchInput = document.getElementById('search-input')

document.addEventListener('click', function (event) {
    const suggestionList = document.getElementById('suggestions-list')
    if (!searchInput.contains(event.target) && !suggestionList.contains(event.target)) {
        hideList()
    }
})

searchInput.addEventListener('keyup', async function () {
    const input = document.getElementById('search-input')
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

document.getElementById('suggestions-list').addEventListener('click', function (event) {
    suggestionSelected(event)
})