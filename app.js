function searchWeather(){
   let txtCity = document.getElementById("location").value;
   loardweather(txtCity);
}

function loardweather(location){
    fetch("https://api.weatherapi.com/v1/current.json?key=d04bd9b6aa634ec497692217261311&q=" + location)
    .then(res => res.json())
    .then(data => {
        console.log(data);
        document.getElementById("lblDisplay").innerHTML=`
        <p class="mt-3" style="font-size: 25px;"><img src="location.png" width="20px">${ data.location.name+", " +data.location.country}</p>
        <p style="font-size: 60px;">${data.current.temp_c}℃</p>
        <img src="${data.current.condition.icon}" alt="">
        <h5>${data.current.condition.text}</h5> `   
    });
}

navigator.geolocation.getCurrentPosition((position) => {
    console.log(position.coords.latitude);
    console.log(position.coords.longitude);
    loardweather(position.coords.latitude + "," +position.coords.longitude) 
})