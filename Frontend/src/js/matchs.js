//#region klass för varje match
class match {
    constructor(tournament_id, home_id, away_id, home, away, homeGoal, awayGoal, matchDate) {
        this.tournament_id = tournament_id
        this.home_id = home_id
        this.away_id = away_id
        this.home = home;
        this.away = away;
        this.homeGoal = homeGoal;
        this.awayGoal = awayGoal;
        this.matchDate = matchDate
    }

    getHome() {
        return this.home;
    }

    getHomeGoal() {
        return this.homeGoal;
    }

    getAway() {
        return this.away;
    }

    getAwayGoal() {
        return this.awayGoal;
    }
}
//#endregion

export default match;