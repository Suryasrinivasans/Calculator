/*document.querySelector(".one").addEventListener("click",function(){
    const one =document.querySelector(".one").innerHTML;
    document.querySelector("#input").value+=one;
    
})
document.querySelector(".two").addEventListener("click",function(){
    const two =document.querySelector(".two").innerHTML;
    document.querySelector("#input").value+=two;
})
document.querySelector(".three").addEventListener("click",function(){
    const three =document.querySelector(".three").innerHTML;
    document.querySelector("#input").value+=three;
})

document.querySelector(".ac").addEventListener("click",function(){
    document.querySelector("#input").value="";
})
document.querySelector(".four").addEventListener("click",function(){
    const four =document.querySelector(".four").innerHTML;
    document.querySelector("#input").value+=four;
})

document.querySelector(".five").addEventListener("click",function(){
    const five =document.querySelector(".five").innerHTML;
    document.querySelector("#input").value+=five;
})

document.querySelector(".six").addEventListener("click",function(){
    const six =document.querySelector(".six").innerHTML;
   document.querySelector("#input").value+=six;
})

document.querySelector(".add").addEventListener("click",function(){
    const add =document.querySelector(".add").innerHTML;
   document.querySelector("#input").value+=add;
})

document.querySelector(".seven").addEventListener("click",function(){
    const seven =document.querySelector(".seven").innerHTML;
    document.querySelector("#input").value+=seven;
})
document.querySelector(".eight").addEventListener("click",function(){
    const eight =document.querySelector(".eight").innerHTML;
    document.querySelector("#input").value+=eight;
})
document.querySelector(".nine").addEventListener("click",function(){
    const nine =document.querySelector(".nine").innerHTML;
    document.querySelector("#input").value+=nine;
})
document.querySelector(".sub").addEventListener("click",function(){
    const sub =document.querySelector(".sub").innerHTML;
    document.querySelector("#input").value+=sub;
})

document.querySelector(".modules").addEventListener("click",function(){
    const modules =document.querySelector(".modules").innerHTML;
 document.querySelector("#input").value+=modules;
})
document.querySelector(".divide").addEventListener("click",function(){
    const divide =document.querySelector(".divide").innerHTML;
    document.querySelector("#input").value+=divide;
})
document.querySelector(".multiply").addEventListener("click",function(){
    const multiply =document.querySelector(".multiply").innerHTML;
   document.querySelector("#input").value+=multiply;
})
document.querySelector(".equall").addEventListener("click",function(){
    const equall =document.querySelector(".equall").innerHTML;
    document.querySelector("#input").value+=equall;
})


    function calci(input1,input2,operator){
        return operator(input1,input2);
    }

    function add(input1,input2){
        return input1+input2;
    }
     function sub(input1,input2){
        return input1-input2;
    }
     function multiply(input1,input2){
        return input1*input2;
    }
     function division(input1,input2){
        return input1/input2;
    }
     function modules(input1,input2){
        return input1%input2;
    }
    console.log(calci(3,2,add));*/

   document.querySelectorAll('.item').forEach(item => {
    item.addEventListener("click",function(){
    const items = this.innerHTML;
    if (!this.classList.contains("ac") && !this.classList.contains("equall")) {
    document.querySelector("#input").value += items ;}
    });
    });
    document.querySelector(".ac").addEventListener("click",function(){
    document.querySelector("#input").value="";
});
/*document.querySelector(".add").addEventListener("click", function () {
    const index1=Number(document.querySelector("#input").value.split("+")[0]);
     const index2=Number(document.querySelector("#input").value.split("+")[1]);
     function add(input1,input2){
        return input1+input2;
     }
     if(!isNaN(index1)&&!isNaN(index2)){
     document.querySelector("#input").value=add(index1,index2);
     }

});*/
document.querySelector(".equall").addEventListener("click", function () {
  try {
    document.querySelector("#input").value = eval(document.querySelector("#input").value);
  } catch {
    document.querySelector("#input").value = "Error";
  }
});


    /*
    const three =document.querySelector(".three").innerHTML;
    document.querySelector("#input").value+=three;
    document.querySelector(".ac").addEventListener("click",function(){
    document.querySelector("#input").value="";
})
    const four =document.querySelector(".four").innerHTML;
    document.querySelector("#input").value+=four;
    const five =document.querySelector(".five").innerHTML;
    document.querySelector("#input").value+=five;
    const six =document.querySelector(".six").innerHTML;
   document.querySelector("#input").value+=six;
   const add =document.querySelector(".add").innerHTML;
   document.querySelector("#input").value+=add;
   const seven =document.querySelector(".seven").innerHTML;
    document.querySelector("#input").value+=seven;
    const eight =document.querySelector(".eight").innerHTML;
    document.querySelector("#input").value+=eight;
    const nine =document.querySelector(".nine").innerHTML;
    document.querySelector("#input").value+=nine;
    const sub =document.querySelector(".sub").innerHTML;
    document.querySelector("#input").value+=sub;
    const multiply =document.querySelector(".multiply").innerHTML;
   document.querySelector("#input").value+=multiply;
   const equall =document.querySelector(".equall").innerHTML;
    document.querySelector("#input").value+=equall;
    

    
    })});*/