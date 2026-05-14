'use strict'

const JSON_URL = './js/qwerty.json'
const catalog = document.getElementById('catalog')

fetch(JSON_URL).then(uploadData)

function uploadData(data) {
    data.json().then( setProducts )
}

function setProducts(products) {
    for(let key in products) addProduct(key, products[key])
}


function addProduct(name, data) {
    const prod = document.createElement('div')
    prod.className = 'prod'

    const h2 = document.createElement('h2')
    h2.innerText = name
    prod.append(h2)

    const img = new Image()
    img.src = data.image
    prod.append(img)

    const button = document.createElement('button')
    button.innerText = "купить!"
    prod.append(button)

    catalog.append(prod)
}