function sumar(num1,num2) {
    return (num1 + num2);
}
function restar(num1,num2) {
    return (num1 - num2);
}
function multiplicar(num1,num2) {
    return (num1 * num2);
}
function dividir(num1,num2) {
    return (num1 / num2);
}
function iniciarCalculadora(){
let operacion = prompt("¿Qué operación deseas realizar? (+, -, *, /)");
let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let resultado;

if(operacion === "+"){
    resultado = sumar(num1,num2);
    alert("El resultado es:" + resultado); 
}else if (operacion === "-"){
    resultado = restar(num1,num2)
    alert("El resultado es:" + resultado);
}else if (operacion === "*"){
    resultado = multiplicar(num1,num2)
    alert("El resultado es:" + resultado);
}else if (operacion === "/"){
    resultado = dividir(num1,num2)
    alert("El resultado es:" + resultado);
}else {
    alert("Opción no válida. Por favor elige +, -, * o /");

}
}
iniciarCalculadora();
