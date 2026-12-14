import CreateTornamentModal from "../ModalBodys/CreateTornamenModal";
import { useEffect, useState, useRef } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;
import Team from '../../js/team.js'

function Navbar({setTournament, clear, role, setLogedIn, isLogedIn, setMatches, setTeams, setShowTable}){
    

    console.log("Role:", role);
console.log("Logged in:", isLogedIn);
    // useNavigation for redirecting user based on user role
    const navigation = useNavigate();
    
    const dialogRef = useRef()

    //#region useStates
    const [tournament, setCurrentTournament] = useState(null);
    const [existingTournaments, setExistingTournaments] = useState([])
    const [torunamentOptions, setTournamentOptions] = useState([])
    //#endregion

    //#region useEffect that runs function for creating options for selecting existing tournaments 
    useEffect(() => {
        createTournamentOptions()
    },[])
    //#endregion

    //#region function for saving and returning a new tournaments
    function returnTournament(newTournament) {   
        setTournament(newTournament);
        setCurrentTournament(newTournament);
    }
    //#endregion

    //#region log out and redirect user
    function logout(){
        navigation("/")
        setLogedIn(false)
    }
    //#endregion

    //#region Function for creating options for selectin an existing tournament
    async function createTournamentOptions(){

        //Colecting data from database
        const response = await axios.get(`${API_URL}/api/data`)
        console.log("API response:", response.data);
        setExistingTournaments(response.data.tournaments)

        const options = [<option value="" disabled key="default">Chose an existing tournament</option>]

        // Creating each option
        response.data.tournaments.map(tournament => {

            // Filter out tournaments that have ended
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
    //#endregion

    //#region Function for selecting a tournament
    function selectTournament(tournamentId){

        //Checkingn if their is a selected tournament
        const selectedTournament = existingTournaments.find(
            tournament => tournament.Tournament_id === Number(tournamentId)
        )

        if(!selectedTournament) return;

        //Creating a new tournament based on information from the selected on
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
    //#endregion

    //#region Function for gathering infomrations avout the teams in the tournament
    async function tournamentInformation(newTournament) {

        // Calling the backend API
        const response = await axios.get(`${API_URL}/api/tournament_teams/${newTournament.tournament_id}`)

        setShowTable(response.data.teams.length >= 2)

        const teams = response.data.teams
        const matches = response.data.matches

        // Creating teams based on teams beling to selected tournament
        const existingTeams = teams.map(team => 
            new Team(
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

        //  Calculating teamStandings to get an accurate table based on previous matches
        const calculatedTeams = calculateStandings(existingTeams, matches)
        
        // Saving tournament information
        setMatches(matches)
        setTeams(calculatedTeams)
    }
    //#endregion

    //#region Function reset list of tournaments to set default option
    function onClear(){
        setTournamentOptions()
        createTournamentOptions()
    }
    //#endregion

    //#regioon Function for calculating current standings to generet a correct tabel
    function calculateStandings(teams, matches){

        // Going throuch each match 
        matches.forEach(match => {

            // Checking if teams matches home or away teams for the current match
            const homeIndex = teams.findIndex(
                team => team.tournament_team_id === match.Home_tournament_team_id
            )

            const awayIndex = teams.findIndex(
                team => team.tournament_team_id == match.Away_tournament_team_id 
            )

            if(homeIndex === -1 || awayIndex === -1) {
                return;
            } 

            // Retreriving relevent ionformation for the table
            let homeTeam = teams[homeIndex]
            let awayTeam = teams[awayIndex]
            
            // Goaldifference
            homeTeam = homeTeam.addGoalDif(match.Home_goals - match.Away_goals)
            awayTeam = awayTeam.addGoalDif(match.Away_goals - match.Home_goals)

            // Points
            if(match.Home_goals > match.Away_goals){
                homeTeam = homeTeam.incrementPoint()
            }
            else if(match.Away_goals > match.Home_goals){
                awayTeam = awayTeam.incrementPoint()
            }
            else {

                console.log("Draw:", homeTeam.name, awayTeam.name);

                console.log("Before:", homeTeam.points, awayTeam.points);

                homeTeam = homeTeam.incrementPointDraw()
                awayTeam = awayTeam.incrementPointDraw()

                console.log("After:", homeTeam.points, awayTeam.points);

            }

            // Updating playd matches for team
            homeTeam = homeTeam.addMatch(match)
            awayTeam = awayTeam.addMatch(match)

            // Setting the updated team
            teams[homeIndex] = homeTeam
            teams[awayIndex] = awayTeam
        })
        return teams
    }
    //#endregion

    //#region Returning HTML from component
    return (
        <>
            <div className="sticky-top w-100">
                <nav className="navbar navbar-expand-lg w-100" data-bs-theme="dark">
                    <div className="container-fluid">
                        <button className="navbar-toggler ms-auto me-2 button-color-nav" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse ms-3" id="navbarNav">
                            <ul className="navbar-nav w-100 d-flex justify-content-between">
                                {role == "user" && (
                                    <>
                                        {/*Showing button if the tournament don't exist*/
                                        (tournament == null) &&
                                        <li className="nav-item mt-2 me-1 ms-auto ms-lg-1 d-flex justify-content-end d-md-block">
                                            <div id="createTournament" type="button" className="btn button-color-nav navbar-control py-1" onClick={() => dialogRef.current.showModal()}>Create new tournament</div>
                                        </li>}
                                        {/*Showing button when tournament exists*/
                                        (tournament != null) &&
                                        <li className="navbar-item mt-2 me-1 ms-auto ms-lg-1 d-flex justify-content-end d-md-block">
                                            <div className="btn button-color-nav navbar-control py-1"  type="button" onClick={() =>{ clear(); setCurrentTournament(null); onClear()}}>Clear tournament</div>
                                        </li>}

                                        <li className="navbar-item mt-2 me-1 ms-auto ms-lg-1 d-flex justify-content-end d-md-block">
                                            <select name="selectTournament" id="selectTournament" className="rounded-2 navbar-control py-1 tournament-select" value={tournament?.tournament_id ?? ""} onChange={(e) => selectTournament(e.target.value)}>
                                                {torunamentOptions}
                                            </select>
                                        </li>
                                
                                    </>
                                )}
                                {/*Button for log out */
                                isLogedIn &&                           
                                    <li className="navbar-item mt-2 me-1 ms-auto d-flex justify-content-end d-md-block">
                                        <div className="btn button-color-nav navbar-control py-1" type="button" onClick={logout}>Log out</div>
                                    </li>
                                }
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
            {/* Running the CreateTornamentModalBody component when the user presses the "Create tournament" button
            uses the function returnTornament to return a new tournament from the modal*/}
            <CreateTornamentModal returnTournament={returnTournament} modalRef={dialogRef}/>
        </>
    );
    //#endregion
}

//#region propType validation
Navbar.propTypes = {
    setTournament : PropTypes.func,
    clear : PropTypes.func,
    role : PropTypes.string.isRequired,
    setLogedIn : PropTypes.func.isRequired,
    isLogedIn : PropTypes.bool.isRequired,
    setMatches : PropTypes.func,
    setTeams : PropTypes.func,
    setShowTable : PropTypes.func
}
//#endregion

export default Navbar;