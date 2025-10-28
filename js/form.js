//class contato

class contato {
    
}

function Post(form) {
  // prevent default form submission when called via onsubmit
  if(event && event.preventDefault) event.preventDefault();

  // simple gather
  const nome = form.elements.namedItem("nome").value;
  const sobrenome = form.elements.namedItem("sobrenome").value;
  const email = form.elements.namedItem("email").value;

  // Here you could send data via fetch to a server. For now just show success message.
  const msgEl = document.getElementById('formMessage');
  if(msgEl){
      msgEl.style.display = 'block';
      msgEl.textContent = `Obrigado ${nome} ${sobrenome}! Recebemos sua mensagem e entraremos em contato pelo email ${email}.`;
  } else {
      alert('Obrigado ' + nome + ' ' + sobrenome + '. Recebemos sua mensagem.');
  }

  // clear form
  form.reset();

  // hide message after 6 seconds
  if(msgEl){
      setTimeout(function(){
          msgEl.style.display = 'none';
      }, 6000);
  }

}

function Enviar() {

    var nome = document.getElementById("nomeid");

    if (nome.value != "") {
        alert('Obrigado sr(a) ' + nome.value + ' os seus dados foram encaminhados com sucesso');
    }

}