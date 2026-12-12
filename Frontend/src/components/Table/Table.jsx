import AddTeamToTable from "./AddTeamToTable"
import PropTypes from "prop-types";
import CreateAddResultModal from "../ModalBodys/CreatAddResultModal";
//Funktion för komponent som tar emot alla spelare
//och returnerar en tabell över turneringen
function Table({ matches, teams, setMatches, setTeams, tournament }) {

    //Vektor som håller i alla raderna för
    //respektive spelare
    let playerRows = [];

    console.log("lag:", teams)

    //#region for-loop som går igenom alla spelare och skapar rader för dem
    teams.forEach((team, i) => {
            console.log("Name: ", team)
            //Skapar en ny rad utifrån komponenten AddPlayerTpTable
            let playerRow = <AddTeamToTable i={i} team={team} isTournamentCompleted={isTournamentCompleted}/>

            //Pushar raden till playerRows
            playerRows.push(playerRow);
        });
    //#endregion

    function isTournamentCompleted() {
        const totalMatches = (teams.length * (teams.length - 1) / 2) * tournament.antalMatcher;

        return matches.length >= totalMatches
    }

    return (
        <>
            <div className="container d-flex justify-content-center flex-column mt-3">
                <div className="d-flex justify-content-end">
                    <button
                            type="button"
                            className={!isTournamentCompleted() ? "btn button-color-main mb-2" : "d-none"}
                            data-bs-toggle="modal"
                            data-bs-target="#ModalAddResult"
                        >
                            Add result
                    </button>
                </div>
                <table className="table table-border align-middle" >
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
                    setTeams={setTeams} 
                    teams={teams} 
                    matches={matches} 
                    setMatches={setMatches} 
                    tournament={tournament}
                />
            </>
    )
}

//Validerar mina props
Table.propTypes = {
    teams : PropTypes.array.isRequired,
    matches : PropTypes.array.isRequired,
    setMatches : PropTypes.func.isRequired,
    setTeams : PropTypes.func.isRequired,
    tournament : PropTypes.object.isRequired
};

export default Table