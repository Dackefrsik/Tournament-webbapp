import { useState } from "react";
import AddPlayerForm from "./AddPlayerForm";
import PropTypes from "prop-types";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;


function AddPlayer({returnPlayer, players, tournamentid, returnTeamNames}) {

    // Håller reda på vilka spelarformulär som visas
    const [playerForms, setPlayerForms] = useState([]);

    const [buttonVisibilitie, setButtonVisibilitie] = useState(true)

    const[errorMessage, setErrorMessage] = useState(null)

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
        console.log("Amount of players: ", players.length)
        if (players.length >= 2){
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

                returnTeamNames(teamName)
                

            } catch (error){
                console.log("Error creating table:", error)
            }
            setButtonVisibilitie(false)
            setErrorMessage(null)
        }
        else{
            setErrorMessage(
                <p className="text-danger fw-semibold">Error! Add at least two teams</p>
            )

        }
        
    }            

    return (
        <>
            <div className={buttonVisibilitie ? "d-md-block d-flex justify-content-end gap-2 me-1 ms-md-3" : "d-none"}>
                <button
                    type="button"
                    className="btn btn-primary mt-2 me-md-2"
                    onClick={addNewPlayer}
                >
                    New player
                </button>
                <button
                    type="button"
                    className="btn btn-success mt-2"
                    onClick={showInitialTable}
                    >
                    Done    
                </button>
                
            </div>
            <div className="mt-1 me-1 ms-md-2 d-flex justify-content-end d-md-block">
                {errorMessage}
            </div>

            {playerForms.map(player => (

                player.visible && (

                    <div
                        className="addPlayer p-2 m-1 rounded-3 addPlayerCard"
                        key={player.id}
                    >
                        <h3 className="mt-2 ms-2">
                            Player {player.number}
                        </h3>

                        <AddPlayerForm
                            handleVisibility={() => handleVisibility(player.id)}
                            buttonID={player.id}
                            returnPlayer={returnPlayer}
                            players={players}
                            tournamentid={tournamentid}
                        />

                    </div>
                )
            ))}
        </>
    );
}

AddPlayer.propTypes = {
    returnPlayer: PropTypes.func.isRequired,
    players: PropTypes.arrayOf(PropTypes.object),
    tournamentid : PropTypes.any.isRequired,
    returnTeamNames : PropTypes.any.isRequired
};

export default AddPlayer;