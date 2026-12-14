function isLucky(num) {
    console.log(+num);
    
    let a = +num[0] + +num[1] + +num[2];
    let b = +num[3] + +num[4] + +num[5];

    if(a == b){
        console.log("True");
    }else{
        console.log("False");
    }
}
isLucky("234801")