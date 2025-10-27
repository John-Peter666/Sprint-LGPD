
//class contato

class contato {
    constructor(nome, sobrenome, email, cpf, telefone, contato) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.email = email;
        this.cpf = cpf;
        this.telefone = telefone;
        this.contato = contato;
    }
}

function Post(form) {

  const termosOk = form.elements.namedItem("termos").checked;

  if (!termosOk) {
    alert("Você deve concordar com os termos antes de enviar o formulário.");
     

  let data = new contato(form.elements.namedItem("nome").value,
            form.elements.namedItem("sobrenome").value, 
            form.elements.namedItem("email").value, 
            form.elements.namedItem("cpf").value, 
            form.elements.namedItem("telefone").value, 
            form.elements.namedItem("contato").value);
  
console.log(data);
form.reset();
alert(`Obrigado sr(a) ${data.nome} os seus dados foram encaminhados com sucesso`);
return false;

}

// function Enviar() {

//     var nome = document.getElementById("nomeid");

//     if (nome.value != "") {
//         alert('Obrigado sr(a) ' + nome.value + ' os seus dados foram encaminhados com sucesso');
//     }

// }