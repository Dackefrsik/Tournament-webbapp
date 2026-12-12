import PropTypes from "prop-types";
import {useRef, useState } from "react";
import AddSportsToModal from "./AddSportsToModal";
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL;
import tournament from "../../js/tournament";
/**
 * Funktion som skapar en modal med funktionalitete
 * Den tar emot funktionen returnTournament för att kunna
 * returnera den nya funktionen
 */
function CreateTornamentModalBody({ returnTournament }) {

    //#region useRefs
    //useRef som tar emot värden för antalet spelare och matcher
    const tournamentNameRef = useRef(null);
    const antalMatcherRef = useRef(null);
    const buttonSubmit = useRef(null);
    const modalRef = useRef(null);
    const changeSportRef = useRef(null);
    const start_date = useRef(null);
    const end_date = useRef(null);

    //#region useStates
    const[errorTextSport, setErrorTextSport] = useState("")

    const[errorTextName, setErrorTextName] = useState("");

    const[errorTextMatcher, setErrorTextMatcher] = useState(""); 

    const[errorTextStartDate, setErrorTextStartDate] = useState("")

    const[errorTextEndDate, setErrorTextEndDate] = useState("")

    //#endregion

    //#region funktion som sparas i createTornamennt 
    const createTornement = async () => {

        resetError();
        //Tar emot värden för spelare och matcher
        const tournamentName = tournamentNameRef.current.value;
        const antalMatcher = Number(antalMatcherRef.current.value);
        const sport = changeSportRef.current.value;

        //Kollar om turneringen har ett namn
        if(sport !== "default"){
            if(tournamentName.trim()){
                //Kollar om antal matcher är fler än noll
                if (Number.isInteger(antalMatcher) && antalMatcher > 0) {
                    //Kollar om det finns ett datum då turnerningen ska starta
                    if(start_date.current.value){
                        //Kollar om det finns ett datum då turneringen ska avslutas
                        if(end_date.current.value){
                            //Skapar en ny funktion utifrån konstrunktorn i klassen tournament
                            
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
                                    newTournament = new tournament(
                                        response.data.tournament_id,
                                        sport,
                                        tournamentName,
                                        antalMatcher,
                                        response.data.start_date,
                                        response.data.end_date
                                    );
                                    console.log("ID: ", response.data.tournament_id)
                                    if (newTournament === null) {
                                        return;
                                    }
                                } catch (error){
                                    console.log("Error posting to tournaments:", error)
                                }
                                };
                                await fetchAPI()

                            //Tömmer input fälten i modalen 
                            tournamentNameRef.current.value = "";
                            antalMatcherRef.current.value = "";
                            start_date.current.value = "";
                            end_date.current.value = "";

                            //Returnerar den nya turneringen
                            returnTournament(newTournament);

                            //Gömmer modalen
                            closeModal()
                        }
                        else{
                            setErrorTextEndDate("Måste ange ett slut datum")
                        }

                    
                    }
                    else{
                        setErrorTextStartDate("Måste ange ett start datum")
                    }
                    
                }
                //Sätter error på antal matcher
                else{
                    setErrorTextMatcher("Måste ange minst 1 match!")
                }
            }
            //Sätter error på antal spelare
            else{
                setErrorTextName("Måste ange ett namn");
            }
        }
        else{
            setErrorTextSport("Måste välja en sport");
        }
    }
    //#endregion

    //#region funktion för att återställa errors '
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

    function closeModal(){
        const modal = window.bootstrap.Modal.getInstance(modalRef.current);

        if(modal){
            modal.hide();
        }
    }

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
                                            <label htmlFor="selectTeam">Välj sport</label>
                                            <p className="text-Error">{errorTextSport}</p>
                                        </div>
                                        <select name="selectTeam" id="selectTeam" className="form-select" ref={changeSportRef}>
                                            <option disabled selected value="default">Välj sport</option>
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
                                            <label htmlFor="antalMatcher">Antal Matcher</label>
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
                        {/*Knappen som returnerar den skapade funktionen till navbar modulen*/}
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
}

//Validerar mina props
CreateTornamentModalBody.propTypes = {
    returnTournament : PropTypes.func.isRequired,
}

export default CreateTornamentModalBody;