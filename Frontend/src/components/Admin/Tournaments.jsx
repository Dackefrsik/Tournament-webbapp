import PropTypes from "prop-types"
import { useRef, useState } from "react"
import EditTournament from "./EditTournament"

function Tournaments({tournaments, setTournament}){

    const dialogRef = useRef(null)
    const[selectedTournament, setSelectedTournament] = useState(null)

    function openDialog(tournament){
        dialogRef.current.showModal()
        setSelectedTournament(tournament)
    }

    return(
        <>
            <div className="w-100">
                <h2>Tournament management</h2>
                <table className="table">
                    <thead>
                        <tr>
                            <th className="px-2 px-md-4 border border-1 border-secondary-subtle d-none d-md-table-cell">ID</th>
                            <th className="px-2 px-md-4 border border-1 border-secondary-subtle">Sport</th>
                            <th className="px-2 px-md-4 border border-1 border-secondary-subtle">Name</th>
                            <th className="px-2 px-md-4 border border-1 border-secondary-subtle d-none d-md-table-cell">Matches per team</th>
                            <th className="px-2 px-md-4 border border-1 border-secondary-subtle d-none d-md-table-cell">Start date</th>
                            <th className="px-2 px-md-4 border border-1 border-secondary-subtle d-none d-md-table-cell">End date</th>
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
                                    <td className="px-2 px-md-4 border border-1 border-secondary-subtle d-none d-md-table-cell">
                                        {tournament.Tournament_id}
                                    </td>
                                    <td className="px-2 px-md-4 border border-1 border-secondary-subtle">
                                        {sport}
                                    </td>
                                    <td className="px-2 px-md-4 border border-1 border-secondary-subtle">
                                        {tournament.Name}
                                    </td>
                                    <td className="px-2 px-md-4 border border-1 border-secondary-subtle d-none d-md-table-cell">
                                        {tournament.Matches_per_team}
                                    </td>
                                    <td className="px-2 px-md-4 border border-1 border-secondary-subtle d-none d-md-table-cell">
                                        {new Date(tournament.Start_date).toLocaleDateString("sv-SE")}

                                    </td>
                                    <td className="px-2 px-md-4 border border-1 border-secondary-subtle d-none d-md-table-cell">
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

}

Tournaments.propTypes = {
    tournaments : PropTypes.array.isRequired,
    setTournament : PropTypes.any.isRequired
}

export default Tournaments