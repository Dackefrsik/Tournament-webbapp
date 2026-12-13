function AddSportsToModal(){

    //#region Functionality for creating options for each sport

    //Array including each sport
    let sports = ["Fotboll", "Ishockey", "Handboll", "Innebandy", "Rugby"];

    //Array for storing each option element
    let elemnts = [];

    //Creating an option element for each sport
    sports.forEach(sport => {
        elemnts.push(<option key={sports.indexOf(sport)} value={sports.indexOf(sport) + 1}> {sport} </option>);
    });
    //#endregion


    //#region Rreturning HTML from component
    return (
        <>
            {elemnts}
        </>
    )
    //#endregion
}

export default AddSportsToModal;