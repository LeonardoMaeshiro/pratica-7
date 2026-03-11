const cepInput = document.getElementById("cep");

cepInput.addEventListener("blur", () => {

    const cep = cepInput.value.replace(/\D/g, "");

        if (cep.length !== 8) {
        console.log("CEP inválido");
        return;
    }

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(dados => {    

            if (dados.erro) {
                alert("CEP não encontrado");
                return;
                }
            localStorage.setItem("dadosCEP", JSON.stringify(dados));

            document.getElementById("logradouro").value = dados.logradouro;
            document.getElementById("bairro").value = dados.bairro;
            document.getElementById("cidade").value = dados.localidade;
            document.getElementById("estado").value = dados.uf;

        })
        .catch(error => {
            console.log("Erro ao buscar CEP", error);
        });
});
document.addEventListener("DOMContentLoaded", () => {

  const dadosSalvos = localStorage.getItem("dadosCEP");

  if (dadosSalvos) {

    const dados = JSON.parse(dadosSalvos);  

    document.getElementById("logradouro").value = dados.logradouro;
    document.getElementById("bairro").value = dados.bairro;
    document.getElementById("cidade").value = dados.localidade;
    document.getElementById("estado").value = dados.uf;
    document.getElementById("cep").value = dados.cep;

  }

});