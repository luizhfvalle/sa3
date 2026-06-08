async function carregarPost() {
    const postDiv = document.getElementById("post");
    const spinner = document.getElementById("spinner");

    const idAleatorio = Math.floor(Math.random() * 100) + 1;

    try {
        spinner.style.display = "block";
        postDiv.innerHTML = "";

        const resposta = await fetch(
            `https://jsonplaceholder.typicode.com/posts/${idAleatorio}`
        );

        if (!resposta.ok) {
            throw new Error("Erro ao carregar o post");
        }

        const dados = await resposta.json();

        postDiv.innerHTML = `
            <h2>${dados.title}</h2>
            <p>${dados.body}</p>
        `;
    } catch (erro) {
        postDiv.innerHTML = `
            <p class="erro">
                Não foi possível carregar o post.
                Verifique sua conexão com a internet.
            </p>
        `;

        console.error(erro);
    } finally {
        spinner.style.display = "none";
    }
}