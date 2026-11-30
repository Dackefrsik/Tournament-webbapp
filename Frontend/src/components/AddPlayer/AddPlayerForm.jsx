import PropTypes from "prop-types";
import { useRef, useState } from "react";
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL;

/*Funktion som tar emot funktion för att ändra synlighet 
och id vär at veta vilken div vars synlighet ska ändras*/
function AddPlayerForm({ handleVisibility, buttonID, returnPlayer, players, tournamentid }) {

    //Sätter en referens på ett element istället 
    // för att använda quewrySelect
    const inputNameRef = useRef(null);
    const buttonRef = useRef(null);
    const removePlayerRef = useRef(null);

    const [errorTextSpelare, setErrorTextSpelare] = useState("");

    //#region Funktion för att kolla om angiven spelare existerar för att undvika duplicerade namn
    function playerExist(playerName) {
        return players.some(player => player.name == playerName);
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
                if (!playerExist(inputNameRef.current.value.trim())) {
                    
                    console.log("Tournamentid: ", tournamentid)

                    const fetchAPI = async () => {
                        const response = await axios.post(
                            `${API_URL}/api/add_player`,
                            {
                                name: inputNameRef.current.value
                            }
                        );

                        return response.data.player_id;
                    };

                    const fetchAPI2 = async (playerID) => {
                        const response2 = await axios.post(
                            `${API_URL}/api/tournament_teams`,
                            {
                                tournament_id: tournamentid,
                                team_id: playerID
                            }
                        );

                        return response2.data
                    };

                    const savePlayer = async () => {
                        try {
                            // Väntar på att laget skapas
                            const playerID = await fetchAPI();

                            console.log("Player ID:", playerID);

                            // Skickar lagets ID till nästa funktion
                            const data = await fetchAPI2(playerID);

                            returnPlayer(
                                inputNameRef.current.value, 
                                playerID, 
                                data.tournament_id
                            );

                            handleVisibility(buttonID);
                        } catch (error) {
                            console.log("Error saving player:", error.response?.data ?? error);
                        }
                    };

                    savePlayer();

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

    const removePlayer = (event) => {
        event.preventDefault()
        console.log("Remove player...")
        handleVisibility(buttonID);
    }

    return (
        <form action="" className="form-group " >
            <div className="d-flex flex-column">
                <div className="row">
                    {/*Skriver ut errortext*/}
                    <p className="p-3 textError"> {errorTextSpelare} </p>
                </div>
                <div className="row">
                    <div className="col">

                        <div className="form-floating">
                            <input type="text" name="Name" className=" form-control" id="Name" placeholder="Namm" ref={inputNameRef} />
                            <label htmlFor="Name">Namn</label>
                        </div>
                    </div>
                    <div className="col-auto d-flex gap-2">
                        <input type="submit" value="Add" className="btn btn-success flex-fill" onClick={handleClick} ref={buttonRef} />
                        <input type="submit" value="Remove" className="btn btn-outline-danger flex-fill" onClick={removePlayer} ref={removePlayerRef} />
                    </div>
                </div>
            </div>
        </form>
    )
}

//Validerar mina props
AddPlayerForm.propTypes = {
    handleVisibility: PropTypes.func.isRequired,
    buttonID: PropTypes.string.isRequired,
    returnPlayer: PropTypes.func.isRequired,
    players: PropTypes.array.isRequired,
    tournamentid : PropTypes.any.isRequired
}

export default AddPlayerForm;