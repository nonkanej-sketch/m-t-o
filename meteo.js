const contenaire = document.querySelector('.contenaire')
const zone1 = document.querySelector('.zone1')
const zone2 = document.querySelector('.zone2')
const zone3 = document.querySelector('.zone3')
const zone4 = document.querySelector('.zone4')
const recherche = document.getElementById('recherche')
const soumettre = document.getElementById('soumettre')
const ville = document.getElementById('ville')
const date = document.getElementById('date')
const temperature = document.getElementById('temperature')
const humidité = document.getElementById('humidité')
const vent = document.getElementById('vent')
const image = document.getElementById('icone')
const description = document.getElementById('description')
const cle = 'b69dc63b41991f19dc84c3f9d239a1b7'

let nom_ville = ''

const maintenant = new Date()

let jour = maintenant.getDate()
let mois = maintenant.getMonth() + 1
let annee = maintenant.getFullYear()
let traduction = {
    "clear sky": "ciel dégagé",
    "few clouds": "quelques nuages",
    "scattered clouds": "nuages épars",
    "broken clouds": "ciel couvert",
    "shower rain": "averse",
    "rain": "pluie",
    "thunderstorm": "orage",
    "snow": "neige",
    "mist": "brouillard"
}


async function meteo() {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${nom_ville}&appid=${cle}&units=metric`
    const r =  await fetch (url)
    if(r.ok === true){
        const data = await r.json()
        const explain = `${data.weather[0].description}`
        const expainfr = traduction[explain]
        let icone = data.weather[0].icon
        console.log(data.weather)
        ville.innerHTML = `ville:   ${data.name}`
        date.innerHTML = `Date:     ${jour} ${mois} ${annee}`
        image.src = `https://openweathermap.org/img/wn/${icone}@2x.png`
        temperature.innerHTML = `temperature:   ${data.main.temp}°C `
        description.innerHTML = ` ${expainfr}`
        humidité.innerHTML = ` humidité:    ${data.main.humidity}%`
        vent.innerHTML = `vitesse du vent:  ${data.wind.speed} m/s`
        return
    }
    throw new Error ('impossible de contacter le serveur ')

}

recherche.addEventListener('input',()=>{
    nom_ville = recherche.value
})

recherche.addEventListener('keydown',(e)=>{
    if(e.key === 'Enter'){
        meteo()
    }
})

soumettre.onclick = meteo
