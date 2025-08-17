const apiKey = "7fa00e0408962cde96394ac21fd61ecf";

const card = document.querySelector(".card");
const inputValue = document.querySelector(".inputValue");
const searchBtn = document.querySelector(".searchBtn");
const weather = document.querySelector(".weather");

inputValue.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

// Hide the weather card initially
searchBtn.addEventListener("click", async () => {
  const city = inputValue.value.trim();
  if (city) {
    try {
      const weatherData = await getWeatherData(city);
      displayWeatherInfo(weatherData);
    } catch (error) {
      console.error(error);
      displayError(error);
    }
  } else {
    displayError("Please Enter a City!");
  }
});

async function getWeatherData(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`;
  const response = await fetch(apiUrl);
  if (!response.ok) {
    throw new Error("Could not Fetch Weather Data");
  }

  return await response.json();
}

function displayWeatherInfo(data) {
  console.log(data);

  const {
    name: city,
    main: { temp, humidity },
    weather: [{ description, id }],
    wind: { speed },
  } = data;
  const weatherCard = document.querySelector(".weather");

  weatherCard.textContent = "";

  let dataInputs = `<img src="${getWeatherImage(
    id
  )}" alt="" srcset="" class="weather-icon" />
         <p style="margin-top:-10px; padding-bottom: 20px; font-size: 20px; ">${description}</p>
        
        <h1 class="temp">${temp}°c</h1>
        <h2 class="city">${city}</h2>
        <div class="details">
          <div class="col">
            <img src="images/humidity.png" alt="" />
            <div>
              <p class="humidity">${humidity}%</p>
              <p>Humidity</p>
            </div>
          </div>

          <div class="col">
            <img src="images/wind.png" alt="" />
            <div>
              <p class="wind">${speed}km/h</p>
              <p>wind speed</p>
            </div>
          </div>
        </div> `;

  weather.innerHTML = dataInputs;
  inputValue.value = "";
}

function getWeatherImage(weatherId) {
  switch (true) {
    case weatherId >= 200 && weatherId < 600:
      return "images/rain.png";

    case weatherId >= 600 && weatherId < 700:
      return "images/snow.png";

    case weatherId >= 700 && weatherId < 800:
      return "images/mist.png";

    case weatherId === 800:
      return "images/clear.png";

    case weatherId >= 801 && weatherId < 810:
      return "images/clouds.png";
    default:
      return "❓❓";
  }
}

function displayError(message) {
  const errorDisplay = document.createElement("p");
  errorDisplay.textContent = message;
  errorDisplay.classList.add("errorDisplay");

  weather.textContent = "";
  weather.style.display = "flex";
  weather.style.justifyContent = "center";
  weather.append(errorDisplay);
}
