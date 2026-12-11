//#region Klass med en konstruktor som skapar ett objekt av turneringen 
class tournament {

    //Konstruktor för att skapa en turnering
    constructor(tournament_id, sport, antalDeltagare, antalMatcher, start_date, end_date) {
        this.tournament_id = tournament_id,
        this.sport = sport,
        this.antalDeltagare = antalDeltagare,
        this.antalMatcher = antalMatcher,
        this.start_date = start_date,
        this.end_date = end_date
    }

}
//#endregion

export default tournament