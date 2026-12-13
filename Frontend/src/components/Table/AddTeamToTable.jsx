import PropTypes from "prop-types"
import { useState } from "react";

function AddteamToTable({ i, team, isTournamentCompleted }) {

    //#region useStates
    const[teamMatches, setMatches] = useState([]);
    const[toggle, setToggle] = useState(true);
    //#endregion

    //#region function for showing played matches for players
    function clickTable(){

        // Check if matches should be shown or hidden
        if(toggle){

            const newMatches = [];
            
            // Creating a row for eatch team
            for(let i = 0; i < team.getMatches().length; i++){

                const match = team.getMatches()[i];
                
                // Check for win or loss
                let color = "";

                //Win
                if((match.getHome() == team.getName() && match.getHomeGoal() > match.getAwayGoal()) || match.getAway() == team.getName() && match.getAwayGoal() > match.getHomeGoal()){
                    color = "#00FF00";
                }
                //Loss
                else{
                    color = "#FF0000";
                }

                //Creating a table row for curretnt match in loop
                const addMatch = 
                    <tr className="matchRowColor" key={i}>
                        <td className="text-center matchRowColor">{team.getMatches()[i].getHome()}</td>
                        <td className="text-center matchRowColor">{team.getMatches()[i].getHomeGoal()}</td>
                        <td className="text-center" style={{backgroundColor: color}}>VS</td>
                        <td className="text-center matchRowColor">{team.getMatches()[i].getAwayGoal()}</td>
                        <td className="text-center matchRowColor">{team.getMatches()[i].getAway()}</td>
                    </tr>;
                
                newMatches.push(addMatch);
            }

            //Copy matches so each can be shown at once
            setMatches(newMatches)

            // toggler for matches to false will close them next time
            setToggle(false);
        }
        else{
            // toggler for matches to true will close them next time
            setToggle(true);

            // Clearing each row of matches
            setMatches([]);
        }   
    }
    //#endregion

    //#region Returning html from component
    return (
        <>
            <tr key={i} className="" onClick={() => clickTable(i)}>
                { i + 1 === 1 && isTournamentCompleted() ? 
                <td className="text-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" fill="#D4AF37" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                            {/* Cant use paragrafs within swg elemets */}
                            <text
                                x="7.5"
                                y="10"
                                textAnchor="middle"
                                dominantBaseline="middle"
                                fontSize="10"
                                fontWeight="fw-bold"
                                fill="#0F172A"
                            >
                            1
                        </text>
                    </svg> 
                </td> : <td className="text-center ">{i + 1} </td>}
                
                <td className="text-center ">{team.name}</td>
                <td className="text-center points">{team.points}</td>
                <td className="text-center ">{team.matches.length}</td>
                <td className="text-center ">{team.goalDif}</td>    
            </tr>
            {teamMatches}
        </>
    )
    //#endregion
}

//#region propTypes validation
AddteamToTable.propTypes = {
    i : PropTypes.number.isRequired,
    team : PropTypes.object.isRequired,
    isTournamentCompleted : PropTypes.func.isRequired
}
//#endregion

export default AddteamToTable