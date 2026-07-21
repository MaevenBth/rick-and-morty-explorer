import { useState, useEffect } from "react";

import CharacterList from "./components/CharacterList";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";
import CharacterDetails from "./components/CharacterDetails";
import EmptyMessage from "./components/EmptyMessage";

import "./App.css";


function App() {


  const [characters, setCharacters] = useState([]);

  const [page, setPage] = useState(1);

  const [hasMore, setHasMore] = useState(true);

  const [loading, setLoading] = useState(true);

  const [loadingMore, setLoadingMore] = useState(false);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("");

  const [selectedCharacter, setSelectedCharacter] = useState(null);



  useEffect(() => {


    const fetchCharacters = async () => {


      if (page > 1) {

        setLoadingMore(true);

      }


      try {


        const response = await fetch(

          `https://rickandmortyapi.com/api/character?page=${page}`

        );


        const data = await response.json();



        setCharacters((prevCharacters) => [

          ...prevCharacters,

          ...data.results

        ]);



        if (!data.info.next) {

          setHasMore(false);

        }



      } catch (error) {


        setError("No fue posible cargar los personajes.");


      } finally {


        setLoading(false);

        setLoadingMore(false);


      }


    };



    fetchCharacters();



  }, [page]);





  const filteredCharacters = characters.filter((character) => {


    const matchesName = character.name

      .toLowerCase()

      .includes(search.toLowerCase());



    const matchesStatus =

      status === "" || character.status === status;



    return matchesName && matchesStatus;


  });





  if (loading && characters.length === 0) {

    return <Loading />;

  }



  if (error) {

    return <ErrorMessage message={error} />;

  }





  return (


    <div className="app">



      <header>


        <h1>
          Rick and Morty Explorer
        </h1>


        <p>
          Explora los personajes del multiverso
        </p>


      </header>





      <div className="filters">


        <SearchBar

          search={search}

          setSearch={setSearch}

        />



        <Filter

          status={status}

          setStatus={setStatus}

        />


      </div>





      {
        selectedCharacter && (


          <CharacterDetails

            character={selectedCharacter}

            onClose={() => setSelectedCharacter(null)}

          />


        )
      }





      {


        filteredCharacters.length > 0 ?



        <>


          <CharacterList

            characters={filteredCharacters}

            onSelect={setSelectedCharacter}

          />




          {

            hasMore && (


              <button

                className="load-more"

                onClick={() => setPage(page + 1)}

                disabled={loadingMore}

              >


                {

                  loadingMore

                  ?

                  "⏳ Cargando..."

                  :

                  "Cargar más personajes"

                }


              </button>


            )

          }


        </>



        :



        <EmptyMessage />


      }





      <footer className="footer">


        <h3>
          Rick and Morty Explorer
        </h3>


        <p>
          Aplicación desarrollada con React consumiendo una API REST.
        </p>


        <p>
          Tecnologías utilizadas: React, JavaScript, CSS y Rick and Morty API.
        </p>


        <p>
          Hooks implementados: useState y useEffect.
        </p>


      </footer>



    </div>


  );


}


export default App;