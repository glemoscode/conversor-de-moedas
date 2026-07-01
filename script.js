const convertButton = document.querySelector(".convert-button") // declaramos uma variável "convertButton" e buscamos a classe do botão
const currencySelect = document.querySelector(".currency-select") // declaramos uma variável "currencySelect" e buscamos a classe do segundo select
const currencySelectFrom = document.querySelector(".currency-select-from") // declaramos uma variável "currencySelect" e buscamos a classe do
//   primeiro select
// utilizamos a função  document.querySelector para selecionar os elementos conteudo do botão, e dos seletores das moedas.  


//aqui encontrei uma API gratis para converter as moedas em tempo real 
async function getCurrencies() {
    const response = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,BTC-BRL")
    const data = await response.json()

    //sendo assim tive que declarar as variaveis das moedas implantei com os valores da API 
    const dolarToday = Number(data.USDBRL.bid)
    const euroToday = Number(data.EURBRL.bid)
    const bitcoinToday = Number(data.BTCBRL.bid)

    convertValues(dolarToday, euroToday, bitcoinToday) // criei o convertValues e mostrei as variáveris para conversão 
}


function convertValues(dolarToday, euroToday, bitcoinToday) { //função valores das moedas 

    // utilizei o querySelector para buscar os valores digitados e os campos onde os valores convertidos serão exibidos
    const inputCurrencyValue = document.querySelector(".input-currency").value // aqui declaramos a variável "inputCurrencyValue" e buscamos o valor digitado no input, utilizando o .value para pegar o valor do input
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert") // aqui declaramos a variável "currencyValueToConvert" e buscamos a classe onde o valor digitado será exibido primeira caixa do html
    const currencyValueConverted = document.querySelector(".currency-value") // aqui declaramos a variável "currencyValueConverted" e buscamos a classe onde o valor convertido será exibido segunda caixa do html

    // 1️ Primeiro converte o valor digitado para BRL, independente da moeda selecionada no select da esquerda primeira caixa do html
    let valueInBRL = inputCurrencyValue


    // calculo valueInBRL = valor digitado vezes a cotação da moeda selecionada para converter para BRL, caso a moeda selecionada seja BRL, o valor em BRL é igual ao valor digitado, caso seja dolar, o valor em BRL é igual ao valor digitado vezes a cotação do dolar, e assim por diante para as outras moedas
    if (currencySelectFrom.value == "usd") valueInBRL = inputCurrencyValue * dolarToday // aqui declaramos a variável "valueInBRL" e multiplicamos o valor digitado pela cotação do dolar para converter para BRL
    if (currencySelectFrom.value == "eur") valueInBRL = inputCurrencyValue * euroToday
    if (currencySelectFrom.value == "btc") valueInBRL = inputCurrencyValue * bitcoinToday
// explicação: se o select da esquerda estiver selecionado o valor de dolar, o valor em BRL é igual ao valor digitado vezes a cotação do dolar,
//  se o select da esquerda estiver selecionado o valor de euro, o valor em BRL é igual ao valor digitado vezes a cotação do euro,
//  se o select da esquerda estiver selecionado o valor de bitcoin, o valor em BRL é igual ao valor digitado vezes a cotação do bitcoin,
//  se o select da esquerda estiver selecionado o valor de BRL, o valor em BRL é igual ao valor digitado vezes 1, ou seja, o valor em BRL é igual ao valor digitado.
    
    const resultado = (valueInBRL / bitcoinToday).toFixed(8) // aqui declaramos a variável "resultado" e dividimos o valor em BRL pela cotação do bitcoin 
    // para converter para bitcoin, e utilizamos o toFixed(8) para limitar o número de casas decimais a 8, pois o bitcoin é uma moeda muito volátil
    //  e pode ter muitas casas decimais


    // 2️ Depois converte o valor em BRL para a moeda selecionada no select da direita segunda caixa do html.
    if (currencySelect.value == "dolar") { //Se o select estiver selecionado o valor de dolar, entre aqui.
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", { // aqui utilizamos o Intl.NumberFormat para formatar o valor convertido 
        // para a moeda selecionada, e utilizamos o .format para formatar o valor convertido, e dividimos o valor em BRL pela cotação do dolar para converter para dolar
            style: "currency",
            currency: "USD" //isso tem que ser pesquisado na documentação do Intl.NumberFormat para saber qual é o código da moeda, no caso do dolar é USD, do euro é EUR, do bitcoin é BTC e do real é BRL.

        }).format(valueInBRL / dolarToday) // aqui utilizamos o .format para formatar o valor convertido, e dividimos o valor em BRL pela cotação do dolar para converter para dolar.

    }

    if (currencySelect.value == "euro") {  //Se o select estiver selecionado o valor de euro, entre aqui
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"

        }).format(valueInBRL / euroToday)
    }

    if (currencySelect.value == "bitcoin") {
        currencyValueConverted.innerHTML = resultado + " BTC"


    }

    if (currencySelect.value == "brl") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(valueInBRL / 1)
    }


    // 3️ Exibe o valor em BRL no box da esquerda
    if (currencySelectFrom.value == "brl") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputCurrencyValue)
    }

    if (currencySelectFrom.value == "usd") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue)
    }

    if (currencySelectFrom.value == "eur") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue)
    }

    if (currencySelectFrom.value == "btc") {
        currencyValueToConvert.innerHTML = inputCurrencyValue + " BTC"
    }
}
// aqui declaramos a função "convertValues" e passamos as variáveis das moedas como parâmetros,
//  e dentro da função utilizamos o querySelector para buscar os valores digitados e os campos onde os valores convertidos serão exibidos,
//  e utilizamos o Intl.NumberFormat para formatar os valores convertidos para a moeda selecionada, 
// e utilizamos o .format para formatar os valores convertidos,
//  e dividimos o valor em BRL pela cotação da moeda selecionada para converter para a moeda selecionada,
//  e exibimos o valor convertido no campo onde o valor convertido será exibido,
//  e exibimos o valor digitado no campo onde o valor digitado será exibido.
function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".currency-img")
    const currencyNameFrom = document.getElementById("currency-name-from")
    const currencyImageFrom = document.getElementById("currency-img-from")

    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dólar americano"
        currencyImage.src = "./assets/dolar.png"
    }

    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/euro.png"
    }

    if (currencySelect.value == "bitcoin") {
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/btc.png"
    }

    if (currencySelect.value == "brl") {
        currencyName.innerHTML = "Real Brasileiro"
        currencyImage.src = "./assets/real.png"
    }


    //moeda origem (esquerda)

    if (currencySelectFrom.value == "brl") {
        currencyNameFrom.innerHTML = "Real Brasiliro"
        currencyImageFrom.src = "./assets/real.png"
    }

    if (currencySelectFrom.value == "usd") {
        currencyNameFrom.innerHTML = "Dólar americano"
        currencyImageFrom.src = "./assets/dolar.png"
    }

    if (currencySelectFrom.value == "eur") {
        currencyNameFrom.innerHTML = "Euro"
        currencyImageFrom.src = "./assets/euro.png"
    }

    if (currencySelectFrom.value == "btc") {
        currencyNameFrom.innerHTML = "Bitcoin"
        currencyImageFrom.src = "./assets/btc.png"
    }

    getCurrencies() //  Chama a função para atualizar os valores quando a moeda for trocada
}
currencySelectFrom.addEventListener("change", changeCurrency) 
currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", getCurrencies)