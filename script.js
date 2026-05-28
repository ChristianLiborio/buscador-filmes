let textoEntrada = document.getElementById("nomeFilme");
let botao = document.getElementById("pesquisa");
let resultado = document.getElementById("resultado");

botao.addEventListener("click", buscaFilme);

async function buscaFilme() {     
    try {
        let filme = textoEntrada.value;
        let resposta = await fetch(`https://www.omdbapi.com/?t=${filme}&apikey=b8cc19a5`);
        let dados = await resposta.json();
        let poster;
        if(dados.Response === "False") {
        resultado.innerHTML = `<p>Filme não encontrado.</p>`;
        return;
        } else if(dados.Poster !== "N/A"){
            poster = `<img src="${dados.Poster}" alt="${dados.Title}">`;
        } else {
            poster = `<p>Poster Indisponivel no momemto</p>`;
        }
            resultado.innerHTML = `
            <h2>${dados.Title}</h2>
            <p>Diretor: ${dados.Director}</p>
            <p>Ano: ${dados.Year}</p>
            <p>Avaliação: ${dados.imdbRating}</p>
            <p>Premiações: ${dados.Awards}</p>
            <p>Escritor: ${dados.Writer}</p>
            ${poster}  `
        } catch(erro) {
        resultado.innerHTML = `<p>Erro ao buscar. Verifique sua conexão.</p>`;
    }
}





