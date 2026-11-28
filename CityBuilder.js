
//let cityList = "";
//TEMP: MOVED INITIALIZATION OF businessesFinal TO LINE 55
//let totalBusinessesNeeded = 0;

let cityType = "thorp";
let cityRoll = 0;
let cityMax = 0;
let cityExtra = 0;
let cityIndex = 0;

//initialization of storage for JSON data
let townSizes = {};
let DieRolls = [];
let Businesses = {};


//JSON data loading code
let globalData = {};

Promise.all([
	fetch('./CityData.json').then(r => r.json())
])
.then(([CityData]) => {
	globalData = CityData;
	console.log("All data loaded!", globalData);
	populateManualTables();
})
.catch(error => console.error(`error loading JSON: ${error}`));



//console.log("These are the available businesses", globalData{"Businesses"});


/*
function runPrints () {
	console.log("JSON Access Tests all data", globalData);
	
	console.log("JSON Access Tests array value", globalData["Businesses"]);
	console.log("JSON Access Tests dot access", globalData.Businesses.thorp);
	
	console.log("JSON Access Tests array value to thorp", globalData["Businesses"]["thorp"]);
	console.log("JSON Access Tests dot access to thorp", globalData.Businesses.thorp);
	
}*/



//select from the list of businesses
function selectBusinesses () {
	
	//test print statements
	console.log("City(2):", cityType);
	
	//variable and container initialization
	let randomBusinessIndex = 0;
	let finalOutput = "";
	let availableBusinesses = [];
	let businessesFinal = [];
	
	//used to clear the lists between list generations
	if (businessesFinal.length > 0) {
		businessesFinal = [];
	}
	
	if (availableBusinesses.length > 0) {
		availableBusinesses = [];
	}
	
	//call to get the full business list
	availableBusinesses = populateBusinessList();
	
	//run a loop a set number of times depending on the size of city we're working with
	for (let i = 0; i < (cityRoll + cityExtra); i++) {
		//random select an index value to pull from the full list
		randomBusinessIndex = Math.floor(Math.random() * cityMax);
		
		//fill out the final businesses list
		//NOTE: Can refactor here to just handle the new line code rather than duplicate an array
		businessesFinal.push(availableBusinesses[randomBusinessIndex]);
	}
	
	
	console.log("final list of businesses:", businessesFinal);
	
	//add in new lines and make a string output
	finalOutput = buildOutput(businessesFinal);
	
	//show the output on the page
	document.getElementById("businessOutput").textContent = finalOutput;
	
}


//builder function to add new lines for proper display
function buildOutput (businessArray) {
	
	let finalBusinessOutput = "";
	
	businessArray.forEach((businessName, index) => {
		finalBusinessOutput += businessName + "\n";
	});
	
	return finalBusinessOutput;
	
}



//populate the roll tables in the manual section of the page with data taken from the json directly
function populateManualTables () {
	
	//loop over all the business names
	for (const [key, value] of Object.entries(globalData.Businesses)) {
		
		//metropolis doesn't have a table so we can skip it
		if (key == "metropolis") {
			break;
		}
		
		//initialize values for some math
		let maxRolls = 0;
		let dieToRoll = 0;
		let additionalRolls = 0;
		
		//build the id needed for each table
		let tableID = key + "Table";
		
		//get a table and clear it's content to be safe
		const table = document.getElementById(tableID);
		table.innerHTML = "";
		
		//loop over the die roll data for the city we're looking for
		for (let l = 0; l < 8; l++) {
			
			if (globalData.DieRolls[l].city == key) {
				
				//grab our math values
				maxRolls = globalData.DieRolls[l].max;
				additionalRolls = globalData.DieRolls[l].additional;
				
				break;
			}
		}
		
		//calculate what die roll we need per table
		dieToRoll = maxRolls - (2 * additionalRolls);
		
		//build the header rows for each table and append
		const headerRow = document.createElement("tr");
		headerRow.innerHTML = `
			<th>d${dieToRoll}</th>
			<th>Businesses</th>
		`;
		
		table.appendChild(headerRow);
		
		//build the data rows for each table and append
		globalData.Businesses[key].forEach((business, index) => {
			const row = document.createElement("tr");
			row.innerHTML = `
				<td>${index + 1}</td>
				<td>${business}</td>
				`;
			table.appendChild(row);
		});
		
	}
	
}


