const divCardss = document.querySelector('.cardss');
const btn = document.querySelector('#btn')

let pagina = 1

function carregarMais(){
    if(pagina >= 42) {
        alert("Não há mais personagens para carregar.")
        return
    }
    pagina++

    fetchPersonagens() 

}

btn.addEventListener("click", carregarMais)

async function fetchPersonagens() {
    const response = await fetch(`https://rickandmortyapi.com/api/character/?page=${pagina}`);
    const data = await response.json()

    maxPage = data.info.pages
    data.results.forEach((personagem) => {
        
        const divCard = document.createElement('div');
        divCard.classList.add("card");

        divCard.innerHTML = `
            <img src="${personagem.image}" alt="${personagem.name}">
            <p class="name">${personagem.name}</p>

            <ul class="info">
                <li>
                    <img src="./images/status.svg">
                    <span>${personagem.status}</span>
                </li>
                <li>
                    <img src="./images/status2.svg">
                    <span>${personagem.species}</span>
                </li>
                <li>
                    <img src="./images/status3.svg">
                    <span>${personagem.origin.name}</span>
                </li>
            </ul>
        `;

        divCardss.appendChild(divCard);
    });
}

fetchPersonagens();



