const setup= document.getElementById("setup")
const punchline= document.getElementById("punchline")
const button= document.getElementById("btn")

async function getjokes() {
 
    try{
        const response= await fetch("https://official-joke-api.appspot.com/jokes/random/25")
        
        const data= await response.json();
        console.log(data);
        
        setup.textContent= `${data[0].setup}`;
        punchline.textContent= `${data[1].punchline}`;
        
    
        
    } catch(error){
        punchline.textContent= "i can never give up";
       }

}
getjokes();

button.addEventListener("click", getjokes);
git a