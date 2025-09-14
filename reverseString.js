    var s = "Hemanth"
    
    // function reverseWithoutBuiltin(a){
    //     let d = []
    //     const f = a.split('');
    //     let size = a.length;
    //     for(let i=0;i<=a.length-1;i++){
    //         d.push(a[size-1]);
    //         size--;
    //     }
    //     return d.join('')
    // }
    
    //  console.log(reverseWithoutBuiltin(s))
    
    function reverseString(a){
        let rev = ''
        for(let i=a.length-1;i>=0;i--){
            rev += a[i];
        }
        return rev;
    }
    
    console.log(reverseString(s))

    ////////////////////////////////////////////////////////////////////////////////////////////////////

        var s = "Hemanth"
    function reverseWithoutBuiltin(a){
        let rev = '';
        let size = a.length;
        for(let i=0;i<=a.length-1;i++){
            rev += a[size-1];
            size--;
        }
        return rev;
    }
     console.log(reverseWithoutBuiltin(s))
