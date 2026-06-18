const textGegree = document.getElementById("textdegree");
const textPlace = document.getElementById("textplace");
const country = document.getElementById("country");
const textWeather = document.getElementById("textweather");
const textInput = document.getElementById("input");
const searchBtn = document.getElementById("search-btn");
const windFlow = document.getElementById("windflow");
const humidity = document.getElementById("humidity");
const preception = document.getElementById("preception");
const windy = document.getElementById("windy");


let res;


searchBtn.addEventListener("click", function () {

    res = textInput.value;
    getWeather();
});

const getWeather = async () => {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${res}&units=metric&appid=5756d9474f0081f3534e201d7d0020bd`
    );
    const data = await response.json();
    console.log(data.weather.main);

    textGegree.textContent = (data.wind.deg);
    textPlace.textContent = (data.name);
    country.textContent = (data.sys.country);
    textWeather.textContent = (data.weather[0].main);
    windFlow.textContent = (data.wind.speed);
    humidity.textContent = (data.main.humidity);
    preception.textContent = (data.main.pressure);
    windy.textContent = (data.wind.deg);

}