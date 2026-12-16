const apiKey = "ff50c5c5da4b3152f89a4f0eafd6950f";
const apiPaisURL1 = "https://flagsapi.com/";
const apiPaisURL2 = "/flat/64.png";

const inputCidade = document.querySelector("#input-cidade");
const buscaBtn = document.querySelector("#search");

const infoContainer = document.querySelector("#informacao");

const cidElement = document.querySelector("#cidade");
const paisELement = document.querySelector("#pais");
const tempELement = document.querySelector("#temperatura span");
const condELement = document.querySelector("#condicao");
const iconTempELement = document.querySelector("#icon-tempo");
const umidELement = document.querySelector("#umidade span");
const ventELement = document.querySelector("#vento span");

// Funções
const obterDados = async(city) => {
    const apiClimaURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=pt_br`;

    const res = await fetch(apiClimaURL);
    const data = await res.json();

    return data;
}

const mostrarDados = async (city) => {
    const data = await obterDados(city);

    console.log(data);
}

mostrarDados('Adamantina');