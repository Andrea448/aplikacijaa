const apiUrl = 'https://exercisedb.p.rapidapi.com/exercises?sortMethod=id&offset=0&limit=10&sortOrder=ascending';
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
}
dohvatiPodatke();