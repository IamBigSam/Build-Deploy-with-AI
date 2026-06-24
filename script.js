const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const movieGrid = document.getElementById('movieGrid');

const API_KEY = '667b6f66'; 

async function getMovies(title) {
    const response = await fetch(`https://www.omdbapi.com/?s=${title}&apikey=${API_KEY}`);
    const data = await response.json();

    if (data.Response === "True") {
        displayMovies(data.Search);
    } else {
        movieGrid.innerHTML = `<div class="message">No movies found. Try another search.</div>`;
    }
}

function displayMovies(movies) {
    movieGrid.innerHTML = ""; // Clear current results

    movies.forEach(movie => {
        const movieCard = `
            <div class="movie-card">
                <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}" alt="${movie.Title}">
                <div class="movie-info">
                    <h3>${movie.Title}</h3>
                    <p>Year: ${movie.Year}</p>
                </div>
            </div>
        `;
        movieGrid.innerHTML += movieCard;
    });
}

searchBtn.addEventListener('click', () => {
    const query = searchInput.value;
    if (query) {
        getMovies(query);
    }
});

// Allow pressing "Enter" to search
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getMovies(searchInput.value);
    }
});