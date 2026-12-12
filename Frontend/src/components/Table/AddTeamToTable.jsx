import PropTypes from "prop-types"
import { useState } from "react";
//Funktion som reurenerar rader för en spelare
//Tar emot index och namn 
function AddteamToTable({ i, team, isTournamentCompleted }) {

    //#region useStates för matcher och toggle 
    const[teamMatches, setMatches] = useState([]);

    const[toggle, setToggle] = useState(true);
    //#endregion

    //#region funktion för att visa alla spelade matcher
    function clickTable(){

        //Toggeln kollar om vi ska visa eller gömma matcherna som spelats
        if(toggle){

            const newMatches = [];
            
            //Bygger upp en rad för varje match
            for(let i = 0; i < team.getMatches().length; i++){

                //Kontroll ifall det är vinst eller förlust för att göra det tydligare för anväändaren 
                let color = "";
                if((team.getMatches()[i].getHome() == team.getName() && team.getMatches()[i].getHomeGoal() > team.getMatches()[i].getAwayGoal()) || team.getMatches()[i].getAway() == team.getName() && team.getMatches()[i].getAwayGoal() > team.getMatches()[i].getHomeGoal()){
                    
                    //Grön vid vinst
                    color = "#00FF00";
                }
                else{

                    //Röd vid förlust 
                    color = "#FF0000";
                }

                //Skapar en rad för nuvarande match i loopen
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

            //Kopierar tidigare matcher och sparar undan dem så att alla kan visas
            setMatches(newMatches)

            //Sätter togle för att visa matcher till false
            setToggle(false);
        }
        else{
            //Sätter togle för att visa matcher till true
            setToggle(true);

            //Tar bort matcherna
            setMatches([]);
        }   
    }
    //#endregion

    return (
        <>
            <tr key={i} className="" onClick={() => clickTable(i)}>
                { i + 1 === 1 && isTournamentCompleted() ? 
                <td className="text-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" fill="#D4AF37" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                            {/* Går inte att använda vanliga paragrapher innuti svg element */}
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
}

//Validerar mina props
AddteamToTable.propTypes = {
    i : PropTypes.number.isRequired,
    team : PropTypes.object.isRequired,
    isTournamentCompleted : PropTypes.func.isRequired
}

export default AddteamToTable