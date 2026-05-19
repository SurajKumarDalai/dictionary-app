const input = document.querySelector("#input");
const btn = document.querySelector("#btn");
const word = document.querySelector("#word");
const meaninf= document.querySelector("#meaning");

btn.addEventListener("click",function(){

    const searchWord = input.value;

    fetch ("https://api.dictionaryapi.dev/api/v2/entries/en/" + searchWord)
    .then (function(response){
        return response.json();
    })
    .then(function(data){

        word.textContent = data[0].word;

            meaning.textContent =
            data[0].meanings[0].definitions[0].definition;

    })
    .catch(function(error){
        console.log(error);
    });

});