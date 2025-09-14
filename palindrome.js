   var s = "Madam"
    
    function palindrome(a){
         return a.toLowerCase() === a.toLowerCase().split('').reverse().join('');
    }
    
    console.log(palindrome(s))