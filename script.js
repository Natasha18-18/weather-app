// API Key
const apiKey = "2c5797b962a5941cf4834157f2e3ab69"; // 👈 apni key yaha paste karo

// Elements
const searchInput = document.getElementById("search-inp");
const searchBtn = document.getElementById("search-btn");

const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const condition = document.getElementById("condition");
const weatherImg = document.getElementById("weather-img");
const errorMsg = document.getElementById("errMessage");


// UI Update Function (clean & reusable)
function updateUI(data){
    cityName.innerText = data.name;
    temperature.innerText = `${Math.round(data.main.temp)}°C`;
    humidity.innerText = `${data.main.humidity}%`;
    wind.innerText = `${data.wind.speed} km/h`;
    condition.innerText = data.weather[0].main;

    const iconCode = data.weather[0].icon;
    weatherImg.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}


// Clear UI (error ke time)
function clearUI(){
    cityName.innerText = "";
    temperature.innerText = "";
    humidity.innerText = "";
    wind.innerText = "";
    condition.innerText = "";
    weatherImg.src = "";
}


// 🌍 Fetch by City
async function getWeather(city){
    try{
        errorMsg.innerText = "";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();
        updateUI(data);

    }catch(err){
        clearUI();
        errorMsg.innerText = "❌ City not found!";
    }
}


// Fetch by Location
function getLocationWeather(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(async (position)=>{

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            try{
                const response = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
                );

                if(!response.ok){
                    throw new Error("Location error");
                }

                const data = await response.json();
                updateUI(data);

            }catch(err){
                errorMsg.innerText = "⚠️ Unable to fetch location weather";
                getWeather("Delhi"); // fallback
            }

        }, ()=>{
            errorMsg.innerText = "❌ Location permission denied";
            getWeather("Delhi"); // fallback
        });

    }else{
        errorMsg.innerText = "Geolocation not supported";
        getWeather("Delhi"); // fallback
    }
}


// Button Click
searchBtn.addEventListener("click", ()=>{
    const city = searchInput.value.trim();

    if(city === ""){
        errorMsg.innerText = "⚠️ Please enter a city name";
        return;
    }

    getWeather(city);
});


// Enter Key Support
searchInput.addEventListener("keypress",(e)=>{
    if(e.key === "Enter"){
        searchBtn.click();
    }
});


// App Load → Auto Weather
window.addEventListener("load", ()=>{
    getLocationWeather();
});