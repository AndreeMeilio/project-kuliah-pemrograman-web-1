document.getElementById("btn_submit_form").addEventListener("click", function(){
    let fullnameDoc = document.getElementById("full_name");
    let emailDoc = document.getElementById("email");
    let nimDoc = document.getElementById("andreemeiliocaniago-23552011016");
    let nomorPhoneWhatsappDoc = document.getElementById("phone_number");
    let universitasDoc = document.getElementById("universitas");
    let programStudiDoc = document.getElementById("program_studi");
    let termAndServiceDoc = document.getElementById("term_and_service");

    
    let fullname = fullnameDoc.value;
    let email = emailDoc.value;
    let nim = nimDoc.value;
    let nomorPhoneWhatsapp = nomorPhoneWhatsappDoc.value;
    let universitas = universitasDoc.value;
    let programStudi = programStudiDoc.value;
    let termAndService = termAndServiceDoc.checked;

    let isError = false;

    // Pengecekan Fullname
    if (fullname == ""){
        fullnameDoc.classList.add("error");
        document.getElementById("error-nama-lengkap").removeAttribute("hidden");

        isError = true;

    } else {
        fullnameDoc.classList.remove("error");
        document.getElementById("error-nama-lengkap").setAttribute("hidden", true);
    }

    // Pengecekan Format Email
    let emailChecked = String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );

    if (email == ""){
        emailDoc.classList.add("error");
        document.getElementById("error-email").removeAttribute("hidden");

        isError = true;

    } else {
        if (!emailChecked){
            emailDoc.classList.add("error");
            document.getElementById("error-email").innerHTML = "Format email harus sesuai";
            document.getElementById("error-email").removeAttribute("hidden");

            isError = true;

        } else {
            emailDoc.classList.remove("error");
            document.getElementById("error-email").setAttribute("hidden", true);   
        }
    }

    // Pengecekan NIM
    if (nim == ""){
        nimDoc.classList.add("error");
        document.getElementById("error-nim").removeAttribute("hidden");
        isError = true;

    } else {
        if (isNaN(nim)){
            nimDoc.classList.add("error");
            document.getElementById("error-nim").innerHTML = "Input harus berupa angka, bukan huruf atau simbol";
            document.getElementById("error-nim").removeAttribute("hidden");

            isError = true;

        } else {
            nimDoc.classList.remove("error");
            document.getElementById("error-nim").setAttribute("hidden", true); 
        }
    }

    // Pengecekan Phone Number
    if (nomorPhoneWhatsapp == ""){
        nomorPhoneWhatsappDoc.classList.add("error");
        document.getElementById("error-phone-wa").removeAttribute("hidden");
        isError = true;

    } else {
        if (isNaN(nomorPhoneWhatsapp)){
            nomorPhoneWhatsappDoc.classList.add("error");
            document.getElementById("error-phone-wa").
            removeAttribute("hidden");
            document.getElementById("error-phone-wa").innerHTML = "Input harus berupa angka, bukan huruf atau simbol";

            isError = true;

        } else {
            nomorPhoneWhatsappDoc.classList.remove("error");
            document.getElementById("error-phone-wa").setAttribute("hidden", true); 
        }
    }

    // Pengecekan Universitas
    if (universitas == "none"){
        universitasDoc.classList.add("error");
        document.getElementById("error-universitas").removeAttribute("hidden");
        
        isError = true;

    } else {
        universitasDoc.classList.remove("error");
        document.getElementById("error-universitas").setAttribute("hidden", true);
    }

    // Pengecekan Program Studi
    if (programStudi == "none"){
        programStudiDoc.classList.add("error");
        document.getElementById("error-program-studi").removeAttribute("hidden");

        isError = true;

    } else {
        programStudiDoc.classList.remove("error");
        document.getElementById("error-program-studi").setAttribute("hidden", true); 
    }

    // Pengecekan Program Studi
    if (!termAndService){
        termAndServiceDoc.classList.add("error");
        document.getElementById("error-term-and-service").removeAttribute("hidden");

        isError = true;

    } else {
        termAndServiceDoc.classList.remove("error");
        document.getElementById("error-term-and-service").setAttribute("hidden", true); 
    }


    if (!isError){
        alert("Pendaftaran berhasil!");

        fullnameDoc.value = "";
        emailDoc.value = "";
        nimDoc.value = "";
        nomorPhoneWhatsappDoc.value = "";
        universitasDoc.value = "none";
        programStudiDoc.value = "none";
        termAndServiceDoc.checked = false;
    }
});