//build the list of businesses needed for the size of city we're building
function populateBusinessList () {
	
	let businessList = [];
	let BusinessesObject = {...globalData.Businesses};
	
	
	console.log("businesses object from spread operator;", BusinessesObject);
	
	console.log("cityType 1:", cityType);
	console.log("global data businesses 1:", globalData.Businesses[cityType]);
	console.log("global data businesses 1.1:", globalData.Businesses["hamlet"]);
	
	console.log("business list 1:", businessList);
	
	if (businessList.length > 0) {
		console.log("clearing businessList:", businessList);
		businessList = [];
		console.log("cleared businessList:", businessList);
	}
	
	console.log("cityType 2:", cityType);
	console.log("global data businesses 2:", globalData.Businesses[cityType]);
	console.log("global data businesses 2.1:", globalData.Businesses["hamlet"]);
	
	console.log("business list 2:", businessList);
	//get the main business list
	//businessList = BusinessesObject[cityType];
	
	BusinessesObject[cityType].forEach((mainCityBusiness) => {
		businessList.push(mainCityBusiness);
	}); 
	
	
	//NOTE THIS IS WHERE THE DUPLICATION IS HAPPENING, SOMETHING ABOUT SETTING BUSINESS LIST ON THE LINE ABOVE IS AN ISSUE
	console.log("cityType 3:", cityType);
	console.log("global data businesses 3:", globalData.Businesses[cityType]);
	console.log("global data businesses 3.1:", globalData.Businesses["hamlet"]);
	
	console.log("business list 3:", businessList);
	
	//test print statements
	console.log("business list initial:", businessList);
	
	//get the index value of the city type we're working with
	let activeIndex = getCityIndex(cityType);
	
	//test print statements
	console.log("active index:", activeIndex);
	
	setNumberOfBusinesses(cityIndex);

	console.log("business list 4:", businessList);
	
	//loop over all the cities smaller than the one we're working with
	for (let k = 0; k < activeIndex; k++) {
		
		console.log(`business list 5 loop index ${k}:`, businessList);
		
		//store a city's name for an iteration
		tempCityValue = globalData.DieRolls[k].city;
		
		//test print statements
		console.log("temp city value:", tempCityValue);
		
		//loop over every business in the json data for the specific city size and add each one to the full business list
		BusinessesObject[tempCityValue].forEach((business) => {
			businessList.push(business);
		});
		
		console.log(`business list 6 loop index ${k}:`, businessList);
		
	}
	
	//test print statements
	console.log("business list 7:", businessList);
	
	return businessList;
	
}

//gets the array index of the city we're working with for use later
function getCityIndex (selectedCity) {
	
	//test print statements
	console.log("city index before:", cityIndex);
	console.log("selected city:", selectedCity);
	
	//loop over the list of possible city types to find the one we need
	for (let j = 0; j < 8; j++) {
		//if we're looking at a thorp, then the index should always be zero, no need to loop past that
		if (selectedCity === "thorp") {
			console.log("thorp break");
			break;
		//if we're not looking at a thorp, then we want one of the other seven types
		} else if (globalData.DieRolls[j].city === selectedCity) {			
			cityIndex = j;
			console.log("everything else break");
			
			break;
		}
	}
	
	//test print statements
	console.log("city index after:", cityIndex);
	
	return cityIndex
}

//sets the type of city that we're going to generate businesses for
function setCitySize (cityValue) {
	
	cityType = cityValue;
	console.log("City Size Value:", cityType);
	
}

//NOTE: POSSIBLE REFACTOR HERE TO MAKE THREE INDIVIDUAL METHODS FOR EACH VALUE RATHER THAN ONE LARGE ONE
//gathers info on the number of times to roll on a city
function setNumberOfBusinesses (cityIndex) {
	console.log("City(1):", cityIndex);
	console.log("City(1):", cityType);
	
	//get the amount of entries to randomly select
	cityRoll = globalData.DieRolls[cityIndex].amount;
	
	//get the max number of entries to return
	cityMax = globalData.DieRolls[cityIndex].max;
	
	//get the additional number of rolls to be accounted for
	cityExtra = globalData.DieRolls[cityIndex].additional;
	
}
