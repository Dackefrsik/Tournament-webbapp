import PropTypes from "prop-types"
import { useEffect, useState, useRef } from "react"
import axios from "axios"
const API_URL = import.meta.env.VITE_API_URL;
import match from "../../js/matchs";

function CreateAddResultModal({ setPlayers, players, matches, setMatches, tournament}) {

    //#region UseRefs
    //useRef för att kunna hämta värden från formuläret 
    const homeTeamRef = useRef(null)
    const homeGoalRef = useRef(null);
    const awayTeamRef = useRef(null)
    const awayGoalRef = useRef(null);
    const charedPoint = useRef(null);
    const matchDateRef = useRef(null)

    //Usref för modalen 
    const modalRef = useRef(null);
    //#endregion

    //#region Usestates
    //Usestate för matcher
    //const [matches, setMatch] = useState([]);

    //Errortext match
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

        const handleHidden = () => {
            clearForm();
        };

        element.addEventListener("hidden.bs.modal", handleHidden)

        return () => {
            element.removeEventListener("hidden.bs.modal", handleHidden);
        };

    }, []);
    //#endregion

    //#region Funktion för att skapa options för varje lag
    function createOption(){
        let options = []
        options.push(<option value="" disabled>Välj ett lag</option>)
        players.map((player) => {
            options.push(
                <option value={player.name} key={player.tournament_team_id} data-player_id={player.player_id}>{player.name}</option>
            )
        })
        
        return options.map((option) => {return option})
    }
    
    //#endregion

    //#region Funktion för att registrera matcher
    async function registerMatch() {

        const selectedHomeTeam = homeTeamRef.current.value;
        const selectedAwayTeam = awayTeamRef.current.value;
        const isSuddenDeath = charedPoint.current?.checked ?? false;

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

                                const matchDate = new Date(matchDateRef.current.value);
                                const startDate = new Date(tournament.start_date);
                                const endDate = new Date(tournament.end_date);

                                if (matchDate >= startDate && matchDate <= endDate) {
                                    //Variabel för att kolla om vald match har spelats eller ej

                                    //Variabel för ny match 
                                    let newMatch;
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

                                    console.log("Tournament ID:", tournament.tournament_id);

                                    // Kollar om matchen inte har spelats
                                    const matchExists = matches.some(singleMatch =>
                                            singleMatch.Home_tournament_team_id === home_id &&
                                            singleMatch.Away_tournament_team_id === away_id
                                        );

                                    if (matchExists) {
                                        clearError();
                                        setErrorTextHome("Matchen har redan spelats!");
                                        return;
                                    }
                                    
                                    //Skapar en ny match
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
                                        console.error("Kunde inte spara matchen:", error);
                                        setErrorTextHome("Resultatet kunde inte sparas!");
                                        return;
                                    }

                                    //Kallar på funktion för att stänga formuläret
                                    closeModal();

                                    //Setter matchen genom att kopiera de tidigare och lägga till den nya
                                    setMatches(prevMatches => [...prevMatches, newMatch]);

                                    //Går igenom alla splare
                                    setPlayers(players => players.map(player => {

                                        //Checkar om spelaren var hemma
                                        if (player.name == newMatch.getHome()) {

                                            //Kollar om det var seger
                                            if (newMatch.homeGoal > newMatch.awayGoal) {

                                                if(isSuddenDeath){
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
                                                if(isSuddenDeath){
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

                                                if(isSuddenDeath){
                                                    return player.incrementPointSuddenDefete().reduceGoalDif(newMatch.homeGoal - newMatch.awayGoal).addMatch(newMatch);
                                                }
                                                else{
                                                    return player.reduceGoalDif(newMatch.homeGoal - newMatch.awayGoal).addMatch(newMatch);
                                                }
                                            }
                                            //Kollar om det var oavgjort
                                            else if (newMatch.homeGoal == newMatch.awayGoal) {
                                                return player.incrementPointDraw().addMatch(newMatch);
                                            }
                                            //Seger
                                            else {
                                            if(isSuddenDeath){
                                                    return player.incrementPointSuddenWin().addGoalDif(newMatch.awayGoal - newMatch.homeGoal).addMatch(newMatch);
                                                }
                                                else{
                                                    return player.incrementPoint().addGoalDif(newMatch.awayGoal - newMatch.homeGoal).addMatch(newMatch);
                                                }
                                            }
                                        }
                                        return player
                                    }
                                    )
                                    )
                                }
                                else {
                                    clearError();
                                    setErrorTextMatchDate("Matchen måste spelas när turneringen pågår!")
                                }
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
        homeTeamRef.current.value = "";
        awayTeamRef.current.value = "";
        homeGoalRef.current.value = "";
        awayGoalRef.current.value = "";
        matchDateRef.current.value = "";

        if(charedPoint.current) {
            charedPoint.current.checked = false;
        }
    }

    function clearError() {
        //Tar bort errotexten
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

    function closeModal(){
        const modalInstance = 
            window.bootstrap.Modal.getInstance(modalRef.current);

            modalInstance?.hide()
    }

    return (
        <div className="modal fade" id="ModalAddResult" tabIndex="-1" aria-hidden="true" ref={modalRef}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title text-white" id="exampleModalLabel">Add resault</h1>
                    </div>
                    <div className="modal-body">
                        <div>
                            <form action="" className="form-group">
                                <div className="d-flex flex-column">
                                    <div className="form-floating">
                                        <div className="d-flex">
                                            <label htmlFor="Home">Hemma</label>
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
                                            <label htmlFor="HomeGoal">Antal mål hemma</label>
                                            <p className="text-Error"> {errorTextHomeGoal} </p>
                                        </div>
                                        <input type="number" name="HomeGoal" className="mb-2 form-control" id="antalMatcher" min="0" ref={homeGoalRef} />
                                    </div>
                                    <div className="form-floating">
                                        <div className="d-flex">
                                            <label htmlFor="antalDeltagare">Borta</label>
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
                                            <label htmlFor="AwayGoal">Antal mål borta</label>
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
                                        <p className="text-Error">{errorTextMatchDate}</p>
                                        <label htmlFor="MatchDate">Ange match datum</label>
                                    </div>
                                        <input type="date" name="MatchDate" className="form-control" id="matchDate" placeholder="Select match date" ref={matchDateRef}/>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="modal-footer modal-border-top">
                        {/*Knappen som returnerar den skapade funktionen till navbar modulen*/}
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