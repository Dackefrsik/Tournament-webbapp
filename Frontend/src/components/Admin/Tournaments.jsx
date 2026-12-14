import PropTypes from "prop-types"
import { useRef, useState } from "react"
import EditTournament from "./EditTournament"

function Tournaments({tournaments, setTournament}){

    //#region useRefs and useStates
    const dialogRef = useRef(null)
    const[selectedTournament, setSelectedTournament] = useState(null)
    //#endregion

    //#region Opening modal for editing tournament
    function openDialog(tournament){
        dialogRef.current.showModal()
        setSelectedTournament(tournament)
    }
    //#endregion

    //#region Returning HTML from function
    return(
        <>
            <div className="w-100">
                <h2>Tournament management</h2>
                <table className="table tournament-table align-middle">
                    <thead>
                        <tr>
                            <th className="px-2 px-md-4 table-border-left d-none d-md-table-cell ">ID</th>
                            <th className="px-2 px-md-4">Sport</th>
                            <th className="px-2 px-md-4">Name</th>
                            <th className="px-2 px-md-4 d-none d-md-table-cell">Matches per team</th>
                            <th className="px-2 px-md-4 d-none d-md-table-cell">Start date</th>
                            <th className="px-2 px-md-4 table-border-right d-none d-md-table-cell">End date</th>
                            <th className="user-action p-0"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {tournaments.map((tournament, i) => {
                            let sport = null
                            if(tournament.Sport_id === 1){
                                sport = "Fotboll"
                            }
                            else if(tournament.Sport_id === 2){
                                sport = "Ishockey"
                            }
                            else if(tournament.Sport_id === 3){
                                sport = "Handboll"
                            }
                            else if(tournament.Sport_id === 4){
                                sport = "Innebandy"
                            }
                            else if(tournament.Sport_id === 5){
                                sport = "Rugby"
                            }

                            return (
                                <tr key={i} >
                                    <td className="px-2 px-md-4 d-none d-md-table-cell table-border-left">
                                        {tournament.Tournament_id}
                                    </td>
                                    <td className="px-2 px-md-4">
                                        {sport}
                                    </td>
                                    <td className="px-2 px-md-4">
                                        {tournament.Name}
                                    </td>
                                    <td className="px-2 px-md-4 d-none d-md-table-cell">
                                        {tournament.Matches_per_team}
                                    </td>
                                    <td className="px-2 px-md-4 d-none d-md-table-cell">
                                        {new Date(tournament.Start_date).toLocaleDateString("sv-SE")}

                                    </td>
                                    <td className="px-2 px-md-4 d-none d-md-table-cell table-border-right">
                                        {new Date(tournament.End_date).toLocaleDateString("sv-SE")}
                                    </td>
                                    <td
                                        className="user-action border-0"
                                        onClick={() => openDialog(tournament)}
                                    >
                                        <i className="bi bi-three-dots" >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-three-dots" viewBox="0 0 16 16">
                                                <path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3"/>
                                            </svg>
                                        </i>
                                    </td>
                                </tr>
                            )                          
                        })
                        }
                    </tbody>
                </table>
            </div>
            <EditTournament selectedTournament={selectedTournament} dialogRef={dialogRef} setTournament={setTournament}/>
        </>
    )
    //#endregion
}

//#region propTypes validation
Tournaments.propTypes = {
    tournaments : PropTypes.array.isRequired,
    setTournament : PropTypes.func.isRequired
}
//#endregion

export default Tournaments