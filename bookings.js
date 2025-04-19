//COMMANDE FETCH PAGE BOOKING
window.addEventListener("load", function () {
    fetch('https://tickethack-backend-ebon.vercel.app/bookings')
        .then(reponse => reponse.json())      
        .then(data => {
            document.querySelector('#bookings-contenu').style.display = "flex";

            if (data.result) {
                document.querySelector('#no-bookings').style.display = "none";
                document.querySelector('#bookings-found').style.display = "block";

                data.myBooking.sort((a, b) => new Date(a.date) - new Date(b.date));
                
               for (let i = 0; i < data.myBooking.length; i++) {
                    const actualDate = new Date();
                    const hoursDifference = Math.floor((new Date(data.myBooking[i].date) - actualDate) / 36e5);
                    const dateFormatted = new Date(data.myBooking[i].date).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit'})

                    if (hoursDifference <= 0) {
                        document.querySelector('#trips-list').innerHTML += `
                        <div class="booked-trips">
                        <p id="cities">${data.myBooking[i].departure} > ${data.myBooking[i].arrival}</p>
                        <p id="time">${dateFormatted} – ${data.hours[i]}</p>
                        <p id="price">${data.myBooking[i].price}€</p>
                        <p id="departure">Previous travel</p> 
                        </div>`
                    } else {
                        document.querySelector('#trips-list').innerHTML += `
                        <div class="booked-trips">
                        <p id="cities">${data.myBooking[i].departure} > ${data.myBooking[i].arrival}</p>
                        <p>${dateFormatted} – ${data.hours[i]}</p>
                        <p>${data.myBooking[i].price}€</p>
                        <p id="departure">Departure in ${hoursDifference} hours</p> 
                        </div>`
                    }
                }
            } else {
                document.querySelector('#bookings-found').style.display = "none";
                document.querySelector('#no-bookings').style.display = "block";
            }
        })
        .catch(error => {
            console.error('Erreur:', error);
            document.querySelector('#bookings-contenu').style.display = "flex";
            document.querySelector('#bookings-found').style.display = "none";
            document.querySelector('#no-bookings').style.display = "block";            
            document.querySelector('#no-result > p').innerHTML = "An error occurred."
        })
})