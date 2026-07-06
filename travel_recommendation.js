let travelData = {};

fetch("travel_recommendation_api.json")
  .then(response => response.json())
  .then(data => {
    travelData = data;
    console.log(travelData);
  })
  .catch(error => console.log(error));

function searchRecommendation() {

    const keyword = document.getElementById("searchInput").value.trim().toLowerCase();

    const resultDiv = document.getElementById("results");

    resultDiv.innerHTML = "";

    if (keyword === "") return;

    // Beaches
    if (keyword === "beach" || keyword === "beaches") {

        travelData.beaches.forEach(place => {

            resultDiv.innerHTML += `
                <div class="card">
                    <img src="${place.imageUrl}" alt="${place.name}">
                    <h3>${place.name}</h3>
                    <p>${place.description}</p>
                </div>
            `;

        });

        return;
    }

    // Temples
    if (keyword === "temple" || keyword === "temples") {

        travelData.temples.forEach(place => {

            resultDiv.innerHTML += `
                <div class="card">
                    <img src="${place.imageUrl}" alt="${place.name}">
                    <h3>${place.name}</h3>
                    <p>${place.description}</p>
                </div>
            `;

        });

        return;
    }

    // Country or Countries
    if (keyword === "country" || keyword === "countries") {

        travelData.countries.forEach(country => {

            country.cities.forEach(city => {

                resultDiv.innerHTML += `
                    <div class="card">
                        <img src="${city.imageUrl}" alt="${city.name}">
                        <h3>${city.name}</h3>
                        <p>${city.description}</p>
                    </div>
                `;

            });

        });

        return;
    }

    // Search by country name
    let found = false;

    travelData.countries.forEach(country => {

        if (country.name.toLowerCase() === keyword) {

            found = true;

            country.cities.forEach(city => {

                resultDiv.innerHTML += `
                    <div class="card">
                        <img src="${city.imageUrl}" alt="${city.name}">
                        <h3>${city.name}</h3>
                        <p>${city.description}</p>
                    </div>
                `;

            });

        }

    });

    if (!found) {

        resultDiv.innerHTML = `
            <h2 style="color:white;text-align:center;width:100%;">
                No recommendations found.
            </h2>
        `;

    }

}

function clearResults() {

    document.getElementById("searchInput").value = "";

    document.getElementById("results").innerHTML = "";

}