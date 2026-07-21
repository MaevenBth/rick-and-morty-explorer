function Filter({ status, setStatus }) {

    return (

        <select

            value={status}

            onChange={(e) => setStatus(e.target.value)}

            className="filter"

        >

            <option value="">Todos</option>

            <option value="Alive">Vivos</option>

            <option value="Dead">Muertos</option>

            <option value="unknown">Desconocidos</option>

        </select>

    );

}

export default Filter;