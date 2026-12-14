import propTypes from "prop-types"

function Stats({users, matches, tournaments}){

    // #region Filtering active tournaments
    const date = new Date()
    const activeTournaments = tournaments.filter(tournament =>
        new Date(tournament.Start_date) <= date &&
        new Date(tournament.End_date) >= date
    )
    // #endregion

    // #region returning HTML in function 
    return(
        <div className="p-2 mt-1 mt-md-2 mb-5 d-flex justify-content-evenly flex-wrap gap-2">
            <section className="card stat-width">
                <div className="card-body">
                    <h4 className="card-title fs-6 text-secondary text-center">Total users</h4>
                    <p className="card-text text-center fs-2 fw-bold">{users.length}</p>
                </div>

            </section>

            <section className="card stat-width">
                <div className="card-body">
                    <h4 className="card-title fs-6 text-secondary text-center">Active tournamets</h4>
                    <p className="card-text text-center fs-2 fw-bold">{activeTournaments.length}</p>
                </div>

            </section>

            <section className="card stat-width">
                <div className="card-body">
                    <h4 className="card-title fs-6 text-secondary text-center">Total tournaments</h4>
                    <p className="card-text text-center fs-2 fw-bold">{tournaments.length}</p>
                </div>

            </section>

            <section className="card stat-width">
                <div className="card-body">
                    <h4 className="card-title fs-6 text-secondary text-center">Played matches</h4>
                    <p className="card-text text-center fs-2 fw-bold">{matches.length}</p>
                </div>
            </section>
        </div>
    )
    // #endregion
}

// #region propTypes validation
Stats.propTypes = {
    users : propTypes.array.isRequired,
    matches : propTypes.array.isRequired,
    tournaments : propTypes.array.isRequired
}
// #endregion

export default Stats