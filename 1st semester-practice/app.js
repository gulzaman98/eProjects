async function getData(){
    let response = await fetch("./cards.json")
    let result = await response.json();
    console.log(result);

    let cardContainer = document.getElementById("cardsContainer")
    cardContainer.innerHTML = "";

    result.forEach(item =>{
        cardContainer.innerHTML += `
        <div class="card-wrapper">
        <div class="card">
        <img src="${item.images}" alt="${item.title}">
        </div>
        <h3 class="card-title">${item.title}</h3>

        </div>

        `;
    })
}

getData();