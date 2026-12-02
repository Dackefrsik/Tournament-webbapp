import PropTypes from "prop-types"
import { useRef, useState } from "react"



function EditTournament({selectedTournament, dialogRef}){
    const NameRef = useRef()
    const matchesRef = useRef()
    const startDateRef = useRef()
    const endDateRef = useRef()

    const [nameAsterix, setNameAsterix] = useState("")
    const [matchesAsterix, setmatchesAsterix] = useState("")
    const [startDateAsterix, setstartDateAsterix] = useState("")
    const [endDateAsterix, setendDateAsterix] = useState("")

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

    function clearModal(){
        NameRef.current.value = ""
        setNameAsterix("")
        matchesRef.current.value = ""
        setmatchesAsterix("")
        startDateRef.current.value = ""
        setstartDateAsterix("")
        endDateRef.current.value = ""
        setendDateAsterix("")
    }

    return(
        <>
            <dialog className="dialog p-0 border-0 rounded-2 w-50" id="editUserDialog" aria-labelledby="exampleDialogLabel" ref={dialogRef}>
                <div className="dialog-header bg-primary w-100">
                    <h1 className="dialog-title text-white p-2" id="exampleDialogLabel">Edit {selectedTournament?.Username}</h1>
                </div>
                <div className="dialog-body p-2">
                    <form action="post">
                        <label htmlFor="username" className="ps-2">
                            Name
                            <span className="text-danger">
                                {nameAsterix}
                            </span>
                        </label>
                        <input type="text" name="username" id="username" placeholder={selectedTournament?.Username} className="form-control" ref={NameRef} onChange={() => nameChange()}/>
                        
                        <label htmlFor="matches" className="ps-2 mt-2">
                            Matches per team
                            <span className="text-danger">
                                {matchesAsterix}
                            </span>
                        </label>
                        <input type="number" name="matches" id="matches" placeholder="" className="form-control" ref={matchesRef} onChange={() => matchesChange()} />

                        <label htmlFor="startDate" className="ps-2 nt-2">
                            Start date
                            <span className="text-danger">
                                {startDateAsterix}
                            </span>
                        </label>
                        <input type="date" name="startDate" id="startDate" className="form-control" ref={startDateRef} onChange={() => startDateChange()}/>

                        <label htmlFor="endDate" className="ps-2 mt-2">
                            End date
                            <span className="text-danger">
                                {endDateAsterix}
                            </span>
                        </label>
                        <input type="date" name="endDate" id="endDate" className="form-control" ref={endDateRef} onChange={() => endDateChange()}/>
                    
                    </form>
                </div>
                <div className="dialog-footer d-flex justify-content-end p-2 border-top border-dark">
                    <button type="button" className="btn btn-outline-secondary ms-2" data-bs-dismiss="dialog" onClick={() => {dialogRef.current.close()
                        clearModal()
                    }}>Cancel</button>
                    <button type="button" className="btn btn-success ms-1 me-2" onClick={() => clearModal()}>Save changes</button>
                </div>
            </dialog>
        </>
    )
}

EditTournament.propTypes = {
    dialogRef : PropTypes.any.isRequired,
    selectedTournament : PropTypes.any.isRequired
}

export default EditTournament