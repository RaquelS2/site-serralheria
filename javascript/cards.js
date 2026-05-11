// Array com suas avaliações favorita
console.log('JS do carrossel carregou');


const avaliacoes = [
  {
    author_name: "Marcio Santos",
    rating: 5,
    text: "Trabalha muito bem, detalhista no que faz, organizado, cumpre com o combinado, gostei muito! ficou do jeito que eu queria. Exemplo a ser seguido!"
  },
  {
    author_name: "Gabriel Magalhães",
    rating: 5,
    text: "Trabalho profissional, limpo e organizado! Transparência desde o planejamento até a execução. Recomendo muito!"
  },
  {
    author_name: "Altieles Alves",
    rating: 5,
    text: "Profissionais capacitados, atendimento de primeira, super recomendo..."
  },
  {
    author_name: "Leandro Mello",
    rating: 5,
    text: "Recomendo muito! Serviço de primeira, honestidade, respeito e profissionalismo acima de tudo. Parabéns para cada um dos profissionais. SEIS ESTRELAS!"
  },
  {
    author_name: "Helanio Goncalves",
    rating: 5,
    text: "Excelente profissional! Para quem quer um serviço de qualidade e justo, pode fechar sem medo."
  },
  {
    author_name: "Klairson Ribeiro de sousa",
    rating: 5,
    text: "Profissionalismo total , trabalha bem , preço justo , honesto...Super indico !!!"
  }
];

// Seleciona o container onde os cards serão inseridos
const container = document.querySelector(".avaliacoes-cards");

// Limpa o container (caso haja algo)
if (container) {
  avaliacoes.innerHTML = "";
}

// Cria os cards dinamicamente
avaliacoes.forEach(av => {
  const card = document.createElement("div");
  card.classList.add("avaliacao-card");
  card.innerHTML = `
    <p class="texto-avaliacao">"${av.text}"</p>
    <p class="nome-cliente">- ${av.author_name}</p>
    <p class="estrelas">${"★".repeat(av.rating)}${"☆".repeat(5 - av.rating)}</p>
  `;
  container.appendChild(card);
});

