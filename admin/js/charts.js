window.onload = function(){

    const ctx = document.getElementById("chart");

    if(ctx){

        new Chart(ctx, {
            type: "bar",
            data: {
                labels: ["Candidate A", "Candidate B", "Candidate C"],
                datasets: [{
                    label: "Votes",
                    data: [1200, 900, 700]
                }]
            }
        });

    }

};