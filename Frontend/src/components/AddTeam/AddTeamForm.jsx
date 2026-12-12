import PropTypes from "prop-types";
import { useRef } from "react";
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL;

/*Funktion som tar emot funktion för att ändra synlighet 
och id vär at veta vilken div vars synlighet ska ändras*/
function AddteamForm({ handleVisibility, buttonID, returnTeams, teams, tournamentid, setErrorTextSpelare }) {

    //Sätter en referens på ett element istället 
    // för att använda quewrySelect
    const inputNameRef = useRef(null);
    const buttonRef = useRef(null);
    const removeteamRef = useRef(null);

    //#region Funktion för att kolla om angiven spelare existerar för att undvika duplicerade namn
    function teamExist(teamName) {
        return teams.some(team => team.name == teamName);
    }
    //#endregion

    //#region Funktion som hanterar addering av spelare
    const handleClick = (event) => {
        event.preventDefault();

        //Skickar spelarens namn till baka till main
        //Tar bort div:n med formuläret i om det har text i sig
        if (inputNameRef.current && inputNameRef.current.value.trim() !== "") {

            if (inputNameRef.current.value.trim().length >= 3) {
                //Kollar om spelaren redan är registrerad
                if (!teamExist(inputNameRef.current.value.trim())) {

                    const fetchAPI = async () => {
                        const response = await axios.post(
                            `${API_URL}/api/add_team`,
                            {
                                name: inputNameRef.current.value
                            }
                        );

                        return response.data.team_id;
                    };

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

                    const saveteam = async () => {
                        try {
                            // Väntar på att laget skapas
                            const teamID = await fetchAPI();

                            console.log("team ID:", teamID);

                            // Skickar lagets ID till nästa funktion
                            const data = await fetchAPI2(teamID);

                            returnTeams(
                                inputNameRef.current.value, 
                                teamID, 
                                data.tournament_id
                            );

                            handleVisibility(buttonID);
                        } catch (error) {
                            console.log("Error saving team:", error.response?.data ?? error);
                        }
                    };

                    saveteam();

                }
                //Felmedelande om angiven spelare redan existerar
                else {
                    setErrorTextSpelare("Spelaren är redan angiven");
                }
            }
            else{
                setErrorTextSpelare("Namn måste vara minst tre tecken!");
            }


        }
        //Felmedelande om spelarnamn är tomt
        else {
            setErrorTextSpelare("Måste ange spelare vid namn!");
        }

        //.blur tar bort fokus på knappen
        buttonRef.current.blur();
    }
    //#endregion

    const removeteam = (event) => {
        event.preventDefault()
        console.log("Remove team...")
        handleVisibility(buttonID);
    }

    return (
        <form action="" className="form-group ">
            <div className="d-flex flex-column">
                
                <div className="row">
                    <div className="col-12 col-md-8">
                        <div className="form-floating">
                            <input type="text" name="Name" className="form-control " id="Name" placeholder="Namm" ref={inputNameRef} />
                            <label htmlFor="Name">Namn</label>
                        </div>
                    </div>
                    <div className="col-12 col-md-4 mt-2 mt-md-0 d-flex gap-2">
                        <input type="submit" value="Add" className="btn button-color-main flex-fill" onClick={handleClick} ref={buttonRef} />
                        <input type="submit" value="Remove" className="btn button-color-secondary flex-fill" onClick={removeteam} ref={removeteamRef} />
                    </div>
                </div>
            </div>
        </form>
    )
}

//Validerar mina props
AddteamForm.propTypes = {
    handleVisibility : PropTypes.func.isRequired,
    buttonID : PropTypes.string.isRequired,
    returnTeams : PropTypes.func.isRequired,
    teams : PropTypes.array.isRequired,
    tournamentid : PropTypes.number.isRequired,
    setErrorTextSpelare : PropTypes.func.isRequired
}

export default AddteamForm;