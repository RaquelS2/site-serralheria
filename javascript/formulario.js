document.getElementById("whatsappForm").addEventListener("submit", function(e) {
e.preventDefault();

const nome = document.getElementById("nome").value;
const telefone = document.getElementById("telefone").value;
const mensagem = document.getElementById("mensagem").value;

const texto = `Olá, meu nome é ${nome}.
Telefone: ${telefone}
Mensagem: ${mensagem}`;

const numero = "5561981382805";

const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

window.open(url, "_blank");

});