const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '7a408ee7ffmsh31eda5273052559p196c9bjsn06634daed89b',
		'x-rapidapi-host': 'exercisedb.p.rapidapi.com'
	}
};
async function dohvatiPodatke(pojam) {
	const apiUrl = `https://exercisedb.p.rapidapi.com/exercises/name/`+encodeURIComponent(pojam)+`?limit=10&sortOrder=ascending&sortMethod=id&offset=0`;
    const response= await fetch(apiUrl, options);
    const data=await response.json();
    console.log(data);
	const prikaz = document.querySelector(".vjezba2")
	prikaz.innerHTML = "";  //ovdje sam stavio da se innerHTML prazni prije nego što se dodaju nove kartice, kako bi se izbjeglo dupliciranje rezultata
	data.forEach(podatak => {
		prikaz.innerHTML += `<div class="kartica"><h3>${podatak.name}</h3>
		                    <p>${podatak.bodyPart}</p>
							<p class="detalji" data-id="${podatak.id}">Klikni za detaljnije</p>
							</div>`; 
	})
	const gumbi = document.querySelectorAll(".detalji");
		gumbi.forEach(gumb=> {
		gumb.addEventListener("click" , ()=> {
		const id = gumb.dataset.id;
	const odabrani = data.find(p=> p.id == id);
 		document.querySelector("#detalji").innerHTML= `<p>${odabrani.instructions}</p>`;
		});
	});

} 
document.querySelector("#trazi").addEventListener("click", () => {
	const pojam = document.querySelector("#pretraga").value.trim();
	if (pojam !== "") {
      dohvatiPodatke(encodeURIComponent(pojam));
	}
});
dohvatiPodatke();


