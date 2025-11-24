document.getElementById("loadBtn").onclick = function() {
    fetch("https://randomuser.me/api/?results=6")
        .then(response => response.json())
        .then(data => {
            console.log(data);
            document.getElementById("status").textContent = "success!";
            let usersDiv = document.getElementById("users");
            usersDiv.innerHTML = "";
            data.results.forEach(user => {
                let card = document.createElement("div");
                card.className = "user";

                let img = document.createElement("img");
                img.src = user.picture.large;
                card.appendChild(img);

                let nameP = document.createElement("p");
                nameP.innerHTML = "<b>Name:</b> " + user.name.first + " " + user.name.last;
                card.appendChild(nameP);

                let cellP = document.createElement("p");
                cellP.innerHTML = "<b>Cell:</b> " + user.cell;
                card.appendChild(cellP);

                let cityP = document.createElement("p");
                cityP.innerHTML = "<b>City:</b> " + user.location.city;
                card.appendChild(cityP);

                let countryP = document.createElement("p");
                countryP.innerHTML = "<b>Country:</b> " + user.location.country;
                card.appendChild(countryP);

                usersDiv.appendChild(card);
            });
        })
        .catch(error => console.log("Помилка:", error));
};
