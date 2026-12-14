import PropTypes from "prop-types"
import { useState, useRef } from "react"
import axios from "axios"
const API_URL = import.meta.env.VITE_API_URL;
import match from "../../js/matchs";

function CreateAddResultModal({ setTeams, teams, setMatches, tournament, modalRef}) {

    //#region useRefs
    const homeTeamRef = useRef(null)
    const homeGoalRef = useRef(null);
    const awayTeamRef = useRef(null)
    const awayGoalRef = useRef(null);
    const charedPoint = useRef(null);
    const matchDateRef = useRef(null)
    //#endregion 

    //#region Usestates
    //Errortext match
    const [errorTextHome, setErrorTextHome] = useState("");
    const [errorTextHomeGoal, setErrorTextHomeGoal] = useState("");
    const [errorTextAway, setErrorTextAway] = useState("");
    const [errorTextAwayGoal, setErrorTextAwayGoal] = useState("");
    const [errorTextMatchDate, setErrorTextMatchDate] = useState("");
    //#endregion

    //#region Function that creats options for chosing a team
    function createOption(){
        let options = []
        options.push(<option key="default" value="" disabled>Chose a team</option>)
        teams.forEach(Team => {
            options.push(
                <option 
                    value={Team.name} 
                    key={Team.tournament_team_id} 
                    disabled={Team.matches.length >= tournament.antalMatcher}
                    >{Team.name}</option>
            )
        })
        
        return options;
    }
    //#endregion

    //#region Function for register matches
    async function registerMatch() {

        const selectedHomeTeam = homeTeamRef.current.value;
        const selectedAwayTeam = awayTeamRef.current.value;
        const isSuddenDeath = charedPoint.current?.checked ?? false;

        //Check if theire is a chosen home team
        if (selectedHomeTeam && selectedHomeTeam != "") {

            //Check if there is imputed goals for the home team
            let homeGoal = Number(homeGoalRef.current.value);
            if (homeGoalRef.current.value !== "" && Number.isInteger(homeGoal) && homeGoal >= 0) {

                //Check if their is a chosen away team
                if (selectedAwayTeam && selectedAwayTeam != "") {

                    // Check that a team dosen't go a match against itself
                    if(selectedHomeTeam !== selectedAwayTeam){

                        //Check if there is imputed goals for the away team
                        let awayGoal = Number(awayGoalRef.current.value);
                        if (awayGoalRef.current.value !== "" && Number.isInteger(awayGoal) && awayGoal >= 0) {

                            //Check for an imputed matche date
                            if(matchDateRef.current.value && matchDateRef.current.value != null){

                                // Creating matching date objects based on the given data
                                const matchDate = new Date(matchDateRef.current.value);
                                const startDate = new Date(tournament.start_date);
                                const endDate = new Date(tournament.end_date);

                                //Check if match is played during the tournament
                                if (matchDate >= startDate && matchDate <= endDate) {
                                    //Variabels for a new match
                                    let newMatch;
                                    let home_id = null;
                                    let away_id = null;

                                    // Going through each team and see if they play the match
                                    teams.map((Team) => {
                                        if(Team.name === selectedHomeTeam)  {
                                            home_id = Team.tournament_team_id;

                                            console.log(home_id)
                                        }
                                        else if(Team.name === selectedAwayTeam){
                                            away_id = Team.tournament_team_id;
                                        
                                            console.log(away_id)
                                        }
                                    })

                                    // Check if team played all its matches
                                    const homeTeam = teams.find(
                                        team => team.tournament_team_id === home_id
                                    );

                                    const awayTeam = teams.find(
                                        team => team.tournament_team_id === away_id
                                    );

                                    if (homeTeam.matches.length >= tournament.antalMatcher) {
                                        clearError();
                                        setErrorTextHome("The team has played all its games");
                                        return;
                                    }

                                    if (awayTeam.matches.length >= tournament.antalMatcher) {
                                        clearError();
                                        setErrorTextAway("The team has played all its games");
                                        return;
                                    }
                                    
                                    //creates a new match object
                                    newMatch = new match(
                                        tournament.tournament_id,
                                        home_id,
                                        away_id,
                                        selectedHomeTeam,
                                        selectedAwayTeam,
                                        homeGoal,
                                        awayGoal,
                                        matchDateRef.current.value
                                    );
                                    
                                    try {
                                        await postMatch(newMatch);
                                    } catch (error) {
                                        console.error("Couldn't save game", error);
                                        setErrorTextHome("Could not save the result");
                                        return;
                                    }

                                    // closing the modal
                                    closeModal();

                                    // Adding the new match to the array of matches
                                    setMatches(prevMatches => [...prevMatches, newMatch]);

                                    // Going through each team and update their infomration
                                    setTeams(teams => teams.map(Team => {

                                        // Home team
                                        if (Team.name == newMatch.getHome()) {

                                            //Checking results
                                            if (newMatch.homeGoal > newMatch.awayGoal) {

                                                if(isSuddenDeath){
                                                    return Team.incrementPointSuddenWin().addGoalDif(newMatch.homeGoal - newMatch.awayGoal).addMatch(newMatch);

                                                }
                                                else{
                                                    return Team.incrementPoint().addGoalDif(newMatch.homeGoal - newMatch.awayGoal).addMatch(newMatch);

                                                }
                                            }
                                            // Draw
                                            else if (newMatch.homeGoal == newMatch.awayGoal) {
                                                    console.log("Home draw:", Team.name);
                                                return Team.incrementPointDraw().addMatch(newMatch);
                                            }
                                            //Förlust
                                            else {
                                                if(isSuddenDeath){
                                                    return Team.incrementPointSuddenDefete().reduceGoalDif(newMatch.awayGoal - newMatch.homeGoal).addMatch(newMatch);

                                                }
                                                else{
                                                    return Team.reduceGoalDif(newMatch.awayGoal - newMatch.homeGoal).addMatch(newMatch);
                                                }
                                            }
                                        }
                                        // Away team
                                        else if (Team.name == newMatch.getAway()) {
                                            // loss
                                            if (newMatch.homeGoal > newMatch.awayGoal) {

                                                if(isSuddenDeath){
                                                    return Team.incrementPointSuddenDefete().reduceGoalDif(newMatch.homeGoal - newMatch.awayGoal).addMatch(newMatch);
                                                }
                                                else{
                                                    return Team.reduceGoalDif(newMatch.homeGoal - newMatch.awayGoal).addMatch(newMatch);
                                                }
                                            }
                                            // Draw
                                            else if (newMatch.homeGoal == newMatch.awayGoal) {
                                                    console.log("Away draw:", Team.name);

                                                return Team.incrementPointDraw().addMatch(newMatch);
                                            }
                                            // Victory
                                            else {
                                                if(isSuddenDeath){
                                                    return Team.incrementPointSuddenWin().addGoalDif(newMatch.awayGoal - newMatch.homeGoal).addMatch(newMatch);
                                                }
                                                else{
                                                    return Team.incrementPoint().addGoalDif(newMatch.awayGoal - newMatch.homeGoal).addMatch(newMatch);
                                                }
                                            }
                                        }
                                        return Team
                                    }
                                    )
                                    )
                                }
                                // Error game played 
                                else {
                                    clearError();
                                    setErrorTextMatchDate("The match has to be played during the tournament")
                                }
                            }
                            // Error enter a matchday
                            else{
                                clearError();
                                setErrorTextMatchDate("You need to enter a matchday")
                            }  
                        }
                        // Error enter away teams goals
                        else {
                            clearError();
                            setErrorTextAwayGoal("Enter the away teams goals");
                        }
                    }
                    // Error can't play against itself
                    else{
                        clearError();
                        setErrorTextHome("A team can't play against itself")
                    }
                }
                // Error chose away team
                else {
                    clearError();
                    setErrorTextAway("You must chose an away team");
                }
            }
            // Error home goals
            else {
                clearError();
                setErrorTextHomeGoal("Enter the home teams goals");
            }
        }
        // Error choese home team
        else {
            clearError();
            setErrorTextHome("You must chose a home team")
        }
    }
    //#endregion

    //#region Function for reseting form
    function clearForm() {

        clearError();

        homeTeamRef.current.value = "";
        awayTeamRef.current.value = "";
        homeGoalRef.current.value = "";
        awayGoalRef.current.value = "";
        matchDateRef.current.value = "";

        if(charedPoint.current) {
            charedPoint.current.checked = false;
        }
    }
    //#endregion

    //#region Function for clearing form
    function clearError() {
        //Tar bort errotexten
        setErrorTextAway("");
        setErrorTextAwayGoal("");
        setErrorTextHome("");
        setErrorTextHomeGoal("");
        setErrorTextMatchDate("");
    }
    //#endregion

    //#region Fucntion for posting a game
    async function postMatch(newMatch) {

        const respons = await axios.post(`${API_URL}/api/addResult`,
            {
                tournament_id: newMatch.tournament_id,
                home_tournament_id: newMatch.home_id,
                away_tournament_id: newMatch.away_id,
                home_goals: newMatch.homeGoal,
                away_goals: newMatch.awayGoal,
                status: "Played",
                match_date: newMatch.matchDate
            }
        )

        return respons.data
    }
    //#endregion

    //#region Function for closing modal
    function closeModal(){
        modalRef.current.close();
    }
    //#endregion

    //#region Returning HTML from component
    return (
        <dialog
                className="dialog p-0 border-0 rounded-2 w-50"
                id="ModalAddResult"
                ref={modalRef}
                onClose={clearForm}
            >
            <div className="modal-header">
                <h1 className="modal-title text-white" id="exampleModalLabel">Add resault</h1>
            </div>
            <div className="modal-body ps-3 pe-3">
                <div>
                    <form action="" className="form-group">
                        <div className="d-flex flex-column">
                            <div className="form-floating">
                                <div className="d-flex">
                                    <label htmlFor="Home">Home team</label>
                                    <p className="text-Error"> {errorTextHome} </p>
                                </div> 
                                <select 
                                    name="Home" 
                                    className="form-select" 
                                    id="antalDeltagare" 
                                    ref={homeTeamRef}
                                    defaultValue="">
                                    {createOption()}
                                </select>
                            </div>
                            <div className="form-floating">
                                <div className="d-flex">
                                    <label htmlFor="HomeGoal">Home goals</label>
                                    <p className="text-Error"> {errorTextHomeGoal} </p>
                                </div>
                                <input type="number" name="HomeGoal" className="mb-2 form-control" id="antalMatcher" min="0" ref={homeGoalRef} />
                            </div>
                            <div className="form-floating">
                                <div className="d-flex">
                                    <label htmlFor="antalDeltagare">Away team</label>
                                    <p className="text-Error"> {errorTextAway} </p>
                                </div>
                                <select 
                                    name="Away" 
                                    className="form-select" 
                                    id="antalDeltagare" 
                                    ref={awayTeamRef}
                                    defaultValue="">
                                    {createOption()}
                                </select>
                            </div>
                            <div className="form-floating">
                                <div className="d-flex">
                                    <label htmlFor="AwayGoal">Away goals</label>
                                    <p className="text-Error"> {errorTextAwayGoal} </p>
                                </div>
                                <input type="number" name="AwayGoal" className="form-control" id="antalMatcher" min="0" ref={awayGoalRef} />
                            </div>
                            
                            {(tournament != null && (tournament.sport == "Ishockey" || tournament.sport == "Innebandy")) && 
                            <div className="btn-toolbar mt-3" role="toolbar" aria-label="Basic checkbox toggle button group">
                                <input type="checkbox" name="point" id="Sudden" className="btn-check" autoComplete="off" ref={charedPoint} value={false}/>
                                <label htmlFor="Sudden" className="btn btn-outline-primary">Sudden death/ penalties</label>
                            </div>}
                            <div className="form-floating">
                            <div className="d-flex">
                                <label htmlFor="MatchDate">Match date</label>
                                <p className="text-Error">{errorTextMatchDate}</p>
                            </div>
                                <input type="date" name="MatchDate" className="form-control" id="matchDate" placeholder="Select match date" ref={matchDateRef}/>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
            <div className="modal-footer modal-border-top pe-3 pb-2 mt-2 gap-2">
                <button 
                    type="button" 
                    className="btn button-color-secondary" 
                    onClick={() => closeModal()}
                    >
                        Cancel
                </button>
                
                <button 
                    type="button"
                    className="btn button-color-main"
                    onClick={() => registerMatch()}
                    >
                        Save result
                </button>                        
            </div>
        </dialog>
            
    )
    //#endregion
}

//#region propTypes validation
CreateAddResultModal.propTypes = {
    setTeams : PropTypes.func.isRequired,
    teams : PropTypes.array.isRequired,
    setMatches : PropTypes.func.isRequired,
    tournament : PropTypes.object.isRequired,
    modalRef : PropTypes.object.isRequired
}
//#endregion

export default CreateAddResultModal;