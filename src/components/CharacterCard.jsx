function CharacterCard({ character, onSelect }) {

    const getStatusClass = () => {
        if (character.status === "Alive") {
            return "alive";
        }

        if (character.status === "Dead") {
            return "dead";
        }

        return "unknown";
    };


    return (
        <div className="card">

            <img
                src={character.image}
                alt={character.name}
            />

            <h2>{character.name}</h2>


            <p>
                <strong>Estado:</strong>

                <span className={`status ${getStatusClass()}`}>
                    {character.status}
                </span>

            </p>


            <p>
                <strong>Especie:</strong> {character.species}
            </p>


            <p>
                <strong>Género:</strong> {character.gender}
            </p>


            <button onClick={() => onSelect(character)}>
                Ver detalles
            </button>


        </div>
    );
}


export default CharacterCard;