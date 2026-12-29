let apiKey = "";

const movieGrid = document.querySelector("#movie-grid");

// دریافت اطلاعات از API
async function getData(path, apiKey) {
  const url = `https://api.themoviedb.org/3/${path}&api_key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Error loading data");
  }

  return await response.json();
}

// پیدا کردن نام ژانر
function getGenreName(id, genres) {
  const genre = genres.find(item => item.id === id);

  if (genre) {
    return genre.name;
  }

  return "Unknown";
}

// آماده‌سازی اطلاعات فیلم
function prepareMovie(movie, genres) {
  return {
    title: movie.title,

    poster: movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "",

    genres: movie.genre_ids
      .map(id => getGenreName(id, genres))
      .join(" / "),

    rating: movie.vote_average.toFixed(1)
  };
}

// ساخت کارت فیلم
function renderMovie(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const poster = document.createElement("img");
  poster.className = "movie-poster";

  if (movie.poster) {
    poster.src = movie.poster;
  }

  poster.alt = movie.title;

  const info = document.createElement("div");
  info.className = "movie-info";

  const movieText = document.createElement("div");
  movieText.className = "movie-text";

  const title = document.createElement("h2");
  title.className = "movie-title";
  title.textContent = movie.title;

  const genres = document.createElement("p");
  genres.className = "movie-genres";
  genres.textContent = movie.genres;

  const bottom = document.createElement("div");
  bottom.className = "movie-bottom";

  const rating = document.createElement("span");
  rating.className = "movie-rating";

  const star = document.createElement("img");
  star.src = "images/star.svg";
  star.alt = "";

  const ratingValue = document.createElement("span");
  ratingValue.textContent = movie.rating;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "View Info";

  rating.appendChild(star);
  rating.appendChild(ratingValue);

  movieText.appendChild(title);
  movieText.appendChild(genres);

  bottom.appendChild(rating);
  bottom.appendChild(button);

  info.appendChild(movieText);
  info.appendChild(bottom);

  card.appendChild(poster);
  card.appendChild(info);

  movieGrid.appendChild(card);
}

// دریافت و نمایش فیلم‌ها
async function loadMovies() {
  if (!apiKey) {
  movieGrid.textContent = "Please enter your TMDB API Key.";
  return;
}

  try {
    const genreData = await getData(
      "genre/movie/list?language=en-US",
      apiKey
    );

    const movieData = await getData(
      "discover/movie?sort_by=popularity.desc&include_adult=false&page=1",
      apiKey
    );

    const movies = movieData.results
      .slice(0, 20)
      .map(movie => prepareMovie(movie, genreData.genres));

    movieGrid.textContent = "";

    for (const movie of movies) {
      renderMovie(movie);
    }

    console.log(genreData.genres);
    console.log(movies);

  } catch (error) {
    console.error(error);
    movieGrid.textContent = "Error loading movies";
  }
}

loadMovies();