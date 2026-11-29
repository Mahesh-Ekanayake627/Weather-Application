function searchWeather() {
    let txtCity = document.getElementById("location").value;
    loardweather(txtCity);
}

let latitude;
let longitude;

function loardweather(location) {
    fetch("https://api.weatherapi.com/v1/current.json?key=d04bd9b6aa634ec497692217261311&q=" + location)
        .then(res => res.json())
        .then(data => {
        console.log(data);
        document.getElementById("lblDisplay").innerHTML = `
        <p class="mt-3" style="font-size: 25px;"><img src="location.png" width="20px">${data.location.name + ", " + data.location.country}</p>
        <p style="font-size: 60px ; class="temperature">${data.current.temp_c}<span class="unit">℃<span></p>
        <img src="${data.current.condition.icon}" alt="" width="85px">
        <h5>${data.current.condition.text}</h5> `

            latitude = data.location.lat;
            longitude = data.location.lon;


            map.setView(
                [latitude, longitude],
                10
            );

            marker.setLatLng(
                [latitude, longitude]
            );

            marker.bindPopup(
                    `${data.location.name}, ${data.location.country}`
                )
                .openPopup();
        });
}

navigator.geolocation.getCurrentPosition((position) => {
    let latitude = position.coords.latitude;
    let longitude = position.coords.longitude;

    loardweather(latitude + "," + longitude);
});

const map = L.map('map').setView(
    [6.9271, 79.8612],
    10
);

// Add Map Tiles
L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors'
    }
).addTo(map);

let marker = L.marker([6.9271, 79.8612])
    .addTo(map)
    .bindPopup('Colombo, Sri Lanka');