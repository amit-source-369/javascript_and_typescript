const locationButton = document.getElementById('get_location')

async function getData(lat, long) {
    const promise = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=05ee155c2bd34a3cb1f145230260503&q=${lat}, ${long} &aqi=yes`
    )
    return await promise.json()
}

async function gotLocation(position) {
    const result = await getData(position.coords.latitude, position.coords.longitude)
    console.log(result);
    
}

function failedToGet() {
    console.log("There was some issue!");
    
}

locationButton.addEventListener("click", async () => {
    const result = navigator.geolocation.getCurrentPosition(gotLocation, failedToGet)
})