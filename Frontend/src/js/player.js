//#region klass för spelare
class Player {

    //Konstruktor för att skapa objekt av en spelare
    constructor(player_id, name, tournament_team_id, points, games, goalDif, matches, sport) {
        this.player_id = player_id,
        this.name = name;
        this.tournament_team_id = tournament_team_id,
        this.points = points;
        this.games = games;
        this.goalDif = goalDif;
        this.matches = matches;
        this.sport = sport;
    }

    //Get för spelarnamn
    getName() {
        return this.name;
    }

    //Funktion för att öka poäng vid vinst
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

        console.log("Sport:", this.sport)



        if(this.sport == "Fotboll" || this.sport == "Ishockey" || this.sport == "Innebandy"){
            return new Player(
            this.player_id,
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
            return new Player(
            this.player_id,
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
            return new Player(
            this.player_id,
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

    //Funktion för att öka poäng vid oavgjort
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
            return new Player(
            this.player_id,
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
            return new Player(
            this.player_id,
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

    //Funktion för att öka poängen vid vinst i sudden eller på straffar i Innebandy eller Hockey
    incrementPointSuddenWin(){
        return new Player(
            this.player_id,
            this.name,
            this.tournament_team_id,
            this.points + 2,
            this.games,
            this.goalDif,
            this.matches,
            this.sport
        );
    }

    //Funktion för att öka poängen vid förlust i sudden eller på straffar i Innebandy eller Hockey
    incrementPointSuddenDefete(){
        return new Player(
            this.player_id,
            this.name,
            this.tournament_team_id,
            this.points + 1,
            this.games,
            this.goalDif,
            this.matches,
            this.sport
        );
    }

    //Funktion för att hämta poäng
    getPoints() {
        return this.points;
    }

    //Funktion som plussar på målskillnaden
    addGoalDif(goalDif) {
        return new Player(
            this.player_id,
            this.name,
            this.tournament_team_id,
            this.points,
            this.games,
            this.goalDif + goalDif,
            this.matches,
            this.sport
        );

    }

    //Funktion som ökar målskillnaden
    reduceGoalDif(goalDif) {
        return new Player(
            this.player_id,
            this.name,
            this.tournament_team_id,
            this.points,
            this.games,
            this.goalDif - goalDif,
            this.matches,
            this.sport
        );
    }

    //Funktion som hämtar målskillnaden
    getGoalDif() {
        return this.goalDif;
    }

    //Funktion som lägger till en ny match 
    addMatch(newMatch){
        return new Player(
            this.player_id,
            this.name,
            this.tournament_team_id,
            this.points,
            this.games + 1,
            this.goalDif,
            [...this.matches, newMatch],
            this.sport
    );
}

    //Funktion som hämtar spelade matcher
    getMatches(){
        return this.matches;
    }
}
//#endregion

export default Player
