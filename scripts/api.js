export async function fetchData(key) {
    try {
        const response = await fetch(`https://date.nager.at/api/v3/AvailableCountries`).then((response) => response.json());
        return response.filter((item) => { return item?.name?.toLowerCase()?.includes(key); });
    }
    catch (error) {
        console.log(error);
        return [];
    }
}
//# sourceMappingURL=api.js.map