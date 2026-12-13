import { useState } from "react";
import AddTeamForm from "./AddTeamForm";
import PropTypes from "prop-types";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

function AddTeam({returnTeams, teams, tournamentid, setShowTable}) {

    // #region
    // Managing the teams that needs to be shown in the form
    const [teamForms, setTeamForms] = useState([]);

    // Handels the visibility of the buttons for adding new team and creating the table
    const [buttonVisibilitie, setButtonVisibilitie] = useState(true)

    // Error message adding to few teams
    const[errorMessage, setErrorMessage] = useState(null)

    // Error message for player and player name
    const [errorTextSpelare, setErrorTextSpelare] = useState(null);
    // #endregion

    // #Region functions showing and hiding form for adding new players
    // Adding a form for adding a new player
    function addNewTeam() {

        setTeamForms(prev => [
            ...prev,
            {
                id: crypto.randomUUID(),
                number: prev.length + 1,
                visible: true
            }
        ]);
    }

    // Removing the form when player is added 
    function removeForm(id) {
        setTeamForms(prev =>
            prev.filter(team => team.id === id)
        );
    }
    // #endregion

    // #region creating the initial table when pressing Done
    async function showInitialTable(){
        
        if (teams.length >= 2){
            try {
                const response = await axios.get(`${API_URL}/api/createTabele`,
                    {
                        params: {
                            tournament_id : tournamentid
                        }

                    })
                    console.log(response.data)

                    const teamName = response.data.map(team => team.Name);

                    console.log("Names in create: ", teamName)

                    setShowTable(true)
                    

                } 
            catch (error){
                console.log("Error creating table:", error)
            }
            setButtonVisibilitie(false)
            setErrorMessage(null)
        }
        else{
            setErrorMessage("Add at least two teams!")

        }   
    }    
    // #endregion        

    // #region return HTML in component
    return (
        <div>
            <div className="team-buttons mt-2">
                <div className={buttonVisibilitie ? "d-flex justify-content-end align-items-stretch gap-2 text-nowrap " : "d-none"}>
                    <div className=" d-none d-md-flex justify-content-end align-items-center d-flex">
                        <p className="text-Error ms-2 mb-4 mb-md-0 me-md-3">{errorMessage}</p>
                    </div>
                    <button
                        type="button"
                        className="btn button-color-secondary mt-2 me-md-2"
                        onClick={addNewTeam}
                    >
                        New Team
                    </button>
                    <button
                        type="button"
                        className="btn button-color-main mt-2"
                        onClick={showInitialTable}
                        >
                        Done    
                    </button>                   
                </div>
                <div className="d-flex d-md-none justify-content-end">
                    <p className="small text-Error ms-2 mt-2 me-md-3">{errorMessage}</p>
                </div>
                
            </div>

            {/* Adding a new form to the UI each time the user presses the "New Team" butto*/}
            {teamForms.map(team => (
                team.visible && (
                    <div
                        className="p-2 rounded-3 add-team-card mt-md-3 mb-3 mt-mb-0"
                        key={team.id}
                    >
                        <div className="d-flex align-item-center mt-2 ms-2">
                            <h3 className="add-team-header">
                                Team {teamForms.length + 1}
                            </h3>
                                <p className="mt-2 ps-3 text-Error mb-0"> {errorTextSpelare} </p>
                            
                        </div>
                        
                        <AddTeamForm
                            removeForm={() => removeForm(team.id)}
                            buttonID={team.id}
                            returnTeams={returnTeams}
                            teams={teams}
                            tournamentid={tournamentid}
                            setErrorTextSpelare={setErrorTextSpelare}
                        />

                    </div>
                )
            ))}
        </div>
    );
    // #endregion 
}

// #region propTypes
AddTeam.propTypes = {
    returnTeams: PropTypes.func.isRequired,
    teams: PropTypes.arrayOf(PropTypes.object),
    tournamentid : PropTypes.number.isRequired,
    setShowTable : PropTypes.func.isRequired
};
// #endregion

export default AddTeam;