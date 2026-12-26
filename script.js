const welcomeBanner = document.getElementById('welcomeBanner');
const imageEl = document.getElementById('image');
const weather = document.getElementById('weather');
const refresh = document.getElementById('refresh');
const currencyWidget = document.getElementById('currency');

refresh.addEventListener('click', () => {
    window.location.reload();
});

const petnames = [
    "baby",
    "dear",
    "babe",
    "my love",
    "love"
];

const now = new Date();
const dayNumber = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / (1000 * 60 * 60 * 24));
const index = dayNumber % petnames.length;
const petname = petnames[index];

const imageSources = [
    "images/saraAndIBeach.jpeg",
    "images/saraAndIMoving.jpeg",
    "images/saraAndIPark.jpeg",
    "images/saraAndISunset.jpeg",
    "images/20260724_190620.jpg",
    "images/20260724_190614.jpg",
    "images/20260721_180000.jpg",
    "images/20260706_225806.jpg",
    "images/20260702_223538.jpg",
    "images/20260702_223515.jpg",
    "images/20260628_155609.jpg",
    "images/20260628_155321.jpg",
    "images/20260628_150043.jpg",
    "images/20260621_203749.jpg",
    "images/20260607_195005.jpg",
    "images/photo_3_2026-12-15_11-55-23.jpg",
    "images/photo_12_2026-12-15_11-55-23.jpg",
    "images/photo_13_2026-12-15_11-55-23.jpg",
    "images/photo_2_2026-12-15_11-55-23.jpg",
    "images/photo_5_2026-12-15_11-55-23.jpg",
    "images/photo_9_2026-12-15_11-55-23.jpg",
    "images/photo_10_2026-12-15_11-55-23.jpg",
    "images/photo_11_2026-12-15_11-55-23.jpg",
    "images/photo_14_2026-12-15_11-55-23.jpg",
    "images/photo_15_2026-12-15_11-55-23.jpg",
    "images/photo_16_2026-12-15_11-55-23.jpg",
    "images/photo_4_2026-12-15_11-55-23.jpg",
    "images/photo_6_2026-12-15_11-55-23.jpg",
    "images/photo_7_2026-12-15_11-55-23.jpg",
    "images/photo_8_2026-12-15_11-55-23.jpg",
    "images/photo_1_2026-12-15_11-55-23.jpg",
];

const imageIndex = dayNumber % imageSources.length;
const image = imageSources[imageIndex];

imageEl.innerHTML = `
    <img src="./${image}" alt="pic-of-us" height="auto" width="100%" loading="lazy">
`;

// ------------------------------------------------------------------------------------

const weatherCode = [
    {
        0: "and clear",
        1: "and mostly clear",
        2: "and partly cloudy",
        3: "and cloudy",
        45: "with fog",
        48: "with freezing fog",
        51: "with a light drizzle",
        53: "and drizzling",
        55: "with a heavy drizzle",
        56: "with a light freezing drizzle",
        57: "with a freezing drizzle",
        61: "with a light rain",
        63: "with rain",
        65: "with heavy rain",
        66: "with light freezing rain",
        67: "with freezing rain",
        71: "with a light snow",
        73: "and snowing",
        75: "with heavy snow",
        77: "with snow grains",
        80: "with a light rain shower",
        81: "with a rain shower",
        82: "with a heavy rain shower",
        85: "with a snow shower",
        86: "with a heavy snow shower",
        95: "with a thunderstorm",
        96: "with a hailstorm",
        99: "with a heavy hailstorm",
    }
]

const body = document.body;

