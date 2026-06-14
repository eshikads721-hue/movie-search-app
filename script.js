async function searchMovie() {
    alert("Search button clicked!");

    let movieName = document.getElementById("movieInput").value;
    let apiKey = "447229f1";

    let url = `https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`;

    let response = await fetch(url);
    let data = await response.json();

    let result = document.getElementById("movieResult");

    if (data.Response === "True") {
        result.innerHTML = `
            <div class="movie-card">
                <h2>${data.Title}</h2>
                <img src="${data.Poster}">
                <p><b>Year:</b> ${data.Year}</p>
                <p><b>IMDb Rating:</b> ⭐ ${data.imdbRating}</p>
                <p><b>Genre:</b> ${data.Genre}</p>
                <p><b>Plot:</b> ${data.Plot}</p>
            </div>
        `;
    } else {
        result.innerHTML = "<h2>Movie not found!</h2>";
    }
}