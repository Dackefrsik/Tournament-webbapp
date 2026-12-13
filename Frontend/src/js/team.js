//#region class for teams
class Team {

    //Constructor for creating a team 
    constructor(Team_id, name, tournament_team_id, points, games, goalDif, matches, sport) {
        this.Team_id = Team_id,
        this.name = name;
        this.tournament_team_id = tournament_team_id,
        this.points = points;
        this.games = games;
        this.goalDif = goalDif;
        this.matches = matches;
        this.sport = sport;
    }

    //Get for playername
    getName() {
        return this.name;
    }

    // Function for incrementing points on whin
    incrementPoint() {
        if (this.sport == 1){
            this.sport = "Fotboll"
        }
        else if (this.sport == 2) {
            this.sport = "Ishockey"
        }
        else if (this.sport == 3) {
            this.sport = "Handboll"
        }
        else if (this.sport == 4) {
            this.sport = "Innebandy"
        }
        else if (this.sport == 5) {
            this.sport = "Rugby"
        }

        if(this.sport == "Fotboll" || this.sport == "Ishockey" || this.sport == "Innebandy"){
            return new Team(
                this.Team_id,
                this.name,
                this.tournament_team_id,
                this.points + 3,
                this.games,
                this.goalDif,
                this.matches,
                this.sport
            );
        }
        else if(this.sport == "Rugby"){
            return new Team(
                this.Team_id,
                this.name,
                this.tournament_team_id,
                this.points + 4,
                this.games,
                this.goalDif,
                this.matches,
                this.sport
            );
        }
        else if(this.sport == "Handboll"){
            return new Team(
                this.Team_id,
                this.name,
                this.tournament_team_id,
                this.points + 2,
                this.games,
                this.goalDif,
                this.matches,
                this.sport
            );
        }

    }

    //Function for incrementing points on draw
    incrementPointDraw() {
        if (this.sport == 1){
            this.sport = "Fotboll"
        }
        else if (this.sport == 2) {
            this.sport = "Ishockey"
        }
        else if (this.sport == 3) {
            this.sport = "Handboll"
        }
        else if (this.sport == 4) {
            this.sport = "Innebandy"
        }
        else if (this.sport == 5) {
            this.sport = "Rugby"
        }
        
        if(this.sport == "Fotboll" || this.sport == "Handboll" || this.sport == "Innebandy" || this.sport == "Ishockey"){
            return new Team(
                this.Team_id,
                this.name,
                this.tournament_team_id,
                this.points + 1,
                this.games,
                this.goalDif,
                this.matches,
                this.sport
            );
        }
        else if(this.sport == "Rugby"){
            return new Team(
                this.Team_id,
                this.name,
                this.tournament_team_id,
                this.points + 2,
                this.games,
                this.goalDif,
                this.matches,
                this.sport
            );
        }
    }

    //Function for incrementing points when winning trhough sudden or on penalties in Floorball (Innebandy) or Ishockey
    incrementPointSuddenWin(){
        return new Team(
            this.Team_id,
            this.name,
            this.tournament_team_id,
            this.points + 2,
            this.games,
            this.goalDif,
            this.matches,
            this.sport
        );
    }

    //Function for incrementing points when loosing in sudden or through penalties in Floorball (Innebandy) or Ishockey
    incrementPointSuddenDefete(){
        return new Team(
            this.Team_id,
            this.name,
            this.tournament_team_id,
            this.points + 1,
            this.games,
            this.goalDif,
            this.matches,
            this.sport
        );
    }

    // Function for getting points
    getPoints() {
        return this.points;
    }

    //Function for increasing goaldifference
    addGoalDif(goalDif) {
        return new Team(
            this.Team_id,
            this.name,
            this.tournament_team_id,
            this.points,
            this.games,
            this.goalDif + goalDif,
            this.matches,
            this.sport
        );

    }

    //Function for reducing goaldifference
    reduceGoalDif(goalDif) {
        return new Team(
            this.Team_id,
            this.name,
            this.tournament_team_id,
            this.points,
            this.games,
            this.goalDif - goalDif,
            this.matches,
            this.sport
        );
    }

    //Function for getting goaldifference
    getGoalDif() {
        return this.goalDif;
    }

    //Function adding a new match
    addMatch(newMatch){
        return new Team(
            this.Team_id,
            this.name,
            this.tournament_team_id,
            this.points,
            this.games + 1,
            this.goalDif,
            [...this.matches, newMatch],
            this.sport
        );
    }

    //Function getting metches 
    getMatches(){
        return this.matches;
    }
}
//#endregion

export default Team
