const fetchdata= async (file) => {
    let data = await fetch(file);
    let joueurs = await data.text();

    let joueurList = []
    joueurList.push(joueurs);

    //ajouter la liste des joueurs au localstorage a l'aide de setItem
    localStorage.setItem("joueurs",JSON.stringify(joueurList));
    
}
fetchdata("data.json").then(data => console.log(data));
// // Liste de tous les joueurs disponibles 
// let joueurs = JSON.parse(localStorage.getItem("joueurs")) || []; 
// // Composition actuelle de l’équipe 
// let composition = JSON.parse(localStorage.getItem("composition")) || 
// { 
// gardien: null, 
// defenseurs: [], 
// milieux: [], 
// attaquants: [], 
// };

const btn = document.querySelector('#button');

btn.addEventListener("click",function(){
    document.body.classList.remove("hidden")
    console.log('hassouni')
})
