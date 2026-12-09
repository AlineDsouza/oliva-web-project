
// F3 - Validação do formulário de contacto

// Obtém o elemento HTML do formulário através do seu ID.
const contactForm = document.getElementById("contactForm");

// Verifica se o formulário existe na página.
// Evita erros de execução nas restantes páginas que utilizam
// o mesmo ficheiro JavaScript, mas não possuem este formulário.
if (contactForm){

    // Obtém os campos obrigatórios e o elemento de feedback.
    // Permite aceder aos valores e alterar os elementos através do DOM.
    const contactName = document.getElementById("contactName");
    const contactEmail = document.getElementById("contactEmail");
    const contactMessage = document.getElementById("contactMessage");
    const formFeedback = document.getElementById("formFeedback");

    // Função reutilizável que atualiza o estado visual de um campo.
    // isValid: booleano que contém o resultado da validação.
    // A função não valida o conteúdo do campo, apenas aplica
    // as classes do Bootstrap de acordo com o resultado recebido.
    function setFieldState(field, isValid){

        if(isValid){

        // Se o resultado for true, aplica a classe de sucesso
        // e remove uma eventual classe de erro anterior.
        field.classList.add("is-valid");
        field.classList.remove("is-invalid")
    
        }else{

        // Se o resultado for false, aplica a classe de erro
        // e remove uma eventual classe de sucesso anterior.
        // A remoção da classe oposta evita estados contraditórios.
        field.classList.add("is-invalid");
        field.classList.remove("is-valid");

        }

    }

    contactForm.addEventListener("submit", (event) => {

        // Impede o comportamento padrão de submissão do formulário,
        // independentemente de os campos serem válidos ou inválidos.
        // O atributo novalidate no HTML desativa a validação automática
        // do navegador, permitindo controlar a validação através do JS.
        event.preventDefault();

        // Validação dos campos obrigatórios.

        // Obtém o valor introduzido através de value.
        // Impede que um campo preenchido apenas com espaços seja válido.
        const nameIsValid = contactName.value.trim() !== "";

        // Verifica se o email não está vazio e se respeita
        // as regras de validação definidas no HTML.
        // checkValidity() verifica essas regras, incluindo
        // o formato definido pelo atributo type="email".
        const emailIsValid = contactEmail.value.trim() !== "" && contactEmail.checkValidity();

        const messageIsValid = contactMessage.value.trim() !== "";

        // Atualiza o estado visual dos campos através da função reutilizável.
        // O JavaScript valida os campos e o Bootstrap apresenta o resultado.
        setFieldState(contactName, nameIsValid);
        setFieldState(contactEmail, emailIsValid);
        setFieldState(contactMessage, messageIsValid);

        // Verifica se todos os campos obrigatórios são válidos.
        // Se pelo menos um for false, allFieldsValid será false.
        const allFieldsValid = nameIsValid && emailIsValid && messageIsValid;

        if(allFieldsValid){

            formFeedback.textContent = "Thank you! Your message has been received.";

            formFeedback.classList.remove("text-danger");
            formFeedback.classList.add("text-success");

            // Repõe os valores iniciais do formulário,
            // limpando os campos após uma validação bem-sucedida.
            contactForm.reset();

            // Remove as classes de sucesso dos campos.
            contactName.classList.remove("is-valid");
            contactEmail.classList.remove("is-valid");
            contactMessage.classList.remove("is-valid");

        }else{

            // Apresenta uma mensagem de erro quando pelo menos
            // um dos campos obrigatórios não é válido.
            formFeedback.textContent= "Please check the highlighted fields and try again.";

            // Remove uma eventual classe de sucesso anterior
            // e aplica a classe de erro do Bootstrap.
            formFeedback.classList.remove("text-success");
            formFeedback.classList.add("text-danger");

        }
    
    });
}


// Simulação do formulário de reservas - página Experience.

const reservationForm = document.getElementById("reservationForm");

// Verifica se o formulário existe na página,
// evitando erros nas restantes páginas do website.
if (reservationForm) {

    reservationForm.addEventListener("submit", (event) => {

        // Impede a submissão automática do formulário
        event.preventDefault();

        // Obtém o elemento de feedback e altera o seu conteúdo textual.
        // Informa o utilizador de que a simulação foi concluída,
        // esclarecendo que nenhuma mesa foi efetivamente reservada.
        document.getElementById("reservationFeedback").textContent =
            "Demo complete. No table has been booked.";

        // Repõe os valores iniciais do formulário de reservas.
        reservationForm.reset();
    });
}
