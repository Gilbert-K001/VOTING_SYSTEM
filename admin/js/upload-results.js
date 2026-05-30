function uploadResults(){

    let file = document.getElementById("file").value;

    let year = document.getElementById("year").value;

    let success = document.getElementById("success");

    if(file && year){
        success.style.display = "block";
        success.innerText = "Results uploaded successfully!";
    }else{
        alert("Please fill all fields");
    }
}