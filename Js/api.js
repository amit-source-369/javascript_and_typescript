const button = document.getElementById("btnSearch")
const city = document.getElementById("cityInput")
const cityName = document.getElementById('city_name')
const cityTime = document.getElementById('city_time')
const cityTemp = document.getElementById('city_temp')

async function getData(cityName) {
    const promise = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=05ee155c2bd34a3cb1f145230260503&q=${cityName}&aqi=yes`
    )
    return await promise.json()
}

button.addEventListener("click", async () => {
    const value = city.value;
    const result = await getData(value)
    cityName.innerText = `${result.location.name}, ${result.location.region} - ${result.location.country}`
    cityTime.innerText = `${result.location.localtime}`
    cityTemp.innerText = `Celcius - ${result.current.temp_c}, FahrenHiet - ${result.current.temp_f}`
})

const a = 12