import {useState } from 'react';
import AddPlayer from '../AddPlayer/AddPlayer.jsx';
import Table from '../Table/Table.jsx';
import PropTypes from 'prop-types';
import Player from '../../js/player.js'

//Funktion som hanterar applikationens body tar emto den skapade truneringen
function Main({ tournament, setPlayers, players, matches, setMatches, teams, showTable}) {

    const[teamNames, setTeamNames] = useState(null)

    //#region Funktion som tar emot alla inmatad spelares namn
    function returnPlayer(playerName, player_id, tournament_team_id) {

        let newPlayer = new Player(player_id, playerName, tournament_team_id, 0, 0, 0, [], tournament.sport);

        //Kopierar tidigare spelare och lägger till den nya
        setPlayers(prevIn => [...prevIn, newPlayer]);        
    }
    //#endregion

    return (
        <>
            {/*Skriver ut komponenten för att ange deltager med namn
            En gång för varje spelare som angets när tävlingen satts upp*/ }
            {tournament != null && !showTable && (
                <AddPlayer 
                returnPlayer={returnPlayer} 
                players={players} 
                tournamentid={tournament.tournament_id} 
                returnTeamNames={setTeamNames}/>)}

            {/*Kollar om alla spelare är inmatade och visar tabellen med spelare*/}
            {tournament != null && showTable && ( <Table teams={teams} matches={matches} players={[...players].sort((a, b) => {
                
                //Om spelarna har samma poäng så sorterar den på målskillnad
                if(b.getPoints() == a.getPoints()){
                    return b.getGoalDif() - a.getGoalDif();
                }
                else{
                    //sorterar på poäng
                    return b.getPoints() - a.getPoints();
                }

            })} setMatches={setMatches} tournamentid={tournament.tournament_id} setPlayers={setPlayers} tournament={tournament}/>)}

        </>

    )
}

//Validerar mina props
Main.propTypes ={
    tournament : PropTypes.object.isRequired,
    setPlayers : PropTypes.func.isRequired,
    players : PropTypes.arrayOf(
        PropTypes.object.isRequired
    ),
    matches : PropTypes.array.isRequired,
    setMatches : PropTypes.func.isRequired,
    teams : PropTypes.array.isRequired,
    showTable : PropTypes.bool.isRequired
}

export default Main