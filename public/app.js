document.getElementById("location").addEventListener("keydown",function(event){
   if(event.key === "Enter"){
        event.preventDefault();
        document.getElementById("mybutton").click();
   }     
});

function searchWeather() {
    // event.preventDefault();
    let txtCity = document.getElementById("location").value;
    if(txtCity.trim() === ""){
        alert("please Enter a Location");
        return;
    }
    loardweather(txtCity);
}

let latitude;
let longitude;

function loardweather(location) {
    fetch(`/api/weather?q=${encodeURIComponent(location)}`)
        .then(res =>{
            if (!res.ok) {
                throw new Error("Location not found or API error");
            }
            return res.json();
        })
        .then(data => {
            console.log(data);
            document.getElementById("lblDisplay").innerHTML = `
        <p class="mt-3" style="font-size: 25px; text-center"><img src="location (1).png" width="25px"> ${data.location.name + ", " + data.location.country}</p>
        <p style="font-size: 60px ; class="temperature ; text-center">${data.current.temp_c}<span class="unit">℃<span></p>
        <img src="${data.current.condition.icon}" alt="" width="73px">
        <h5>${data.current.condition.text}</h5> 
        `

            latitude = data.location.lat;
            longitude = data.location.lon;

            let forecastHTML = "";

            for (let i = 0; i < data.forecast.forecastday.length; i++) {
                let day = data.forecast.forecastday[i];
                forecastHTML += `
        <div class="col">

            <div class="card h-100 text-center p-3"
                style="background-color: rgba(6, 20, 63, 0.88); color: white;">
                <h5>${day.date}</h5>
                <img src="https:${day.day.condition.icon}"
                     width="60px"
                     class="mx-auto">
                <p>${day.day.condition.text}</p>
                <h4>${day.day.avgtemp_c}°C</h4>
            </div>

        </div>
    `;
            }
            document.getElementById("forecast").innerHTML = forecastHTML;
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

