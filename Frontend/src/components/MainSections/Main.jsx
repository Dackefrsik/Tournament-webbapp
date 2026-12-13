import AddTeam from '../AddTeam/AddTeam.jsx';
import Table from '../Table/Table.jsx';
import PropTypes from 'prop-types';
import Team from '../../js/team.js'

//Main function for managing the application body
function Main({ tournament, matches, setMatches, teams, setTeams, showTable, setShowTable}) {

    //#region Function that collect each teams names
    function returnTeams(TeamName, Team_id, tournament_team_id) {

        //Creating a new team
        let newTeam = new Team(Team_id, TeamName, tournament_team_id, 0, 0, 0, [], tournament.sport);

        //Copies existing players and adds the new one
        setTeams(prevIn => [...prevIn, newTeam]);        
    }
    //#endregion

    //#region Returning HTML form Component
    return (
        <>
            
            {// Running component for adding teams if tournament exists but their is no table to show
            tournament != null && !showTable && (
                <AddTeam 
                returnTeams={returnTeams} 
                teams = {teams}
                tournamentid={tournament.tournament_id} 
                setShowTable={setShowTable}/>)}

            
            {// Showing table when all teams are entered
            tournament != null && showTable && ( <Table matches={matches} teams={[...teams].sort((a, b) => {
                
                //Sort teams on goaldifference if they got the same points
                if(b.getPoints() == a.getPoints()){
                    return b.getGoalDif() - a.getGoalDif();
                }
                //Sort teams based on points
                else{
                    return b.getPoints() - a.getPoints();
                }

            })} setMatches={setMatches} setTeams={setTeams} tournament={tournament}/>)}
        </>
    )
    //#endregion
}

//#region propType validation
Main.propTypes ={
    tournament : PropTypes.object.isRequired,
    matches : PropTypes.array.isRequired,
    setMatches : PropTypes.func.isRequired,
    teams : PropTypes.array.isRequired,
    setTeams : PropTypes.func.isRequired,
    showTable : PropTypes.bool.isRequired,
    setShowTable : PropTypes.func.isRequired
}
//#endregion

export default Main