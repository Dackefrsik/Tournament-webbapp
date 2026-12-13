import { useState } from 'react';
import Navbar from './Navbar'
import Main from './Main';
import LogginModal from '../ModalBodys/LogginModal';

function Boddy() {

  //#region useStates
  // Latest created tournament
  const [tournament, setTournament] = useState(null);

  const [teams, setTeams] = useState([])
  
  // Played matches
  const [matches, setMatches] = useState([]);

  // Table visibilitie
  const[showTable, setShowTable] = useState(false)

  const [isLoggedin, setLoggedin] = useState(false);
  //#endregion

  //#region Function that removes current tournament from UI and resetting application 
  function clearTournament(){

    // Clearing states
    setTournament(null);
    setTeams([]);
    setMatches([]);
    setShowTable(false);
  }
  //#endregion

  //#region Returning components to create the DOM
  return (
    <>
      
      {/*Navbar*/}
      <Navbar 
        setTournament={setTournament}  
        clear={clearTournament} 
        role={"user"} 
        setLoggedIn={setLoggedin} 
        isLoggedIn={isLoggedin} 
        setMatches={setMatches} 
        setTeams={setTeams} 
        setShowTable={setShowTable}
      />


      {/*Main is shown if their is an existing tournament*/
      tournament != null && 
        <Main 
          tournament={tournament} 
          matches={matches} 
          tournamentSport={tournament.sport} 
          setMatches={setMatches} 
          teams={teams} 
          setTeams={setTeams} 
          showTable={showTable} 
          setShowTable={setShowTable}
        />}
      
      {/*Login form*/
      !isLoggedin && 
          <LogginModal setLoggedin={setLoggedin} title={"Log in"}/>
      }
    </>
  )
  //#endregion
}

export default Boddy  
