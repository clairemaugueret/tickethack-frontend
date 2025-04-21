//DATE DU JOUR PAR DEFAUT DANS L'INPUT DATE
document.getElementById('date').value = new Date().toISOString().slice(0, 10);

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
                actualDate: new Date(),            
            })
        })
        .then(reponse => reponse.json())
        .then(data => {
            if (data.result) {
                document.querySelector('#home-search').style.display = "none";
                document.querySelector('#searched-results').style.display = "block";
                console.log(data.trips)
                console.log(data.hours)

                for (let i = 0; i < data.trips.length; i++) {
                    document.querySelector('#searched-results').innerHTML += `
                        <div class="found-result">
                        <p>${data.trips[i].departure} > ${data.trips[i].arrival}</p>
                        <p>${data.hours[i]}</p>
                        <p>${data.trips[i].price}€</p>
                        <button class="book" type="button" id="${data.trips[i]._id}">Book</button>
                        </div>`
                }
            
            bookTrip();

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
function bookTrip () {
    const bookBtns = document.querySelectorAll('.book')

    for (let i = 0; i < bookBtns.length; i++) {
            bookBtns[i].addEventListener('click', function () {
            const btnId = this.id;

            fetch(`https://tickethack-backend-ebon.vercel.app/cart/${btnId}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},
            })
            .then(reponse => reponse.json())
            .then(data => {
                if (data) {
                    window.open('./cart.html','_self')
                }
            })
        })
    }
}