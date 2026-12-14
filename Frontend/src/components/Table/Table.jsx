import AddTeamToTable from "./AddTeamToTable"
import PropTypes from "prop-types";
import CreateAddResultModal from "../ModalBodys/CreatAddResultModal";
import { useRef } from "react";


function Table({ matches, teams, setMatches, setTeams, tournament }) {

    const modalRef = useRef(null);

    // Array for holding each team
    let TeamRows = [];

    //#region for-each that add each team to the table
    teams.forEach((team, i) => {

            // Creating a row for team through AddTeamToTable
            let TeamRow = <AddTeamToTable key={team.tournament_id} i={i} team={team} isTournamentCompleted={isTournamentCompleted}/>
            TeamRows.push(TeamRow);
        });
    //#endregion

    //#region Function that checks if the tournament is finnished 
    function isTournamentCompleted() {

        let totalTeams = teams.length; 
        let teamsMinusOne = totalTeams - 1; // A team cant play itself

        const totalMatches = (totalTeams * teamsMinusOne / 2);

        return matches.length >= totalMatches
    }
    //#endregion

    //#region returning HTML from component
    return (
            <>
                <div className="container d-flex justify-content-center flex-column mt-3">
                    <div className="d-flex justify-content-end">
                        <button
                                type="button"
                                className={!isTournamentCompleted() ? "btn button-color-main mb-2" : "d-none"}
                                onClick={() => modalRef.current.showModal()}
                            >
                                Add result
                        </button>
                    </div>
                    <table className="table table-border align-middle" >
                        <colgroup>
                            <col style={{ width: "15%" }} />
                            <col style={{ width: "40%" }} />
                            <col style={{ width: "15%" }} />
                            <col style={{ width: "15%" }} />
                            <col style={{ width: "15%" }} />
                        </colgroup>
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
                            {/*Skriver ut raderna i TeamRows*/}
                            {TeamRows}
                        </tbody>
                    </table>
                </div>
                <CreateAddResultModal 
                        setTeams={setTeams} 
                        teams={teams} 
                        matches={matches} 
                        setMatches={setMatches} 
                        tournament={tournament}
                        modalRef={modalRef}
                    />
            </>
        )
    //#endregion
}

//#region propTypes validation
Table.propTypes = {
    teams : PropTypes.array.isRequired,
    matches : PropTypes.array.isRequired,
    setMatches : PropTypes.func.isRequired,
    setTeams : PropTypes.func.isRequired,
    tournament : PropTypes.object.isRequired
};
//#endregion

export default Table