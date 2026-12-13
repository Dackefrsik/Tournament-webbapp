//#region class for creating a tournament object
class tournament {

    //constructor for creating a tournament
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