function isPalindrome(num) {

    // Se guarda el número original para compararlo al final
    let original = num;

    // Variable donde se construirá el número invertido
    let reversed = 0;

    while (num > 0) {

        // Obtiene el último dígito del número
        let digit = num % 10;

        // Se construye el número invertido
        reversed = reversed * 10 + digit;

        // Se elimina el último dígito del número original
        num = Math.floor(num / 10);
    }

    // Compara el número original con el número invertido
    return original === reversed;
}
console.log(isPalindrome(123)); 
console.log(isPalindrome(121)); 
