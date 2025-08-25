import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor() {
    super();
    this.state = {
      searchkey: "",
      movies: [
        {
          id: 1, title: "Inception",
          poster: "1.jpg",
          cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Ellen Page",
          director: "Christopher Nolan",
          description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O."
        },
        {
          id: 2, title: "The Shawshank Redemption",
          poster: "2.jpg",
          cast: "Tim Robbins, Morgan Freeman",
          director: "Frank Darabont",
          description: "Two imprisoned men bond over years, finding solace and eventual redemption through acts of common decency."
        },
        {
          id: 3, title: "The Godfather",
          poster: "3.jpg",
          cast: "Marlon Brando, Al Pacino, James Caan",
          director: "Francis Ford Coppola",
          description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son."
        },
        {
          id: 4, title: "Pulp Fiction",
          poster: "4.jpg",
          cast: "John Travolta, Uma Thurman, Samuel L. Jackson",
          director: "Quentin Tarantino",
          description: "The lives of two mob hitmen, a boxer, a gangster's wife, and a pair of diner bandits intertwine in four tales of violence and redemption."
        },
        {
          id: 5, title: "Interstellar",
          poster: "5.jpg",
          cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
          director: "Christopher Nolan",
          description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
        },
        {
          id: 6, title: "Parasite",
          poster: "6.jpeg",
          cast: "Song Kang-ho, Lee Sun-kyun",
          director: "Bong Joon-ho",
          description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan."
        },
        {
          id: 7, title: "The Dark Knight",
          poster: "7.jpg",
          cast: "Christian Bale, Heath Ledger, Aaron Eckhart",
          director: "Christopher Nolan",
          description: "When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on the people of Gotham. The Dark Knight must accept one of the greatest psychological and physical tests of his ability to fight injustice."
        },
        {
          id: 8, title: "Fight Club",
          poster: "8.jpg",
          cast: "Brad Pitt, Edward Norton, Helena Bonham Carter",
          director: "David Fincher",
          description: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into something much, much more."
        },
        {
          id: 9, title: "Forrest Gump",
          poster: "9.jpg",
          cast: "Tom Hanks, Robin Wright, Gary Sinise",
          director: "Robert Zemeckis",
          description: "A simple man with a low IQ recounts the early years of his life, witnessing and influencing historical events along the way."
        },
        {
          id: 10, title: "Gladiator",
          poster: "11.jpg",
          cast: "Russell Crowe, Joaquin Phoenix",
          director: "Ridley Scott",
          description: "A betrayed Roman general rises through the ranks of the gladiatorial arena to avenge the murders of his family and emperor."
        },
        {
          id: 11, title: "Titanic",
          poster: "12.jpg",
          cast: "Leonardo DiCaprio, Kate Winslet",
          director: "James Cameron",
          description: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic."
        },
        {
          id: 12, title: "Avengers: Endgame",
          poster: "13.jpg",
          cast: "Robert Downey Jr., Chris Evans, Mark Ruffalo",
          director: "Anthony & Joe Russo",
          description: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe."
        },
        {
          id: 13, title: "Joker",
          poster: "15.jpg",
          cast: "Joaquin Phoenix, Robert De Niro, Zazie Beetz",
          director: "Todd Phillips",
          description: "In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime. This path brings him face-to-face with his alter-ego: the Joker."
        },
        {
          id: 14, title: "La La Land",
          poster: "10.jpg",
          cast: "Ryan Gosling, Emma Stone",
          director: "Damien Chazelle",
          description: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future."
        },
        {
          id: 15, title: "The Matrix",
          poster: "14.jpg",
          cast: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
          director: "The Wachowskis",
          description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers."
        },

      ],
      selectedMovie: null
    };
  }

  handleSearch(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  showPanel(movie) {
    this.setState({ selectedMovie: movie });
  }

  closePanel() {
    this.setState({ selectedMovie: null });
  }

  render() {
    const { searchkey, movies, selectedMovie } = this.state;
    const filteredMovies = movies.filter(
      movie => movie.title.toLowerCase().includes(searchkey.toLowerCase())
    );

    return (
      <>
        <header>
          <div className='logo'>Movie Explorer</div>
          <div className='tagline'>Browse and Search Great Films</div>
          
        </header>
        <section>
          <div className='searchbar'>
            <input
              type='text'
              placeholder='Search movies...'
              name='searchkey'
              value={searchkey}
              onChange={e => this.handleSearch(e)}
            />
          </div>
          <div className='grid'>
            {filteredMovies.map(movie => (
              <div className='card' onClick={() => this.showPanel(movie)} key={movie.id}>
                <img src={movie.poster} alt={movie.title} className='poster' />
                <h3>{movie.title}</h3>
                <p>
                  <b>Cast:</b> {movie.cast}<br />
                  <b>Director:</b> {movie.director}
                </p>
              </div>
            ))}
          </div>
         {selectedMovie && (
  <div className='overlay'>
    <div className='slidingpanel'>
      <button onClick={() => this.closePanel()}>×</button>
      <img src={selectedMovie.poster} alt={selectedMovie.title} className='panel-poster' />
      <h1>{selectedMovie.title}</h1>
      <p><b>Cast:</b> {selectedMovie.cast}</p>
      <p><b>Director:</b> {selectedMovie.director}</p>
      <p className='panel-desc'>{selectedMovie.description}</p>
    </div>
  </div>
)}

        </section>
        <footer>
          Copyright &copy; 2025 | Movie Explorer
        </footer>
      </>
    );
  }
}

export default App;
