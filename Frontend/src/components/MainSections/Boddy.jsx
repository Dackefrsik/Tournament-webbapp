import { useState } from 'react';
import Navbar from './Navbar'
import Main from './Main';
import LogginModal from '../ModalBodys/LogginModal';

function Boddy() {

  //#region useState
  //useState för att kunna hämta den skapade tävlingen 
  const [tournament, setTournament] = useState(null);

  const [tournamentId, setTournamentId] = useState(null);

  //useState för spelare
  const [players, setPlayers] = useState([]);

  //useState för matcher
  const [matches, setMatch] = useState([]);

  const [isLoggedin, setLoggedin] = useState(false);
  //#endregion

  //#region Funktion som hämntar den skapade turneringen 
  function getTournament(currentTournament) {

    //Sätter det inkommande värdet i Tornament i useState
    setTournament(currentTournament);

  }
  //#endregion

  //#region Funktion för att tömma nuvarande turnering och börja om
  function clearTournament(){

    console.log("Running function clear")
    //Tömmer turnings och spelarobjeklt
    setTournament(null);
    setPlayers([]);
    setMatch([]);
  }
  //#endregion

  //Returnerar alla kmomponenter som ska ingå i vår DOM
  return (
    <>
      
      {/*Komponent för navbar som returnerar parametrarna för trävlingen*/}
      <Navbar setTournament={getTournament} players={players} setPlayers={setPlayers} clear={clearTournament} setTournamentId={setTournamentId} isLoggedin={isLoggedin} setLoggedin={setLoggedin} />
      {tournament != null && <Main tournament={tournament} setPlayers={setPlayers} players={players} matches={matches} tournamentSport={tournament.sport} tournamentId={tournamentId} setMatches={setMatch}/>}
      
      { !isLoggedin && 
          <LogginModal setLoggedin={setLoggedin}/>
      }
    </>
  )
}

export default Boddy  
