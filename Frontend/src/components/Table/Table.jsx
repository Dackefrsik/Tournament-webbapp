import AddPlayerToTable from "./AddPlayerToTable"
import PropTypes from "prop-types";
import CreateAddResultModal from "../ModalBodys/CreatAddResultModal";
//Funktion för komponent som tar emot alla spelare
//och returnerar en tabell över turneringen
function Table({ players, teamNames, matches, setMatches, tournamentid, setPlayers }) {

    //Vektor som håller i alla raderna för
    //respektive spelare
    let playerRows = [];

    //#region for-loop som går igenom alla spelare och skapar rader för dem
    teamNames.forEach((name, i) => {
            console.log("Name: ", name)
            //Skapar en ny rad utifrån komponenten AddPlayerTpTable
            let playerRow = <AddPlayerToTable i={i} player={players[i]} />

            //Pushar raden till playerRows
            playerRows.push(playerRow);
        });
    //#endregion

    return (
        <>
            <div className={"d-md-block d-flex justify-content-end gap-2 me-1 ms-md-3"}>
                <button
                        type="button"
                        className="btn btn-primary mt-2"
                        data-bs-toggle="modal"
                        data-bs-target="#ModalAddResult"
                    >
                        Add result
                </button>
            </div>

            <div className="container d-flex justify-content-center mt-3">
                <table className="table table-bordered" >
                    <thead>
                        <tr key={0}>
                            <th scope="col" className="text-center w-20">Place</th>
                            <th scope="col" className="text-center w-5">Name</th>
                            <th scope="col" className="text-center w-20">Points</th>
                            <th scope="col" className="text-center w-20">GP</th>
                            <th scope="col" className="text-center w-20">GD +/-</th>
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
                    tournament={tournamentid}
                    player={players}
                />
            </>
    )
}

//Validerar mina props
Table.propTypes = {
    players : PropTypes.arrayOf(PropTypes.object).isRequired,
    teamNames : PropTypes.array.isRequired,
    matches : PropTypes.array.isRequired,
    setMatches : PropTypes.func.isRequired,
    tournamentid : PropTypes.any.isRequired,
    setPlayers : PropTypes.func.isRequired
};

export default Table