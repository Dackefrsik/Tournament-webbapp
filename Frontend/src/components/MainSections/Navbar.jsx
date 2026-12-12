import CreateTornamentModal from "../ModalBodys/CreateTornamenModal";
import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;
import Player from '../../js/player'


//Funktion för navbar, den tar emot funktionen som skickas till den som props
function Navbar({setTournament, clear, role, setLoggedIn, isLoggedIn, setMatches, setTeams, setShowTable, setPlayers}) {

    const navigation = useNavigate();
    //#region useStates
    const [tournament, setCurrentTournament] = useState(null);
    const [existingTournaments, setExistingTournaments] = useState([])
    const [torunamentOptions, setTournamentOptions] = useState([])

    //#endregion

    useEffect(() => {
        createTournamentOptions()
    },[])

    //#region Funktion för att kunna spara den skapade turneringen 
    function returnTournament(newTournament) {
        //Returnerar turneringen 
        setTournament(newTournament);
        setCurrentTournament(newTournament);

        //setAntalMatcher(newTournament.antalMatcher * newTournament.antalDeltagare);

        console.log("Antalet matcher", newTournament.antalMatcher);
    }
    //#endregion

    function logout(){
        navigation("/")
        setLoggedIn(false)
    }

    async function createTournamentOptions(){

        const response = await axios.get(`${API_URL}/api/data`)
        setExistingTournaments(response.data.tournaments)

        const options = [<option value="" disabled selected key="default">Välj befintlig turnering</option>]

        response.data.tournaments.map(tournament => {

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const startDate = new Date(tournament.Start_date);
            startDate.setHours(0, 0, 0, 0);

            const endDate = new Date(tournament.End_date);
            endDate.setHours(0, 0, 0, 0);

            if((startDate <= today && endDate >= today) || startDate >= today){
                options.push(
                <option 
                    value={tournament.Tournament_id}
                    key={tournament.Tournament_id}>
                    {tournament.Name}
                </option>
                )

                setTournamentOptions(options)
            }
        })
    }

    function selectTournament(tournamentId){

        const selectedTournament = existingTournaments.find(
            tournament => tournament.Tournament_id === Number(tournamentId)
        )

        if(!selectedTournament) return;

        const newTournament = {
            tournament_id: selectedTournament.Tournament_id,
            sport: selectedTournament.Sport_id,
            antalMatcher: selectedTournament.Matches_per_team,
            start_date: selectedTournament.Start_date,
            end_date: selectedTournament.End_date
        }

        setTournament(newTournament)
        setCurrentTournament(newTournament)
        tournamentInformation(newTournament)
    }

    async function tournamentInformation(newTournament) {

        const response = await axios.get(`${API_URL}/api/tournament_teams/${newTournament.tournament_id}`)

        console.log(response.data)

        setShowTable(response.data.teams.length > 0)

        const teams = response.data.teams
        const matches = response.data.matches

        console.log("Vald turnerign:", tournament)

        const existingPlayers = teams.map(team => 
            new Player(
                team.Team_id,
                team.Name,
                team.Tournament_team_id,
                0,
                0,
                0,
                [],
                newTournament.sport
            )
        )

        const calculatedPlayers = calculateStandings(existingPlayers, matches)

        setPlayers(calculatedPlayers)
        setMatches(matches)
        setTeams(teams)
    }

    function onClear(){
        setTournamentOptions()
        createTournamentOptions()
    }

    // Function for calculating current standings to generet a correct tabel
    function calculateStandings(teams, matches){

        console.log(teams)
        console.log(matches)

        matches.forEach(match => {

            const homeIndex = teams.findIndex(
                team => team.tournament_team_id === match.Home_tournament_team_id
            )

            const awayIndex = teams.findIndex(
                team => team.tournament_team_id == match.Away_tournament_team_id 
            )

            if(homeIndex === -1 || awayIndex === -1) {
                return;
            } 


            let homePlayer = teams[homeIndex]
            let awayPlayer = teams[awayIndex]
            
            homePlayer = homePlayer.addGoalDif(match.Home_goals - match.Away_goals)
            awayPlayer = awayPlayer.addGoalDif(match.Away_goals - match.Home_goals)

            if(match.Home_goals > match.Away_goals){
                homePlayer = homePlayer.incrementPoint()
            }
            else if(match.Away_goals > match.Home_goals){
                awayPlayer = awayPlayer.incrementPoint()
            }
            else {
                homePlayer = homePlayer.incrementPointDraw()
                awayPlayer = awayPlayer.incrementPointDraw()
            }

            homePlayer = homePlayer.addMatch(match)
            awayPlayer = awayPlayer.addMatch(match)

            teams[homeIndex] = homePlayer
            teams[awayIndex] = awayPlayer
        })

        return teams
    }

    return (
        <>
            <div className="sticky-top w-100">
                <nav className="navbar navbar-expand-lg w-100">
                    <div className="container-fluid">
                        <button className="navbar-toggler ms-auto me-2 button-color-nav" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse ms-3" id="navbarNav">
                            <ul className="navbar-nav w-100 d-flex justify-content-between align-items-center">
                                
                                {role == "user" && (
                                    <>
                                        {/*Visar kanppen när det inte finns en skapad turnering*/
                                        (tournament == null) &&
                                        <li className="nav-item mt-2 me-1 ms-1 d-flex justify-content-end d-md-block">
                                            <div id="createTournament" type="button" className="btn button-color-nav navbar-control py-1" data-bs-toggle="modal" data-bs-target="#ModalCreateTournament">Create new tournament</div>
                                        </li>}
                                        {/*Visas först när alla spelare är angivna*/
                                        (tournament != null) &&
                                        <li className="navbar-item mt-2 me-1 ms-1 d-flex justify-content-end d-md-block">
                                            <div className="btn button-color-nav navbar-control py-1"  type="button" onClick={() =>{ clear(); setCurrentTournament(null); onClear()}}>Clear tournament</div>
                                        </li>}

                                        <li className="navbar-item mt-2 me-1 ms-1 d-flex justify-content-end d-md-block">
                                            <select name="selectTournament" id="selectTournament" className="rounded-2 navbar-control py-1" value={tournament?.tournament_id ?? ""} onChange={(e) => selectTournament(e.target.value)}>
                                                {torunamentOptions}
                                            </select>
                                        </li>
                                
                                    </>
                                )}
                                {isLoggedIn &&                           
                                    <li className="navbar-item mt-2 me-1 ms-auto d-flex justify-content-end d-md-block">
                                        <div className="btn button-color-nav navbar-control py-1" type="button" onClick={logout}>Logg out</div>
                                    </li>
                                }
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
            {/*Kallar på CreateTornamentModalBody när användaren klickar på knappen Create tournament
            tar emot funktionen returnTornament för att kunna returnera resultatet från modalen */}
            <CreateTornamentModal returnTournament={returnTournament}/>
        </>
    );
}

//Validerar mina props
Navbar.propTypes = {
    setTournament : PropTypes.func,
    clear : PropTypes.func,
    role : PropTypes.string.isRequired,
    setLoggedIn : PropTypes.string.isRequired,
    isLoggedIn : PropTypes.bool.isRequired,
    setMatches : PropTypes.func,
    setTeams : PropTypes.func,
    setShowTable : PropTypes.func,
    setPlayers : PropTypes.func
}

export default Navbar;