async function getWeather() {
    try {
        const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=31.769&longitude=35.2163&current=temperature_2m,is_day,weather_code&timezone=auto");

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);

        const currentTemp = Math.trunc(data.current.temperature_2m);
        const currentWeather = weatherCode[0][data.current.weather_code] ?? "Unknown conditions";
        weather.innerHTML = `
        <h3>The weather today is <br/> ${currentTemp} degrees celsius, ${currentWeather}.</h3>
    `;

        if (data.current.is_day === 1) {
            welcomeBanner.innerHTML = `
                 <h1>Good morning ${petname}!</h1>
             `;
            body.style.background = "linear-gradient(180deg,rgb(55, 155, 225) 0%,rgb(112, 190, 235) 28%,rgb(190, 213, 235) 48%,rgb(255, 190, 150) 72%,rgb(255, 220, 160) 100%)";
        } else {
            welcomeBanner.innerHTML = `
                 <h1>Good night ${petname}!</h1>
             `;
            body.style.background = "linear-gradient(180deg,rgb(72, 48, 112) 0%,rgb(155, 75, 126) 25%,rgb(231, 105, 111) 52%,rgb(255, 145, 91) 76%,rgb(255, 194, 120) 100%)";
        }


    } catch (error) {
        console.error('Fetch operation failed:', error);
        welcomeBanner.innerHTML = `
            <h1>Good day ${petname}!</h1>
        `;
        weather.innerHTML = `
            <h3>You're gonna have to estimate the weather based off of feel this time!</h3>
        `
        body.style.background = "linear-gradient(180deg,rgb(55, 155, 225) 0%,rgb(112, 190, 235) 28%,rgb(190, 213, 235) 48%,rgb(255, 190, 150) 72%,rgb(255, 220, 160) 100%)";
    }
};

getWeather();

// ------------------------------------------------------------
const jokeEl = document.getElementById('joke');

async function getJoke() {
    try {
        // const apiKey = 'l7m0vyJzQT5W6izPZNwwAvOucbmiq88UvX8wRBGB';
        // const response = await fetch("https://api.api-ninjas.com/v1/dadjokes", {
        //     headers: {
        //         'X-Api-Key': apiKey
        //     }
        // });
        // const joke = data[0].joke;
        const response = await fetch("https://v2.jokeapi.dev/joke/Any");

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data.setup, data.delivery);

        const setup = data.setup;
        const delivery = data.delivery;

        jokeEl.innerHTML = `
            <h3>${setup} ${delivery}</h3>
        `;
    } catch (error) {
        console.error('Fetch operation failed:', error);
        jokeEl.innerHTML = `
            <h3>You are not connected to the internet babe! The bottom two are hard coded in, that's why they work.</h3>
        `
    }
};

// getJoke();

// ------------------------------------------------------------

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js');
    });
}

const timeZone = document.getElementById('timezone');

const gibraltarTime = now.toLocaleTimeString("en-US", {
    timeZone: 'Europe/Gibraltar',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
});

const newYorkTime = now.toLocaleTimeString("en-US", {
    timeZone: 'America/New_York',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
});

const londonTime = now.toLocaleTimeString("en-US", {
    timeZone: 'Europe/London',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
});

timeZone.innerHTML = `
    <h3>
        GIB: ${gibraltarTime} <br/>
        NY: ${newYorkTime} <br/>
        UK: ${londonTime}
`;

// --------------------------------------------------------------

async function currency() {
    try {
        const [responseUSD, responseNIS] = await Promise.all([
            fetch("https://v6.exchangerate-api.com/v6/a0d39f42bddc5fb7ed933557/pair/GIP/USD"),
            fetch("https://v6.exchangerate-api.com/v6/a0d39f42bddc5fb7ed933557/pair/GIP/ILS")
        ]);

        if (!responseUSD.ok) {
            throw new Error(`USD HTTP error! Status: ${responseUSD.status}`);
        }

        if (!responseNIS.ok) {
            throw new Error(`NIS HTTP error! Status: ${responseNIS.status}`);
        }

        const dataUSD = await responseUSD.json();
        const dataNIS = await responseNIS.json();
        const usdCurrency = dataUSD.conversion_rate;
        const nisCurrency = dataNIS.conversion_rate;

        const GIP = "1.00";
        const USD = Number(String(usdCurrency).slice(0, -2));
        const NIS = Number(String(nisCurrency).slice(0, -2))

        currencyWidget.innerHTML = `
            <h3>
                GIP - ${GIP} <br>
                NIS - ${NIS} <br>
                USD - ${USD}
            </h3>
        `

    } catch (error) {
        console.error('Fetch operation failed:', error);
    }
}

currency();


// --------------------------------------------------------------

// async function getMeme() {
//     const response = await fetch("https://x.com/");

//         //     if (!response.ok) {
//         //     throw new Error(`HTTP error! Status: ${response.status}`);
//         // }

//         const data = await response;
//         console.log(data)
// };
// getMeme();