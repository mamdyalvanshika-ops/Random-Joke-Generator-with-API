async function getjoke() {
    const setupElem = document.getElementById('setup');
    const punchlineElem = document.getElementById('punchline');

    setupElem.textContent = "Loading joke...";
    punchlineElem.textContent = "";

    try {
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const joke = await response.json();

        setupElem.textContent = joke.setup;

        // Optional: Add delay for comedic effect before showing punchline
        setTimeout(() => {
            punchlineElem.textContent = joke.punchline;
        }, 1500);
        
    } catch (error) {
        setupElem.textContent = "Oops! Couldn't fetch a joke.";
        punchlineElem.textContent = "";
        console.error("Error fetching joke:", error);
    }
}
