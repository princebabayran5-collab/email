const firstName = sessionStorage.getItem("firstName");

document.getElementById("first-name").textContent = firstName || "";

function toggleName() {
    const input = document.getElementById("name2");

    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }
}

async function continueNext() {
    const secondName = document.getElementById("name2").value.trim();

    if (!secondName) {
        alert("Please enter your second name.");
        return;
    }

    try {
        const response = await fetch("/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                firstName: firstName,
                secondName: secondName
            })
        });

        const visitor = await response.json();

        if (!response.ok) {
            alert(visitor.error || "Something went wrong.");
            return;
        }

        sessionStorage.setItem("visitor", JSON.stringify(visitor));

        window.location.href = "page3.html";

    } catch (error) {
        alert("Could not connect to the server.");
        console.error(error);
    }
}