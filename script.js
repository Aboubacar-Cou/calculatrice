const inputs = document.querySelectorAll("input[type='button']");
const ecran = document.querySelector("input[type='text']");
console.log(inputs);

inputs.forEach(inp =>{
    inp.addEventListener('click',()=>{
        if(inp.value =="AC"){
            ecran.value = 0
        }
        else if(inp.value =="="){
            ecran.value = `${eval(ecran.value)}`;
        }
        else if(inp.value=="<-"){
            ecran.value = ecran.value.slice(0,-1);
        }
        else ecran.value += inp.value;
    })
})
