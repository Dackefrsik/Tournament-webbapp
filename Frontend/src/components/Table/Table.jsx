import AddPlayerToTable from "./AddPlayerToTable"
import PropTypes from "prop-types";
import CreateAddResultModal from "../ModalBodys/CreatAddResultModal";
//Funktion för komponent som tar emot alla spelare
//och returnerar en tabell över turneringen
function Table({ players, teams, matches, setMatches, setPlayers, tournament }) {

    //Vektor som håller i alla raderna för
    //respektive spelare
    let playerRows = [];

    //#region for-loop som går igenom alla spelare och skapar rader för dem
    teams.forEach((team, i) => {
            console.log("Name: ", team)
            //Skapar en ny rad utifrån komponenten AddPlayerTpTable
            let playerRow = <AddPlayerToTable i={i} player={players[i]} />

            //Pushar raden till playerRows
            playerRows.push(playerRow);
        });
    //#endregion

    return (
        <>
            <div className="container d-flex justify-content-center flex-column mt-3">
                <div className="d-flex justify-content-end">
                    <button
                            type="button"
                            className="btn button-color-main mb-2"
                            data-bs-toggle="modal"
                            data-bs-target="#ModalAddResult"
                        >
                            Add result
                    </button>
                </div>
                <table className="table table-border" >
                    <thead>
                        <tr key={0}>
                            <th scope="col" className="text-center w-20">Rank</th>
                            <th scope="col" className="text-center w-5">Team</th>
                            <th scope="col" className="text-center w-20">Pts</th>
                            <th scope="col" className="text-center w-20">GP</th>
                            <th scope="col" className="text-center w-20">GD</th>
                        </tr>
                    </thead>
                    <tbody className="table-group-divider" key={1}>
                        {/*Skriver ut raderna i playerRows*/}
                        {playerRows}
                    </tbody>
                </table>
            </div>
            <CreateAddResultModal 
                    setPlayers={setPlayers} 
                    players={players} 
                    matches={matches} 
                    setMatches={setMatches} 
                    tournament={tournament}
                />
            </>
    )
}

//Validerar mina props
Table.propTypes = {
    players : PropTypes.arrayOf(PropTypes.object).isRequired,
    teams : PropTypes.array.isRequired,
    matches : PropTypes.array.isRequired,
    setMatches : PropTypes.func.isRequired,
    setPlayers : PropTypes.func.isRequired,
    tournament : PropTypes.object.isRequired
};

export default Table