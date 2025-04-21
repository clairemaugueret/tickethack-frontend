//COMMANDE FETCH PAGE CART
window.addEventListener("load", function () {
  document.querySelector("#total").textContent = "";

  fetch("https://tickethack-backend-ebon.vercel.app/cart")
    .then((response) => response.json())
    .then((data) => {
      document.querySelector('#cart-contenu').style.display = "flex";

      if (data.result) {
        document.querySelector("#no-cart").style.display = "none";
        document.querySelector("#cart-found").style.display = "block";
        document.querySelector("#totalPurchase").style.display = "flex";


         let total = 0;
        for (let i = 0; i < data.myCart.length; i++) {
          const dateFormatted = new Date(data.myCart[i].date).toLocaleDateString('en-GB', {
            year: 'numeric',
            month: 'short',
            day: '2-digit'})
            
          document.querySelector("#trips-list").innerHTML += `
            <div class="booked-trips">
                <p id="cities">${data.myCart[i].departure} > ${data.myCart[i].arrival}</p>
                <p id="time">${dateFormatted} – ${data.hours[i]}</p>
                <p id="price">${data.myCart[i].price}€</p>
                <button class="delete" type="button" id="${data.myCart[i]._id}"><span>✖</span></button>
            </div>`;
          total += data.myCart[i].price;
        }
        document.querySelector("#total").textContent = total + "€";
        deleteTrip();
      } else {
        document.querySelector("#totalPurchase").style.display = "none";
        document.querySelector("#cart-found").style.display = "none";
        document.querySelector("#no-cart").style.display = "block";
      }
    })
    .catch((error) => {
      console.error("Erreur:", error);
      document.querySelector('#cart-contenu').style.display = "flex";
      document.querySelector("#totalPurchase").style.display = "none";
      document.querySelector("#cart-found").style.display = "none";
      document.querySelector("#no-cart").style.display = "block";
      document.querySelector("#no-result > p").innerHTML = "An error occurred.";
    });
});

//DELETE DES TRIPS POUR RETIRER DU CART
function deleteTrip() {

  for (let i = 0; i < document.querySelectorAll(".delete").length; i++) {
    document.querySelectorAll(".delete")[i].addEventListener("click", function () {
        const boutonId = this.id;

        fetch(`https://tickethack-backend-ebon.vercel.app/cart/${boutonId}`, { method: "DELETE" })
          .then((response) => response.json())
          .then((data) => {
            if (data.result) {

              this.parentNode.remove();
              let total = 0;
              data.myCart.forEach(trip => total += trip.price)
              document.querySelector("#total").textContent = total + "€";
              
              if (total === 0) {
                document.querySelector("#totalPurchase").style.display = "none";
                document.querySelector("#cart-found").style.display = "none";
                document.querySelector("#no-cart").style.display = "block";
              }
            }      
          });
      });
  }
}


//CLICK BOUTON PURCHASE
document.querySelector("#purchaseButton").addEventListener("click", function () {
  const deleteBtns = document.querySelectorAll(".delete");

  for (let i = 0; i < deleteBtns.length; i++) {
    const boutonId = deleteBtns[i].id;

    fetch(`https://tickethack-backend-ebon.vercel.app/bookings/${boutonId}`, { method: "POST" })
      .then((response) => response.json())
      .then((data) => {
        if (data.result) {
          document.querySelectorAll(".delete")[i].parentNode.remove();
        }
      });
  }

  window.open('./bookings.html', '_self');
});
