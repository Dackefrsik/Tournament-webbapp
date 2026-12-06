
import Navbar from "../MainSections/Navbar";
import Users from "./Users";
import Stats from "./stats";
import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;
import axios from "axios"
import Tournaments from "./Tournaments";


function Admin(){

    const [isLoggedin, setLoggedin] = useState(true)

    const[users, setUsers] = useState([])
    const[matches, setMatches] = useState([])
    const[tournaments, setTournaments] = useState([])

    useEffect(() => {
        getUsers()
        getData()
    }, [])

    async function getUsers(){
        const respons = await axios.get(`${API_URL}/api/users`)

        setUsers(respons.data)
    }

    async function getData() {

        const respnse = await axios.get(`${API_URL}/api/data`)

        setMatches(respnse.data.matches)
        setTournaments(respnse.data.tournaments)
        
    }

    return(
        <>
            <Navbar role={"admin"} setLoggedIn={setLoggedin} isLoggedIn={isLoggedin}/>
            <div className="container mt-5">
                <Stats users={users} matches={matches} tournaments={tournaments}/>
                <Users users={users} setUsers={setUsers}/>
                <Tournaments tournaments={tournaments} setTournament={setTournaments}/> 
                
            </div>

        </>
    );
}

export default Admin;
