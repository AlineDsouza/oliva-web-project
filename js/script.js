// F3 - Validação do formulário de contato

const contactForm = document.getElementById("contactForm");

if (contactForm){

    const contactName = document.getElementById("contactName");
    const contactEmail = document.getElementById("contactEmail");
    const contactMessage = document.getElementById("contactMessage");
    const formFeedback = document.getElementById("formFeedback");

    //Função que muda o estado do campo
    function setFieldState(field, isValid){

        if(isValid){

        field.classList.add("is-valid");
        field.classList.remove("is-invalid")
    
        }else{

        field.classList.add("is-invalid");
        field.classList.remove("is-valid");

        }

    }

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        //Valida os campos obrigatórios
        const nameIsValid = contactName.value.trim() !== "";

        const emailIsValid = contactEmail.value.trim() !== "" && contactEmail.checkValidity();

        const messageIsValid = contactMessage.value.trim() !== "";

        //Atualiza o visual de cada campo
        setFieldState(contactName, nameIsValid);
        setFieldState(contactEmail, emailIsValid);
        setFieldState(contactMessage, messageIsValid);

        //Verifica se todos os campos são válidos
        const allFieldsValid = nameIsValid && emailIsValid && messageIsValid;

        //Mostra o resultado
        if(allFieldsValid){

            formFeedback.textContent = "Thank you! Your message has been received.";

            formFeedback.classList.remove("text-danger");
            formFeedback.classList.add("text-success");

            contactForm.reset();

            contactName.classList.remove("is-valid");
            contactEmail.classList.remove("is-valid");
            contactMessage.classList.remove("is-valid");

        }else{

            formFeedback.textContent= "Please check the highlighted fields and try again.";

            formFeedback.classList.remove("text-success");
            formFeedback.classList.add("text-danger");

        }
    
    });
}

// Simula uma reserva depois que o navegador valida os campos obrigatórios.
const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {
    reservationForm.addEventListener("submit", (event) => {
        event.preventDefault();
        document.getElementById("reservationFeedback").textContent =
            "Demo complete. No table has been booked.";
        reservationForm.reset();
    });
}