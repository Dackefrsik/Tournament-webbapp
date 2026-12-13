import PropTypes from "prop-types";
import { useRef } from "react";
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL;

/* Compent for handeling form for adding a new team */
function AddteamForm({ removeForm, buttonID, returnTeams, teams, tournamentid, setErrorTextSpelare }) {

    // #region useRefs for form elements
    const inputNameRef = useRef(null);
    const buttonRef = useRef(null);
    const removeteamRef = useRef(null);
    // #endregion

    //#region function that checks if a team name already entered
    function teamExist(teamName) {
        return teams.some(team => team.name == teamName);
    }
    //#endregion

    //#region function that handels the addition of a new user
    const handleClick = (event) => {
        event.preventDefault();

        // Send teamnames back to main
        // Removes the dive with the form if it contains a valid teamname
        if (inputNameRef.current && inputNameRef.current.value.trim() !== "") {

            if (inputNameRef.current.value.trim().length >= 3) {
                
                if (!teamExist(inputNameRef.current.value.trim())) {
                    
                    // Posting the name to the database
                    const fetchAPI = async () => {
                        const response = await axios.post(
                            `${API_URL}/api/add_team`,
                            {
                                name: inputNameRef.current.value
                            }
                        );

                        return response.data.team_id;
                    };

                    // Posting the teams relation to the tournament
                    const fetchAPI2 = async (teamID) => {

                        const response2 = await axios.post(
                            `${API_URL}/api/tournament_teams`,
                            {
                                tournament_id: tournamentid,
                                team_id: teamID
                            }
                        );

                        return response2.data
                    };

                    // Saving the team
                    const saveteam = async () => {
                        try {
                            // Creating the team
                            const teamID = await fetchAPI();

                            // Utilises teamID to save its relatioon to the tournament
                            const data = await fetchAPI2(teamID);

                            // Returning team information
                            returnTeams(
                                inputNameRef.current.value, 
                                teamID, 
                                data.tournament_id
                            );

                            removeForm(buttonID);
                        } catch (error) {
                            // Log relevent error
                            console.log("Error saving team:", error.response?.data ?? error);
                        }
                    };

                    saveteam();
                }
                // Error message if team allready entered
                else {
                    setErrorTextSpelare("Team is allready entered");
                }
            }
            // Error message if team name is to short
            else{
                setErrorTextSpelare("Team name must be at least three characters");
            }
        }
        // Error message if teamname is empty
        else {
            setErrorTextSpelare("Enter a team name");
        }

        // Removes fovus on add button
        buttonRef.current.blur();
    }
    //#endregion

    // #region removing form for adding new player
    const removeTeamForm = (event) => {
        event.preventDefault()
        removeForm(buttonID);
    }
    // #endregion

    // #region returning HTML from component 
    return (
        <form action="" className="form-group ">
            <div className="d-flex flex-column">
                
                <div className="row">
                    <div className="col-12 col-md-8">
                        <div className="form-floating">
                            <input type="text" name="Name" className="form-control " id="Name" placeholder="Namm" ref={inputNameRef} />
                            <label htmlFor="Name">Name</label>
                        </div>
                    </div>
                    <div className="col-12 col-md-4 mt-2 mt-md-0 d-flex gap-2">
                        <input type="submit" value="Add" className="btn button-color-main flex-fill" onClick={handleClick} ref={buttonRef} />
                        <input type="submit" value="Remove" className="btn button-color-secondary flex-fill" onClick={removeTeamForm} ref={removeteamRef} />
                    </div>
                </div>
            </div>
        </form>
    )
    // #endregion
}

// #regoion propTypes validation
AddteamForm.propTypes = {
    removeForm : PropTypes.func.isRequired,
    buttonID : PropTypes.string.isRequired,
    returnTeams : PropTypes.func.isRequired,
    teams : PropTypes.array.isRequired,
    tournamentid : PropTypes.number.isRequired,
    setErrorTextSpelare : PropTypes.func.isRequired
}
// #endregion

export default AddteamForm;