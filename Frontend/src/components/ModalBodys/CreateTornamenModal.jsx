import PropTypes from "prop-types";
import {useRef, useState } from "react";
import AddSportsToModal from "./AddSportsToModal";
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL;
import tournament from "../../js/tournament";

function CreateTornamentModalBody({ returnTournament, modalRef }) {

    //#region useRefs
    const tournamentNameRef = useRef(null);
    const antalMatcherRef = useRef(null);
    const buttonSubmit = useRef(null);
    const changeSportRef = useRef(null);
    const start_date = useRef(null);
    const end_date = useRef(null);
    //#endregion

    //#region useStates
    const[errorTextSport, setErrorTextSport] = useState("")
    const[errorTextName, setErrorTextName] = useState("");
    const[errorTextMatcher, setErrorTextMatcher] = useState(""); 
    const[errorTextStartDate, setErrorTextStartDate] = useState("")
    const[errorTextEndDate, setErrorTextEndDate] = useState("")
    //#endregion

    //#region function for saving tournament in database
    const createTornement = async () => {

        resetError();
        
        //Tournament information
        const tournamentName = tournamentNameRef.current.value;
        const antalMatcher = Number(antalMatcherRef.current.value);
        const sport = changeSportRef.current.value;

        // Check for a name
        if(sport !== "default"){
            if(tournamentName.trim()){
                // Checl that games are at least 1
                if (Number.isInteger(antalMatcher) && antalMatcher > 0) {
                    // checking for start date
                    if(start_date.current.value){
                        // cheking for end date
                        if(end_date.current.value){

                            // Creating a new tournament and posting it to the backen API
                            let newTournament = null;
                            const fetchAPI = async() => {
                                try {
                                    const response = await axios.post(`${API_URL}/api/create_tournament`,
                                        {
                                            sport_id: Number(changeSportRef.current.value),
                                            name: tournamentNameRef.current.value,
                                            matches_per_team: Number(antalMatcherRef.current.value),
                                            start_date: start_date.current.value,
                                            end_date: end_date.current.value
                                        }
                                    )
                                    // New tournament object
                                    newTournament = new tournament(
                                        response.data.tournament_id,
                                        sport,
                                        tournamentName,
                                        antalMatcher,
                                        response.data.start_date,
                                        response.data.end_date
                                    );
                                    if (newTournament === null) {
                                        return;
                                    }
                                } 
                                catch (error){
                                    console.log("Error posting to tournaments:", error)
                                }
                                };
                                await fetchAPI()

                            // Return the new modal 
                            returnTournament(newTournament);
                            resetForm();

                        }
                        // Error text end date
                        else{
                            setErrorTextEndDate("Enter a end date")
                        }           
                    }
                    // Error text start date
                    else{
                        setErrorTextStartDate("Enter a start date")
                    }
                }
                // Error text matches
                else{
                    setErrorTextMatcher("Teams must play at least one game")
                }
            }
            // Error text name
            else{
                setErrorTextName("Tournmanet must have a name");
            }
        }
        // Error text sport
        else{
            setErrorTextSport("Must chose a sport");
        }
    }
    //#endregion

    //#region function to reset form and close modal
    function resetForm() {
        resetError();

        tournamentNameRef.current.value = "";
        antalMatcherRef.current.value = "";
        start_date.current.value = "";
        end_date.current.value = "";

        closeModal();
    }

    function resetError(){
        setErrorTextSport("");
        setErrorTextMatcher("");
        setErrorTextName("");
        setErrorTextEndDate("");
        setErrorTextStartDate("");
    }
    //#endregion 

    //#region function for closing modal
    function closeModal(){
        modalRef.current.close()
    }
    //#endregion
    
    //#region Returning HTML form component
    return (
        <div className="modal fade" id="ModalCreateTournament" tabIndex="-1" aria-hidden="true" ref={modalRef}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title text-white" id="exampleModalLabel">Create tornament</h1>
                    </div>
                    <div className="modal-body">
                        <div>
                            <form action="" className="form-group">
                                
                                <div className="d-flex flex-column">
                                    <div className="form-floating">
                                        <div className="d-flex">
                                            <label htmlFor="selectTeam">Chose sport</label>
                                            <p className="text-Error">{errorTextSport}</p>
                                        </div>
                                        <select name="selectTeam" id="selectTeam" className="form-select" ref={changeSportRef}>
                                            <option disabled selected value="default">Chose sport</option>
                                            <AddSportsToModal/>
                                        </select>
                                    </div>
                                    <div className="form-floating">
                                        <div className="d-flex">
                                            <label htmlFor="tournamentName">Name</label>
                                            <p className="text-Error"> {errorTextName} </p>
                                        </div>
                                        <input type="text" name="tournamentName" className="mb-2 form-control" id="tournamentName" placeholder="Name of tournament" ref={tournamentNameRef} />
                                    </div>
                                    <div className="form-floating">
                                        <div className="d-flex">
                                            <label htmlFor="antalMatcher">Total games per team</label>
                                            <p className="text-Error"> {errorTextMatcher} </p>
                                        </div>
                                        <input type="number" name="antalMatcher" className="mb-2 form-control" id="antalMatcher" placeholder="Antal matcher" min="1" ref={antalMatcherRef}/>
                                        
                                    </div>
                                    
                                    <div className="form-floating">
                                        <div className="d-flex">
                                            <label htmlFor="startDate">Start date</label>
                                            <p className="text-Error">{errorTextStartDate}</p>
                                        </div>
                                        <input type="date" name="starDate" className="mb-2 form-control" id="startDate" placeholder="Select start date" ref={start_date}/>
                                    </div>
                                    
                                    <div className="form-floating">
                                        <div className="d-flex">
                                            <label htmlFor="endDate">End date</label>
                                            <p className="text-Error">{errorTextEndDate}</p>
                                        </div>
                                        <input type="date" name="endDate" className="form-control" id="endDate" placeholder="Select end date" ref={end_date}/>

                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="modal-footer modal-border-top">
                        <button 
                            type="button" 
                            className="btn button-color-secondary" 
                            onClick={() => resetForm()}>
                                Cancel
                        </button>
                        <button 
                            type="button" 
                            className="btn button-color-main"  
                            onClick={() => createTornement()} 
                            ref={buttonSubmit}>
                                Create tournament
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
    //#endregion
}

//#region propTypes validation
CreateTornamentModalBody.propTypes = {
    returnTournament : PropTypes.func.isRequired,
    modalRef : PropTypes.object.isRequired
}
//#endregion

export default CreateTornamentModalBody;