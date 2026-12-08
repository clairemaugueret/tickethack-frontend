//DATE DU JOUR PAR DEFAUT DANS L'INPUT DATE
// Local date, not toISOString(): that one is UTC and gives yesterday after midnight
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
document.getElementById('date').value = today;
document.getElementById('date').min = today;

//RECHERCHE DES TRIPS - PAGE ACCUEIL
document.querySelector('#search').addEventListener('click',
    function () {
        document.querySelector('#home-search').style.display = "block";
        document.querySelector('#searched-results').style.display = "none";
        document.querySelector('#no-result').style.display = "none";
        document.querySelector('#searched-results').innerHTML = "";

        fetch('https://tickethack-backend-ebon.vercel.app/trips/search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify({
                departure: document.querySelector('#departure').value,
                arrival: document.querySelector('#arrival').value,
                date: document.querySelector('#date').value,
            })
        })
        .then(reponse => reponse.json())
        .then(data => {
            if (data.result) {
                document.querySelector('#home-search').style.display = "none";
                document.querySelector('#searched-results').style.display = "block";

                for (let i = 0; i < data.trips.length; i++) {
                    document.querySelector('#searched-results').innerHTML += `
                        <div class="found-result">
                        <p>${data.trips[i].departure} > ${data.trips[i].arrival}</p>
                        <p>${data.hours[i]}</p>
                        <p>${data.trips[i].price}€</p>
                        <button class="book" type="button" data-schedule-id="${data.trips[i].scheduleId}">Book</button>
                        </div>`
                }
            
            bookTrip(document.querySelector('#date').value);

            } else {
                document.querySelector('#home-search').style.display = "none";
                document.querySelector('#no-result').style.display = "block";
            }
        })
        .catch(error => {
            console.error('Erreur:', error);
            document.querySelector('#home-search').style.display = "none";
            document.querySelector('#no-result').style.display = "block";
            document.querySelector('#no-result > p').innerHTML = "An error occurred while searching."
        })
    }
)


//BOOK DES TRIPS POUR AJOUT DANS CART
function bookTrip (date) {
    const bookBtns = document.querySelectorAll('.book')

    for (let i = 0; i < bookBtns.length; i++) {
            bookBtns[i].addEventListener('click', function () {
            fetch('https://tickethack-backend-ebon.vercel.app/cart', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},
                body: JSON.stringify({ scheduleId: this.dataset.scheduleId, date }),
            })
            .then(reponse => reponse.json())
            .then(data => {
                if (data.result) {
                    window.open('./cart.html','_self')
                } else {
                    alert(data.error)
                }
            })
        })
    }
}