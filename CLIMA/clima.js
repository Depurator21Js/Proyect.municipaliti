window.addEventListener('load', ()=> {
    let lon
    let lat


    let temperaturaValor = document.getElementById('temperatura-valor')  
    let temperaturaDescripcion = document.getElementById('temperatura-descripcion')  
    
    let ubicacion = document.getElementById('ubicacion')  
    let iconoAnimado = document.getElementById('icono-animado') 

    let vientoVelocidad = document.getElementById('viento-velocidad') 


    if(navigator.geolocation){
       navigator.geolocation.getCurrentPosition( posicion => {

           lon = posicion.coords.longitude
           lat = posicion.coords.latitude


           //conseguir los datos de mi país
            const url = `https://api.openweathermap.org/data/2.5/weather?q=la serena&lang=es&units=metric&appid=3a7867a939bb1111a1ba4e9534af9689`

            //Mostrar Datos de la URL
           fetch(url)
            .then( response => { return response.json()})
            .then( data => {
                
                
                let temp = Math.round(data.main.temp)
                
                temperaturaValor.textContent = `${temp} ° C`

                let desc = data.weather[0].description
                temperaturaDescripcion.textContent = desc.toUpperCase()
                ubicacion.textContent = data.name
                
                vientoVelocidad.textContent = `${data.wind.speed} m/s`

                console.log(data.weather[0].main)
                switch (data.weather[0].main) {
                    case 'Thunderstorm':
                      iconoAnimado.src='CLIMA/animated/thunder.svg'
                      console.log('TORMENTA');
                      break;
                    case 'Drizzle':
                      iconoAnimado.src='CLIMA/animated/rainy-2.svg'
                      console.log('LLOVIZNA');
                      break;
                    case 'Rain':
                      iconoAnimado.src='CLIMA/animated/rainy-7.svg'
                      console.log('LLUVIA');
                      break;
                    case 'Snow':
                      iconoAnimado.src='CLIMA/animated/snowy-6.svg'
                        console.log('NIEVE');
                      break;                        
                    case 'Clear':
                        iconoAnimado.src='CLIMA/animated/day.svg'
                        console.log('DESPEJADO');
                      break;
                    case 'Atmosphere':
                      iconoAnimado.src='CLIMA/animated/weather.svg'
                        console.log('ATMOSFERA');
                        break;  
                    case 'Clouds':
                        iconoAnimado.src='CLIMA/animated/cloudy-day-1.svg'
                        console.log('NUBLADO');
                        break;  
                    default:
                      iconoAnimado.src='CLIMA/animated/cloudy-day-1.svg'
                      console.log('por defecto');
                  }

            })
            .catch( error => {
                console.log(error)
            })
       })
          
    }
})