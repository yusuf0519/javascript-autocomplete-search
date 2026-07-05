export interface Country {
    countryCode: string;
    name: string;
}

export async function fetchData(key: string) {
    try {

        const response: Country[] = await fetch(`https://date.nager.at/api/v3/AvailableCountries`).then((response) =>
            response.json())
        return response.filter((item: Country) => { return item?.name?.toLowerCase()?.includes(key) })
    } catch (error) {
        console.log(error)
        return []
    }
}