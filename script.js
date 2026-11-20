const apiUrl = 'https://exercisedb.p.rapidapi.com/exercises/bodyPartList';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '7a408ee7ffmsh31eda5273052559p196c9bjsn06634daed89b',
		'x-rapidapi-host': 'exercisedb.p.rapidapi.com'
	}
};
async function dohvatiPodatke() {
    const response= await fetch(apiUrl, options);
    const data=await response.json();
    console.log(data);

	const prikaz = document.querySelector(".vjezba")
	data.forEach(podatak => {
		prikaz.innerHTML += podatak.name; 
	})
}
dohvatiPodatke();


