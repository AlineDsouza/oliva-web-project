// F3 - Validação do formulário de contato

const contactForm = document.getElementById("contacForm");

if (contactForm){

    const contactName = document.getElementById("contactName");
    const contactEmail = document.getElementById("contactEmail");
    const contactMessage = document.getElementById("contactMessage");
    const contactFeedback = document.getElementById("formFeedback");

    if(isValid){

        field.classList.add("is-valid");
        field.classList.remove("is-invalid")
    
    }else{

        field.classList.add("is-invalid");
        field.classList.remove("is-invalid");
        
    }
}