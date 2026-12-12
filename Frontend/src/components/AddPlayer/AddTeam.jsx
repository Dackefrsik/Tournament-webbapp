import { useState } from "react";
import AddPlayerForm from "./AddPlayerForm";
import PropTypes from "prop-types";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;


function AddPlayer({returnTeams, teams, tournamentid, setShowTable}) {

    // Håller reda på vilka spelarformulär som visas
    const [playerForms, setPlayerForms] = useState([]);

    const [buttonVisibilitie, setButtonVisibilitie] = useState(true)

    const[errorMessage, setErrorMessage] = useState(null)

    const [errorTextSpelare, setErrorTextSpelare] = useState(null);

    // Lägger till ett nytt spelarformulär
    function addNewPlayer() {

        setPlayerForms(prev => [
            ...prev,
            {
                id: crypto.randomUUID(),
                number: prev.length + 1,
                visible: true
            }
        ]);
    }

    // Döljer formuläret när spelaren har lagts till
    function handleVisibility(id) {

        setPlayerForms(prev =>
            prev.map(player =>
                player.id === id
                    ? { ...player, visible: false }
                    : player
            )
        );
    }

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
                

            } catch (error){
                console.log("Error creating table:", error)
            }
            setButtonVisibilitie(false)
            setErrorMessage(null)
        }
        else{
            setErrorMessage("Add at least two teams!")

        }
        
    }            

    return (
        <div>
            <div className="player-buttons mt-2">
                <div className={buttonVisibilitie ? "d-flex justify-content-end align-items-center" : "d-none"}>
                    <div className=" d-flex justify-content-end d-md-block">
                        <p className="text-Error mb-0 me-3">{errorMessage}</p>
                    </div>
                    <button
                        type="button"
                        className="btn button-color-secondary mt-2 me-md-2"
                        onClick={addNewPlayer}
                    >
                        New player
                    </button>
                    <button
                        type="button"
                        className="btn button-color-main mt-2"
                        onClick={showInitialTable}
                        >
                        Done    
                    </button>                   
                </div>
                
            </div>

            {playerForms.map(player => (

                player.visible && (

                    <div
                        className="p-2 rounded-3 add-player-card"
                        key={player.id}
                    >
                        <div className="d-flex align-item-center mt-2 ms-2">
                            <h3 className="add-player-header">
                                Player {player.number}
                            </h3>
                                {/*Skriver ut errortext*/}
                                <p className="mt-2 ps-3 text-Error mb-0"> {errorTextSpelare} </p>
                            
                        </div>
                        

                        <AddPlayerForm
                            handleVisibility={() => handleVisibility(player.id)}
                            buttonID={player.id}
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
}

AddPlayer.propTypes = {
    returnTeams: PropTypes.func.isRequired,
    teams: PropTypes.arrayOf(PropTypes.object),
    tournamentid : PropTypes.number.isRequired,
    setShowTable : PropTypes.func.isRequired
};

export default AddPlayer;