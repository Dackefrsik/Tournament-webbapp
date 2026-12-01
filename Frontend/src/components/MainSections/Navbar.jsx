import CreateTornamentModal from "../ModalBodys/CreateTornamenModal";
import { useState } from "react";
import PropTypes from "prop-types";

//Funktion för navbar, den tar emot funktionen som skickas till den som props
function Navbar({ setTournament, clear, setTournamentId, isLoggedin, setLoggedin}) {

    //#region useStates
    const [tournament, setCurrentTournament] = useState(null);
    //#endregion

    //#region Funktion för att kunna spara den skapade turneringen 
    function returnTournament(newTournament) {
        //Returnerar turneringen 
        setTournament(newTournament);
        setCurrentTournament(newTournament);

        //setAntalMatcher(newTournament.antalMatcher * newTournament.antalDeltagare);

        console.log("Antalet matcher", newTournament.antalMatcher);
    }
    //#endregion

    return (
        <>
            <div className="sticky-top">
                <nav className="navbar navbar-expand-lg">
                    <button className="navbar-toggler ms-auto me-2 buttonColor" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse ms-3" id="navbarNav">
                        <ul className="navbar-nav">
                            {/*Visar kanppen när det inte finns en skapad turnering*/
                            (tournament == null) &&
                            <li className="nav-item mt-2 me-1 ms-1 d-flex justify-content-end d-md-block">
                                <div id="createTournament" type="button" className="btn buttonColor" data-bs-toggle="modal" data-bs-target="#ModalCreateTournament">Create new tournament</div>
                            </li>}
                            {/*Visas först när alla spelare är angivna*/
                            (tournament != null) &&
                            <li className="navbar-item mt-2 me-1 ms-1 d-flex justify-content-end d-md-block">
                                <div className="btn buttonColor" type="button" onClick={() =>{ clear(); setCurrentTournament(null)}}>Clear tournament</div>
                            </li>}
                            {
                            (isLoggedin) &&
                            <li className="navbar-item mt-2 me-1 ms-1 d-flex justify-content-end d-md-block">
                                <div className="btn buttonColor" type="button" onClick={() => setLoggedin(!isLoggedin)}>Logg out</div>
                            </li>
                            }
                        </ul>
                    </div>
                </nav>
            </div>
            {/*Kallar på CreateTornamentModalBody när användaren klickar på knappen Create tournament
            tar emot funktionen returnTornament för att kunna returnera resultatet från modalen */}
            <CreateTornamentModal returnTournament={returnTournament} setTournamentId={setTournamentId} />
        </>
    );
}

//Validerar mina props
Navbar.propTypes = {
    setTournament : PropTypes.func.isRequired,
    clear : PropTypes.func.isRequired,
    setTournamentId : PropTypes.func.isRequired,
    isLoggedin : PropTypes.bool.isRequired,
    setLoggedin : PropTypes.func.isRequired
}

export default Navbar;