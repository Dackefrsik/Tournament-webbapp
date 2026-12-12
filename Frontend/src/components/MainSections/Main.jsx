import AddPlayer from '../AddPlayer/AddPlayer.jsx';
import Table from '../Table/Table.jsx';
import PropTypes from 'prop-types';
import Player from '../../js/player.js'

//Funktion som hanterar applikationens body tar emto den skapade truneringen
function Main({ tournament, matches, setMatches, teams, setTeams, showTable, setShowTable}) {

    //#region Funktion som tar emot alla inmatad spelares namn
    function returnTeams(playerName, player_id, tournament_team_id) {

        let newPlayer = new Player(player_id, playerName, tournament_team_id, 0, 0, 0, [], tournament.sport);

        //Kopierar tidigare spelare och lägger till den nya
        setTeams(prevIn => [...prevIn, newPlayer]);        
    }
    //#endregion

    return (
        <>
            {/*Skriver ut komponenten för att ange deltager med namn
            En gång för varje spelare som angets när tävlingen satts upp*/ }
            {tournament != null && !showTable && (
                <AddPlayer 
                returnTeams={returnTeams} 
                teams = {teams}
                tournamentid={tournament.tournament_id} 
                setShowTable={setShowTable}/>)}

            {/*Kollar om alla spelare är inmatade och visar tabellen med spelare*/}
            {tournament != null && showTable && ( <Table matches={matches} teams={[...teams].sort((a, b) => {
                
                //Om spelarna har samma poäng så sorterar den på målskillnad
                if(b.getPoints() == a.getPoints()){
                    return b.getGoalDif() - a.getGoalDif();
                }
                else{
                    //sorterar på poäng
                    return b.getPoints() - a.getPoints();
                }

            })} setMatches={setMatches} setTeams={setTeams} tournament={tournament}/>)}

        </>

    )
}

//Validerar mina props
Main.propTypes ={
    tournament : PropTypes.object.isRequired,
    matches : PropTypes.array.isRequired,
    setMatches : PropTypes.func.isRequired,
    teams : PropTypes.array.isRequired,
    setTeams : PropTypes.func.isRequired,
    showTable : PropTypes.bool.isRequired,
    setShowTable : PropTypes.func.isRequired
}

export default Main