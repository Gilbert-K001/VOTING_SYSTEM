fetch("http://localhost:3000/updates")
.then(res => res.json())
.then(data => {

    const updatesGrid =
        document.getElementById("updatesGrid");

    updatesGrid.innerHTML = "";

    data.forEach(update => {

        const card =
            document.createElement("div");

        card.classList.add("update-card");

        card.innerHTML = `
            <img src="http://localhost:3000/uploads/${update.image}">
            <h3>${update.title}</h3>
            <p>${update.description}</p>
            <small>${new Date(update.created_at).toDateString()}</small>
        `;

        updatesGrid.appendChild(card);

    });

})
.catch(err => {
    console.log("Fetch Error:", err);
});