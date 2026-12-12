const url = `https://api.openweathermap.org/data/2.5/weather`
const key = `cc28800804c8b0e7eab66f7593ba8a0d`
const cityList = {
    Kyiv: 703448,
    London: 2643743,
    Paris: 2968815,
    Athens: 264371,
    Rome: 3169070,
    Warsaw: 756135,
    Madrid: 6359304
}
const form = document.querySelector('form')
function createinput() {
    form.textContent = ''
    const input = document.createElement('input')
    input.type = 'text'
    input.placeholder = 'Enter city name'
    input.classList.add('form-input')

    const button = document.createElement('button')
    button.type = 'submit'
    button.classList.add('form-button')

    const img = document.createElement('img')
    img.setAttribute('src', '/img/search.svg')
    img.setAttribute('alt', 'Search')

    button.appendChild(img)
    form.appendChild(input)
    form.appendChild(button)
}
function createSelect() {
    form.textContent = ''
    const select = document.createElement('select')
    select.classList.add('card-select')
    select.addEventListener('change', getWeather)
    for (let key in cityList) {
        const option = document.createElement('option')
        option.value = cityList[key]
        option.textContent = key
        select.appendChild(option)
    }
    form.appendChild(select)

    const img = document.createElement('img')
    img.setAttribute('src', '/img/Group.svg')
    img.setAttribute('alt', 'arrow')
    form.appendChild(img)
}

function getWeather() {
    const city = document.querySelector('.card-select').value
    fetch(`${url}?id=${city}&appid=${key}`)
        .then((res) => res.json())
        .then((data) => showData(data))
}

const tempID = document.getElementById('temp')
const descriptionID = document.getElementById('description')
const windspeedID = document.getElementById('wind-speed')
const feelslikeID = document.getElementById('feels-like')
const sunsetID = document.getElementById('Sunset')
const visibilityID = document.getElementById('Visibillity')
const pressureID = document.getElementById('Pressure')
const windDiretionID = document.getElementById('wind-direction')
const pictureID = document.getElementById('Pic')

function showData(data) {
    const temp = Math.floor(data.main.temp - 273)
    tempID.textContent = temp + '°C'

    descriptionID.textContent = data.weather[0].description

    const windspeed = Math.round(data.wind.speed)
    windspeedID.textContent = 'Wind speed ' + windspeed + 'm/s'

    const feelslike = Math.floor(data.main.feels_like - 273)
    feelslikeID.innerHTML = `Feels like ${feelslike}° |&nbsp`

    const sunset = data.sys.sunset
    const sunsetDate = new Date(sunset * 1000)
    const sunsetHours = sunsetDate.getHours()
    const sunsetMinutes = sunsetDate.getMinutes()
    sunsetID.textContent = 'Sunset ' + sunsetHours + ':' + sunsetMinutes

    visibilityID.textContent = 'Visibility ' + data.visibility / 1000 + ' Km'

    const pressureMbar = data.main.pressure
    const pressureMmHg = Math.round(pressureMbar * 0.750061683)
    pressureID.textContent = 'Pressure ' + pressureMmHg + ' mmHg'

    const windDiretion = data.wind.deg
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
    const index = Math.round(windDiretion / 45) % 8
    windDiretionID.textContent = 'Wind direction ' + directions[index]

    const picture = data.weather[0].icon
    pictureID.setAttribute('src', `https://openweathermap.org/img/wn/${picture}@2x.png`)
}
const checkbox = document.getElementById('checkbox')
checkbox.addEventListener('change', () => (checkbox.checked ? createinput() : createSelect()))

form.addEventListener('submit', (e) => {
    e.preventDefault()
    const city = document.querySelector('.form-input').value.trim().toLowerCase()
    fetch(`${url}?q=${city}&appid=${key}`)
        .then((res) => res.json())
        .then((data) => showData(data))
})

createSelect()
getWeather()
