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
        <img src="${data.current.condition.icon}" alt="" >
        <h2>${data.current.condition.text}</h2>
        `   
    });
}

navigator.geolocation.getCurrentPosition((position) => {
    console.log(position.coords.latitude);
    console.log(position.coords.longitude);
    loardweather(position.coords.latitude + "," +position.coords.longitude) 
})