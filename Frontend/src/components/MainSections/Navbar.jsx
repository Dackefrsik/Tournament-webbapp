import CreateTornamentModal from "../ModalBodys/CreateTornamenModal";
import { useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

//Funktion för navbar, den tar emot funktionen som skickas till den som props
function Navbar({ setTournament, clear, role, setLoggedIn, isLoggedIn}) {

    const navigation = useNavigate();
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

    function logout(){
        navigation("/")
        setLoggedIn(false)
    }

    return (
        <>
            <div className="sticky-top w-100">
                <nav className="navbar navbar-expand-lg w-100">
                    <div className="container-fluid">
                        <button className="navbar-toggler ms-auto me-2 buttonColor" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse ms-3" id="navbarNav">
                            <ul className="navbar-nav w-100 d-flex justify-content-between">
                                
                                {role == "user" && (
                                    <>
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
                                
                                    </>
                                )}
                                {isLoggedIn &&                           
                                    <li className="navbar-item mt-2 me-1 ms-auto d-flex justify-content-end d-md-block">
                                        <div className="btn buttonColor" type="button" onClick={logout}>Logg out</div>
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
    isLoggedIn : PropTypes.bool.isRequired
}

export default Navbar;