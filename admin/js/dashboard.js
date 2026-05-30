document.addEventListener("DOMContentLoaded", () => {

    let totalVotes = 3980;
    let totalStudents = 4500;

    let turnout = ((totalVotes / totalStudents) * 100).toFixed(1);

    let turnoutBox = document.getElementById("turnout");

    if(turnoutBox){
        turnoutBox.innerText = turnout + "%";
    }

});