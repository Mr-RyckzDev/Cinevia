const API_KEY = "2e3d20b4";

const BASE_URL = "https://www.omdbapi.com/";

const searchInput = document.getElementById("searchInput");

const searchBtn = document.getElementById("searchBtn");

const movieContainer =
  document.getElementById("movieContainer");

function normalizeSearch(text) {

  return text

    .toLowerCase()

    .trim()

    .replace(/\s+/g, " ")

    .normalize("NFD")

    .replace(/[\u0300-\u036f]/g, "")

    .replace(/[-_]/g, " ");

}

function safeValue(value) {

  if (

    value === null ||
    value === undefined ||
    value === "" ||
    value === "N/A"

  ) {

    return "Indisponível";

  }

  return value;

}

function renderLoading() {

  movieContainer.innerHTML = `
  
    <div class="loading"></div>
  
  `;

}

function renderError(message) {

  movieContainer.innerHTML = `
  
    <div class="error">
      ${message}
    </div>
  
  `;

}

function createInfo(label, value) {

  return `
  
    <div class="info-item">

      <span>${label}</span>

      <p>${safeValue(value)}</p>

    </div>
  
  `;

}

function renderMovie(movie) {

  const poster = safeValue(movie.Poster) !==
    "Indisponível"

    ? movie.Poster

    : "https://via.placeholder.com/500x750?text=Sem+Poster";


  movieContainer.innerHTML = `

    <div class="movie-card">

      <img
        class="poster"
        src="${poster}"
        alt="${safeValue(movie.Title)}"
      />

      <div class="movie-info">

        <h1 class="movie-title">
          ${safeValue(movie.Title)}
        </h1>

        <p class="movie-plot">
          ${safeValue(movie.Plot)}
        </p>

        <div class="info-grid">

          ${createInfo(
            "Título Original",
            movie.Title
          )}

          ${createInfo(
            "Data de Lançamento",
            movie.Released
          )}

          ${createInfo(
            "Duração",
            movie.Runtime
          )}

          ${createInfo(
            "Gênero",
            movie.Genre
          )}

          ${createInfo(
            "Diretor",
            movie.Director
          )}

          ${createInfo(
            "Roteiristas",
            movie.Writer
          )}

          ${createInfo(
            "Atores",
            movie.Actors
          )}

          ${createInfo(
            "Idioma",
            movie.Language
          )}

          ${createInfo(
            "País",
            movie.Country
          )}

          ${createInfo(
            "Bilheteria",
            movie.BoxOffice
          )}

          ${createInfo(
            "Premiações",
            movie.Awards
          )}

          ${createInfo(
            "Nota IMDb",
            movie.imdbRating
          )}

          ${createInfo(
            "Quantidade de Votos",
            movie.imdbVotes
          )}

          ${createInfo(
            "Classificação",
            movie.Rated
          )}

          ${createInfo(
            "Tipo",
            movie.Type
          )}

          ${createInfo(
            "Ano",
            movie.Year
          )}

          ${createInfo(
            "IMDb ID",
            movie.imdbID
          )}

        </div>

      </div>

    </div>

  `;

}

async function fetchMovie(movieName) {

  try {

    renderLoading();

    const response = await fetch(

      `${BASE_URL}?apikey=${API_KEY}&t=${movieName}`

    );

    if (!response.ok) {

      throw new Error(
        "Erro na conexão com a API."
      );

    }

    const data = await response.json();

    if (data.Response === "False") {

      throw new Error(
        "Filme não encontrado."
      );

    }

    renderMovie(data);

  } catch (error) {

    renderError(error.message);

  }

}

function handleSearch() {

  const query =
    normalizeSearch(searchInput.value);

  if (!query) {

    renderError(
      "Digite o nome de um filme."
    );

    return;

  }

  fetchMovie(query);

}

searchBtn.addEventListener(
  "click",
  handleSearch
);

searchInput.addEventListener(
  "keypress",
  (event) => {

    if (event.key === "Enter") {

      handleSearch();

    }

  }
);

movieContainer.innerHTML = `

  <div class="empty">

    <h2>
      Pesquise qualquer filme 🎬
    </h2>

  </div>

`;