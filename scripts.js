const convertButton = document.querySelector(".convert-button");
const inputCurrencyValue = document.getElementById("input-currency");
const valueToConvertElement = document.getElementById("value-to-convert");
const convertedValueElement = document.getElementById("converted-value");
const currencySelectFrom = document.getElementById("currency-select-from");
const currencySelectTo = document.getElementById("currency-select-to");
const currencyNameFrom = document.getElementById("currency-name-from");
const currencyNameTo = document.getElementById("currency-name-to");
const currencyImgFrom = document.getElementById("currency-img-from");
const currencyImgTo = document.getElementById("currency-img-to");

const currencyImages = {
    "US$ Dólar Americano": "./assets/Dolar.png",
    "R$ Real Brasileiro": "./assets/Real.png",
    "€ Euro": "./assets/Euro.png",
    "₿ Bitcoin": "./assets/Bitcoin.png",
    "£ Libra Esterlina": "./assets/libra 1.png"
};

// Atualiza nome das moedas ao selecionar
function updateCurrencyNames() {
    currencyNameFrom.textContent = currencySelectFrom.value.replace("US$ ", "").replace("R$ ", "").replace("€ ", "").replace("₿ ", "").replace("£ ", "");
    currencyNameTo.textContent = currencySelectTo.value.replace("US$ ", "").replace("R$ ", "").replace("€ ", "").replace("₿ ", "").replace("£ ", "");
    currencyImgFrom.src = currencyImages[currencySelectFrom.value];
    currencyImgTo.src = currencyImages[currencySelectTo.value];
}


function updateAll() {
    updateCurrencyNames();
    convertValues();
}

let rates = {
    "US$ Dólar Americano": 5.25,
    "R$ Real Brasileiro": 1,
    "€ Euro": 5.75,
    "₿ Bitcoin": 150000,
    "£ Libra Esterlina": 6.50
};

async function atualizarCotacoes() {
    try {
        const response = await fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL,BTC-BRL');
        const data = await response.json();
        rates["US$ Dólar Americano"] = parseFloat(data.USDBRL.bid);
        rates["€ Euro"] = parseFloat(data.EURBRL.bid);
        rates["£ Libra Esterlina"] = parseFloat(data.GBPBRL.bid);
        rates["₿ Bitcoin"] = parseFloat(data.BTCBRL.bid);
        rates["R$ Real Brasileiro"] = 1;
        updateAll();
    } catch (error) {
        console.log('Erro ao atualizar cotações:', error);
    }
}

atualizarCotacoes();
setInterval(atualizarCotacoes, 300000);

currencySelectFrom.addEventListener('change', updateAll);
currencySelectTo.addEventListener('change', updateAll);
inputCurrencyValue.addEventListener('input', convertValues);

function convertValues() {
    const inputValue = parseFloat(inputCurrencyValue.value);

    let convertedValue = 0;

    // Atualiza nome e imagem da moeda de origem
    currencyNameFrom.textContent = currencySelectFrom.value.replace("US$ ", "").replace("R$ ", "").replace("€ ", "").replace("₿ ", "").replace("£ ", "");
    currencyImgFrom.src = currencyImages[currencySelectFrom.value];
    // Atualiza nome e imagem da moeda de destino
    currencyNameTo.textContent = currencySelectTo.value.replace("US$ ", "").replace("R$ ", "").replace("€ ", "").replace("₿ ", "").replace("£ ", "");
    currencyImgTo.src = currencyImages[currencySelectTo.value];

    // Converte o valor para real primeiro
    const valueInReal = inputValue * rates[currencySelectFrom.value];
    // Depois converte para a moeda de destino
    if (currencySelectTo.value == "US$ Dólar Americano") {
        convertedValue = valueInReal / rates["US$ Dólar Americano"];
        convertedValueElement.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(convertedValue);
    } else if (currencySelectTo.value == "€ Euro") {
        convertedValue = valueInReal / rates["€ Euro"];
        convertedValueElement.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(convertedValue);
    } else if (currencySelectTo.value == "R$ Real Brasileiro") {
        convertedValue = valueInReal;
        convertedValueElement.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(convertedValue);
    } else if (currencySelectTo.value == "₿ Bitcoin") {
        convertedValue = valueInReal / rates["₿ Bitcoin"];
        convertedValueElement.innerHTML = convertedValue.toFixed(8) + ' BTC';
    } else if (currencySelectTo.value == "£ Libra Esterlina") {
        convertedValue = valueInReal / rates["£ Libra Esterlina"];
        convertedValueElement.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(convertedValue);
    }

    // Exibe o valor de origem na moeda correta
    if (currencySelectFrom.value == "US$ Dólar Americano") {
        valueToConvertElement.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(inputValue);
    } else if (currencySelectFrom.value == "€ Euro") {
        valueToConvertElement.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(inputValue);
    } else if (currencySelectFrom.value == "R$ Real Brasileiro") {
        valueToConvertElement.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(inputValue);
    } else if (currencySelectFrom.value == "₿ Bitcoin") {
        valueToConvertElement.innerHTML = inputValue.toFixed(8) + ' BTC';
    } else if (currencySelectFrom.value == "£ Libra Esterlina") {
        valueToConvertElement.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(inputValue);
    }
}

convertButton.addEventListener("click", updateAll);