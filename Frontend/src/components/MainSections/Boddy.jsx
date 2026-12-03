import { useState } from 'react';
import Navbar from './Navbar'
import Main from './Main';
import LogginModal from '../ModalBodys/LogginModal';

function Boddy() {

  //#region useState
  //useState för att kunna hämta den skapade tävlingen 
  const [tournament, setTournament] = useState(null);

  //useState för spelare
  const [players, setPlayers] = useState([]);

  //useState för matcher
  const [matches, setMatch] = useState([]);

  const [isLoggedin, setLoggedin] = useState(false);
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
      <Navbar setTournament={setTournament} players={players} setPlayers={setPlayers} clear={clearTournament} role={"user"} setLoggedIn={setLoggedin} isLoggedIn={isLoggedin}/>
      {tournament != null && <Main tournament={tournament} setPlayers={setPlayers} players={players} matches={matches} tournamentSport={tournament.sport} setMatches={setMatch}/>}
      
      { !isLoggedin && 
          <LogginModal setLoggedin={setLoggedin} title={"Loggin"}/>
      }
    </>
  )
}

export default Boddy  
