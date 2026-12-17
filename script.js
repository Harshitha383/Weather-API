const cityInput = document.querySelector('.city-input');
const searchBtn = document.querySelector('.search-btn');

const weatherInfoSection = document.querySelector('.weather-info');
const notFoundSection = document.querySelector('.not-found ');
const searchCitySection = document.querySelector('.search-city ');

const countryTxtSection = document.querySelector('.country-txt');
const tempTxtSection = document.querySelector('.temp-txt');
const conditionTxtSection = document.querySelector('.condition-txt ');
const humidityValueTxt = document.querySelector('.humidity-value-txt');
const windValueTxt = document.querySelector('.wind-value-txt');
const weatherSummaryImg = document.querySelector('.weather-summary-img');
const currentDataTxt = document.querySelector('.current-data-txt')

const apiKey = '2707efde04e624c9af2db01bec0bfabc'

searchBtn.addEventListener('click', () => {
    if (cityInput.value.trim() !='') {
    updateWeatherInfo(cityInput.value)
    cityInput.value = ''
    cityInput.blur()
    }
})
cityInput.addEventListener('keydown',(event) => {
    if (event.key == 'Enter' &&
        cityInput.value.trim() !=''
    ) {
        updateWeatherInfo(cityInput.value)
        cityInput.value = ''
        cityInput.blur()

    }
})
 async function getFetchData(endPoint,city){
    const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`;

     const response =await fetch(apiUrl)

     return response.json()
}

async function  updateWeatherInfo(city) {
    const weatherData =await getFetchData('weather',city)

    if (weatherData.cod !=200){
        showDisplaySection(notFoundSection)
        return
    }
    console.log(weatherData)

    const{
        name:country,
        main:{temp, humidity},
        weather:[{id,main}],
        wind:{speed}
    }=weatherData

    countryTxtSection.textContent = country
    tempTxtSection.textContent = Math.round(temp) + '°C'
    conditionTxtSection.textContent = main

    showDisplaySection(weatherInfoSection)
            
}
function  showDisplaySection(section) {
    [weatherInfoSection, searchCitySection, notFoundSection]
      .forEach(section => section.style.display = 'none')

      section.style.display = 'flex'
}
