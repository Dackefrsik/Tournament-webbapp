import PropTypes from "prop-types"
import { useEffect, useState, useRef } from "react"
import axios from "axios"
const API_URL = import.meta.env.VITE_API_URL;

//#region klass för varje match
class match {
    constructor(tournament_id, home_id, away_id, home, away, homeGoal, awayGoal, matchDate) {
        this.tournament_id = tournament_id
        this.home_id = home_id
        this.away_id = away_id
        this.home = home;
        this.away = away;
        this.homeGoal = homeGoal;
        this.awayGoal = awayGoal;
        this.matchDate = matchDate
    }

    getHome() {
        return this.home;
    }

    getHomeGoal() {
        return this.homeGoal;
    }

    getAway() {
        return this.away;
    }

    getAwayGoal() {
        return this.awayGoal;
    }
}
//#endregion

function CreateAddResultModal({ setPlayers, players, matches, setMatches, tournament}) {

    //#region UseRefs
    //useRef för att kunna hämta värden från formuläret 
    const[selectedHomeTeam, setSelectedHoamTeam] = useState(null)
    const homeGoalRef = useRef("");
    const[selectedAwayTeam, setSelectedAwayTeam] = useState(null)
    const awayGoalRef = useRef("");
    const charedPoint = useRef("");
    const matchDateRef = useRef(null)

    //Usref för modalen 
    const modalRef = useRef("");
    //#endregion

    //#region Usestates
    //Usestate för matcher
    //const [matches, setMatch] = useState([]);

    //Usestate för att gömma modalen 
    const [modal, setModal] = useState(null);

    //Errortext match
    const [errorText, setErrorText] = useState("");
    const [errorTextHome, setErrorTextHome] = useState("");
    const [errorTextHomeGoal, setErrorTextHomeGoal] = useState("");
    const [errorTextAway, setErrorTextAway] = useState("");
    const [errorTextAwayGoal, setErrorTextAwayGoal] = useState("");
    const [errorTextMatchDate, setErrorTextMatchDate] = useState("");
    //#endregion

    //#region Useeffect som används för att komma åt referensen av modalens nuvarande instans 
    useEffect(() => {
    const element = modalRef.current;

    if (!element) return;

    const modalInstance =
        window.bootstrap.Modal.getOrCreateInstance(element);

    setModal(modalInstance);

    const handleShown = () => {
        if (charedPoint.current) {
            charedPoint.current.checked = false;
        }
    };

    element.addEventListener("shown.bs.modal", handleShown);

    return () => {
        element.removeEventListener("shown.bs.modal", handleShown);
    };

}, []);
    //#endregion

    //#region Funktion för att skapa options för varje lag
    function createOption(){
        let options = []
        options.push(<option value="" disabled selected>Välj ett lag</option>)
        players.map((player, i) => {
            options.push(
                <option value={player.name} key={i} data-player_id={player.player_id}>{player.name}</option>
            )
        })
        
        return options.map((option) => {return option})
    }
    
    //#endregion

    //#region Funktion för att registrera matcher
    async function registerMatch() {
        //Kolar om det har valts ett hemmalag
        if (selectedHomeTeam && selectedHomeTeam != "") {

            //Kollar om det angivits mål för hemalaget
            let homeGoal = Number(homeGoalRef.current.value);
            if (homeGoalRef.current.value !== "" && Number.isInteger(homeGoal) && homeGoal >= 0) {

                //Kollar om det har valts ett bortalag
                if (selectedAwayTeam && selectedAwayTeam != "") {

                    if(selectedHomeTeam !== selectedAwayTeam){
                        //Kollar om det har angivits mål för bortalaget
                        let awayGoal = Number(awayGoalRef.current.value);
                        if (awayGoalRef.current.value !== "" && Number.isInteger(awayGoal) && awayGoal >= 0) {

                            if(matchDateRef.current.value && matchDateRef.current.value != null){

                                if (matchDateRef.current.value >= tournament.start_date && matchDateRef.current.value <= tournament.end_date){
                                    //Variabel för att kolla om vald match har spelats eller ej
                                    let matchCheck = true;

                                    //Testloop som loggar i consolen om matchen redan har spelats
                                    matches.forEach(singelMatch => {
                                        if (singelMatch.getHome() == selectedHomeTeam && singelMatch.getAway() == selectedAwayTeam) {
                                            clearError();
                                            setErrorText("Matchen har redan spelats!");
                                            matchCheck = false;
                                        }
                                    })

                                    //Variabel för ny match 
                                    let newMatch;

                                    // Kollar om matchen inte har spelats
                                    if (matchCheck) {

                                        let home_id = null;
                                        let away_id = null;

                                        console.log("Playes:", players)

                                        players.map((player) => {
                                            if(player.name === selectedHomeTeam)  {
                                                home_id = player.tournament_team_id;

                                                console.log(home_id)
                                            }
                                            else if(player.name === selectedAwayTeam){
                                                away_id = player.tournament_team_id;
                                            
                                                console.log(away_id)
                                            }
                                        })

                                        console.log("Home ID:", home_id);
                                        console.log("Away ID:", away_id);

                                        //Skapar en ny match
                                        newMatch = new match(
                                            tournament,
                                            home_id,
                                            away_id,
                                            selectedHomeTeam,
                                            selectedAwayTeam,
                                            homeGoal,
                                            awayGoal,
                                            matchDateRef.current.value
                                        );
                                        
                                        await postMatch(newMatch)

                                        //Kallar på funktion för att tömma formuläret
                                        clearForm();

                                        //Setter matchen genom att kopiera de tidigare och lägga till den nya
                                        setMatches(prevMatches => [...prevMatches, newMatch]);

                                        //Går igenom alla splare
                                        setPlayers(players => players.map(player => {

                                            //Checkar om spelaren var hemma
                                            if (player.name == newMatch.getHome()) {

                                                //Kollar om det var seger
                                                if (newMatch.homeGoal > newMatch.awayGoal) {

                                                    if(charedPoint.current?.checked){
                                                        return player.incrementPointSuddenWin().addGoalDif(newMatch.homeGoal - newMatch.awayGoal).addMatch(newMatch);

                                                    }
                                                    else{
                                                        return player.incrementPoint().addGoalDif(newMatch.homeGoal - newMatch.awayGoal).addMatch(newMatch);

                                                    }
                                                }
                                                //Kollar om det var oavgjort
                                                else if (newMatch.homeGoal == newMatch.awayGoal) {
                                                    return player.incrementPointDraw().addMatch(newMatch);
                                                }
                                                //Förlust
                                                else {
                                                    if(charedPoint.current?.checked){
                                                        return player.incrementPointSuddenDefete().reduceGoalDif(newMatch.awayGoal - newMatch.homeGoal).addMatch(newMatch);

                                                    }
                                                    else{
                                                        return player.reduceGoalDif(newMatch.awayGoal - newMatch.homeGoal).addMatch(newMatch);
                                                    }
                                                }
                                            }
                                            //Kollar om spearen var borta
                                            else if (player.name == newMatch.getAway()) {
                                                //Kollar om det var förlust
                                                if (newMatch.homeGoal > newMatch.awayGoal) {
                                                    modal.hide();

                                                    if(charedPoint.current?.checked){
                                                        return player.incrementPointSuddenDefete().reduceGoalDif(newMatch.homeGoal - newMatch.awayGoal).addMatch(newMatch);
                                                    }
                                                    else{
                                                        return player.reduceGoalDif(newMatch.homeGoal - newMatch.awayGoal).addMatch(newMatch);
                                                    }
                                                }
                                                //Kollar om det var oavgjort
                                                else if (newMatch.homeGoal == newMatch.awayGoal) {
                                                    modal.hide();
                                                    return player.incrementPointDraw().addMatch(newMatch);
                                                }
                                                //Seger
                                                else {
                                                    modal.hide();
                                                    
                                                    if(charedPoint.current?.checked){
                                                        return player.incrementPointSuddenWin().addGoalDif(newMatch.awayGoal - newMatch.homeGoal).addMatch(newMatch);
                                                    }
                                                    else{
                                                        return player.incrementPoint().addGoalDif(newMatch.awayGoal - newMatch.homeGoal).addMatch(newMatch);
                                                    }
                                                }
                                            }
                                            modal.hide();
                                            return player
                                        }
                                        )
                                        )
                                    }
                                }
                                clearError();
                                setErrorTextMatchDate("Matchen måste spelas när turneringen pågår!")
                                
                            }
                            else{
                                clearError();
                                setErrorTextMatchDate("Det behöver anges en matchdag!")
                            }
                            
                        }
                        //Visar fel för bortamål
                        else {
                            clearError();
                            setErrorTextAwayGoal("Bortamål måste anges och vara minst 0!");
                        }
                    }
                    else{
                        clearError();
                        setErrorTextHome("Ett lag kan inte möta sig själv!")
                    }
                }
                //Visar fel för bortnamn
                else {
                    clearError();
                    setErrorTextAway("Måste välja en spelare!");
                }
            }
            //Visar fel för hemmamål
            else {
                clearError();
                setErrorTextHomeGoal("Hemmamål måste anges och vara minst 0!");
            }
        }
        else {
            clearError();
            setErrorTextHome("Måste välja en spelare!")
        }
    }
    //#endregion

    //#region Funtkion för att städa formuläret
    function clearForm() {

        clearError();

        //Tömmer inputfälten i modalen 
        setSelectedHoamTeam(null)
        setSelectedAwayTeam(null)
        homeGoalRef.current.value = "";
        awayGoalRef.current.value = "";
        matchDateRef.current.value = "";

        modal.hide();
    }

    function clearError() {
        //Tar bort errotexten
        setErrorText("");
        setErrorTextAway("");
        setErrorTextAwayGoal("");
        setErrorTextHome("");
        setErrorTextHomeGoal("");
        setErrorTextMatchDate("");
    }
    //#endregion

    async function postMatch(newMatch) {

        console.log(newMatch)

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

    return (
        <div className="modal fade" id="ModalAddResult" tabIndex="-1" aria-hidden="true" ref={modalRef}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5 text-white" id="exampleModalLabel">Add resault</h1>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                        <div>
                            <form action="" className="form-group">
                                <div className="d-flex flex-column">
                                    {/*Skriver ut errortext*/}
                                    <p className="textError"> {errorTextHome} </p>
                                    <div className="form-floating">
                                        <select 
                                            name="Home" 
                                            className="mb-2 form-control" 
                                            id="antalDeltagare" 
                                            onChange={(e) => setSelectedHoamTeam(e.target.value)}>
                                            {createOption()}
                                        </select>
                                            
                                        <label htmlFor="Home">Hemma</label>
                                    </div>
                                    {/*Skriver ut errortext*/}
                                    <p className="textError"> {errorTextHomeGoal} </p>
                                    <div className="form-floating">
                                        <input type="number" name="HomeGoal" className="mb-2 form-control" id="antalMatcher" min="0" ref={homeGoalRef} />
                                        <label htmlFor="HomeGoal">Antal mål hemma</label>
                                    </div>
                                    {/*Skriver ut errortext*/}
                                    <p className="textError"> {errorTextAway} </p>
                                    <div className="form-floating">
                                        <select 
                                            name="Away" 
                                            className="mb-2 form-control" 
                                            id="antalDeltagare" 
                                            onChange={(e) => setSelectedAwayTeam(e.target.value)}>
                                            {createOption()}
                                        </select>
                                        <label htmlFor="antalDeltagare">Borta</label>
                                    </div>
                                    {/*Skriver ut errortext*/}
                                    <p className="textError"> {errorTextAwayGoal} </p>
                                    <div className="form-floating">
                                        <input type="number" name="AwayGoal" className="form-control" id="antalMatcher" min="0" ref={awayGoalRef} />
                                        <label htmlFor="AwayGoal">Antal mål borta</label>
                                    </div>
                                    
                                    {(tournament != null && (tournament.sport == "Ishockey" || tournament.sport == "Innebandy")) && 
                                    <div className="btn-toolbar mt-3" role="toolbar" aria-label="Basic checkbox toggle button group">
                                        <input type="checkbox" name="point" id="Sudden" className="btn-check" autoComplete="off" ref={charedPoint} value={false}/>
                                        <label htmlFor="Sudden" className="btn btn-outline-primary">Sudden death/ penalties</label>
                                    </div>}
                                    
                                    <p className="textError">{errorTextMatchDate}</p>
                                    <div className="form-floating">
                                        <input type="date" name="MatchDate" className="form-control" id="matchDate" placeholder="Select match date" ref={matchDateRef}/>
                                        <label htmlFor="MatchDate">Ange match datum</label>
                                    </div>

                                </div>
                            </form>
                        </div>
                        {/*Skriver ut errortext*/}
                        <p className="textError"> {errorText} </p>
                    </div>
                    <div className="modal-footer">
                        {/*Knappen som returnerar den skapade funktionen till navbar modulen*/}
                        <button 
                            type="button" 
                            className="btn btn-outline-secondary" 
                            onClick={() => clearForm()}
                            >
                                Cancel
                        </button>
                        
                        <button 
                            type="button"
                            className="btn btn-success"
                            onClick={() => registerMatch()}
                            >
                                Save result
                        </button>                        
                    </div>
                </div>
            </div>
        </div>
    )
}

//Validerar mina props
CreateAddResultModal.propTypes = {
    setPlayers : PropTypes.func.isRequired,
    players : PropTypes.array.isRequired,
    matches : PropTypes.array.isRequired,
    setMatches : PropTypes.func.isRequired,
    tournament : PropTypes.any.isRequired
}

export default CreateAddResultModal;