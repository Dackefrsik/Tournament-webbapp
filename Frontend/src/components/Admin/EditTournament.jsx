import PropTypes from "prop-types"
import { useRef, useState, useEffect } from "react"
import axios from "axios"
const API_URL = import.meta.env.VITE_API_URL;

function EditTournament({selectedTournament, dialogRef, setTournament}){

    // #region useRefs
    const NameRef = useRef(null)
    const matchesRef = useRef(null)
    const startDateRef = useRef(null)
    const endDateRef = useRef(null)
    // #endregion

    // #region useState
    const [nameAsterix, setNameAsterix] = useState("")
    const [matchesAsterix, setmatchesAsterix] = useState("")
    const [startDateAsterix, setstartDateAsterix] = useState("")
    const [endDateAsterix, setendDateAsterix] = useState("")
    // #endregion

    // #region useEffect setting data in form based on selected tournament 
    useEffect(() => {
        if (selectedTournament) {
            NameRef.current.value = selectedTournament.Name;

            matchesRef.current.value = selectedTournament.Matches_per_team;

            startDateRef.current.value = new Date(selectedTournament.Start_date)
                .toISOString().split("T")[0];

            endDateRef.current.value = new Date(selectedTournament.End_date)
                .toISOString().split("T")[0];

            setNameAsterix("");
            setmatchesAsterix("");
            setstartDateAsterix("");
            setendDateAsterix("");
        }
    }, [selectedTournament])
    // #endregion

    // #region functions for indicating changes
    // Name
    function nameChange(){
        if(NameRef.current.value === ""){
            setNameAsterix("")
        }
        else if(NameRef.current.value !== selectedTournament.Name){
            setNameAsterix("*")
        }
        else{
            setNameAsterix("")
        }
    }

    // matches
    function matchesChange(){
        if(matchesRef.current.value === ""){
            setmatchesAsterix("")
        }
        else if(Number(matchesRef.current.value) !== selectedTournament.Matches_per_team){
            setmatchesAsterix("*")
        }
        else if(Number(matchesRef.current.value) === selectedTournament.Matches_per_team){
            setmatchesAsterix("")
        }
    }

    // startDate
    function startDateChange(){
        const originalDate = new Date(selectedTournament.Start_date)
        .toISOString().split("T")[0]

        if(startDateRef.current.value === ""){
            setstartDateAsterix("")
        }
        else if(startDateRef.current.value !== originalDate){
            setstartDateAsterix("*")
        }
        else {
            setstartDateAsterix("")
        }
    }

    // endDate
    function endDateChange(){
        const originalDate = new Date(selectedTournament.End_date)
        .toISOString().split("T")[0]

        if(endDateRef.current.value === ""){
            setendDateAsterix("")
        }
        else if(endDateRef.current.value !== originalDate){
            setendDateAsterix("*")
        }
        else{
            setendDateAsterix("")
        }
    }
    // #endregion

    // #region updating tournament
    async function updateTournament(){

        try {
            // Calling api to update tournament
            const response = await axios.patch(`${API_URL}/api/tournament/${selectedTournament.Tournament_id}`, 
                {
                    Name : NameRef.current.value,
                    Matches_per_team : Number(matchesRef.current.value),
                    Start_date : startDateRef.current.value,
                    End_date : endDateRef.current.value,
                    Tournament_id : selectedTournament.Tournament_id
                }
            );

            // Updating the UI with the updated information
            setTournament(prevTournament => prevTournament.map(tournament =>
                tournament.Tournament_id === selectedTournament.Tournament_id
                    ? {...tournament, ...response.data.tournament}
                    : tournament
            ));
            
            // Closing the modal 
            dialogRef.current.close();
        } catch (error){
            console.log(error)
        }
    }
    // #endregion

    // #region Returning HTML from component
    return(
        <>
            <dialog className="dialog p-0 border-0 rounded-2 w-75 w-md-50" id="editTournamentDialog" aria-labelledby="exampleDialogLabel" ref={dialogRef}>
                <div className="dialog-header modal-header">
                    <h1 className="dialog-title text-white" id="exampleDialogLabel">Edit {selectedTournament?.Name}</h1>
                </div>
                <div className="dialog-body p-2">
                    <form action="post">
                        <label htmlFor="tournamentName" className="ps-2">
                            Name
                            <span className="text-Error">
                                {nameAsterix}
                            </span>
                        </label>
                        <input type="text" name="tournamentName" id="tournamentName" placeholder={selectedTournament?.Name} className="form-control" ref={NameRef} onChange={() => nameChange()}/>
                        
                        <label htmlFor="matches" className="ps-2 mt-2">
                            Matches per team
                            <span className="text-Error">
                                {matchesAsterix}
                            </span>
                        </label>
                        <input type="number" name="matches" id="matches" placeholder="" className="form-control" ref={matchesRef} onChange={() => matchesChange()} />

                        <label htmlFor="startDate" className="ps-2 mt-2">
                            Start date
                            <span className="text-Error">
                                {startDateAsterix}
                            </span>
                        </label>
                        <input type="date" name="startDate" id="startDate" className="form-control" ref={startDateRef} onChange={() => startDateChange()}/>

                        <label htmlFor="endDate" className="ps-2 mt-2">
                            End date
                            <span className="text-Error">
                                {endDateAsterix}
                            </span>
                        </label>
                        <input type="date" name="endDate" id="endDate" className="form-control" ref={endDateRef} onChange={() => endDateChange()}/>
                    
                    </form>
                </div>
                <div className="dialog-footer d-flex justify-content-end p-2 modal-border-top pe-3 pb-2 mt-2 gap-2">
                    <button type="button" className="btn button-color-secondary" data-bs-dismiss="dialog" onClick={() => {dialogRef.current.close()
                    }}>Cancel</button>
                    <button type="button" className="btn button-color-main" onClick={() => updateTournament()}>Save changes</button>
                </div>
            </dialog>
        </>
    )
    // #endregion
}

// #region propTypes validation
EditTournament.propTypes = {
    dialogRef : PropTypes.object.isRequired,
    selectedTournament : PropTypes.object.isRequired,
    setTournament : PropTypes.func.isRequired
}
// #endregion

export default EditTournament