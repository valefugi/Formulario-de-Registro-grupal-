document.addEventListener('DOMContentLoaded', ()=>{

            let boton = document.getElementById('regBtn');
let terminos = document.getElementById('terminos');

boton.addEventListener('click', ()=>{

        let nombre = document.getElementById('nombre').value;
let apellido = document.getElementById('apellido').value;
let email = document.getElementById('email').value;
let contraseña = document.getElementById('password1').value;
let contraseña2 = document.getElementById('password2').value;

if(nombre.length>0 && apellido.length>0 && email.length>0 && contraseña === contraseña2 && contraseña.length>=6 && contraseña2.length>=6 && terminos.checked){
    showAlertSuccess();
}else{
    showAlertError();
}
});
});


function showAlertSuccess() {
    document.getElementById("alert-success").classList.add("show");
}

function showAlertError() {
    document.getElementById("alert-danger").classList.add("show");
};
