function filterHistory(){

    let input = document.getElementById("search").value.toLowerCase();

    let items = document.querySelectorAll(".history-item");

    items.forEach(item => {

        if(item.innerText.toLowerCase().includes(input)){
            item.style.display = "block";
        }else{
            item.style.display = "none";
        }

    });

}