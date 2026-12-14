
import Navbar from "../MainSections/Navbar";
import Users from "./Users";
import Stats from "./stats";
import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;
import axios from "axios"
import Tournaments from "./Tournaments";

function Admin(){

    // #region userStatesa
    const[isLogedin, setLogedin] = useState(true)
    const[users, setUsers] = useState([])
    const[matches, setMatches] = useState([])
    const[tournaments, setTournaments] = useState([])
    // #endregion

    // #region useEffect for reteriving data to show in the UI
    useEffect(() => {
        setLogedin(true)
        getUsers()
        getData()
    }, [])
    // #endregion

    // #region function for getting data for users
    async function getUsers(){
        const respons = await axios.get(`${API_URL}/api/users`)

        setUsers(respons.data)
    }
    // #endregion

    // #region function for getting data about tournaments and matches
    async function getData() {
        const respnse = await axios.get(`${API_URL}/api/data`)

        setMatches(respnse.data.matches)
        setTournaments(respnse.data.tournaments)
        
    }
    // #endregion

    // #region returning HTML from component
    return(
        <>
            <Navbar role={"admin"} setLogedIn={setLogedin} isLogedIn={isLogedin}/>
            <div className="container mt-5">
                <Stats users={users} matches={matches} tournaments={tournaments}/>
                <Users users={users} setUsers={setUsers}/>
                <Tournaments tournaments={tournaments} setTournament={setTournaments}/> 
                
            </div>

        </>
    );
    // #endregion
}

export default Admin;
