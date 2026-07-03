const name = document.getElementById("pokemonName");
const type = document.getElementById("pokemonType");
const image = document.getElementById("pokemonImg");
const abilities = document.getElementById("pokemonAbilities");
const stats = document.getElementById("statsList");
const cries = document.getElementById("cries");
async function getPokemon() {
    try {
        const pokeDataFetch = await fetch("https://pokeapi.co/api/v2/pokemon/9", { headers: {
                Accept: "application/json"
            } });
        if (!pokeDataFetch.ok)
            throw new Error(`HTTP error! Status: ${pokeDataFetch.status}`);
        const pokeData = await pokeDataFetch.json();
        console.log(pokeData);
        if (name && type && image && abilities && cries) {
            name.textContent = pokeData.name.toUpperCase();
            type.textContent = pokeData.types[0]?.type.name.toUpperCase() ?? "Unknown Type";
            image.src = pokeData.sprites.versions["generation-i"]?.["red-blue"]?.front_transparent
                ?? pokeData.sprites.front_default;
            const cryUrl = pokeData.cries.latest;
            if (cryUrl) {
                cries.style.display = "inline-block";
                cries.style.cursor = "pointer";
                cries.style.opacity = "1";
                cries.onclick = () => {
                    const audio = new Audio(cryUrl);
                    audio.volume = 0.2;
                    audio.play().catch(err => console.error("Playback failed:", err));
                };
            }
            else {
                cries.style.opacity = "0.3";
                cries.style.cursor = "not-allowed";
                cries.onclick = null;
            }
            abilities.textContent = pokeData.abilities
                .map((ability) => ability.ability.name)
                .join(", ").toUpperCase();
            if (stats) {
                stats.innerHTML = "";
                pokeData.stats.forEach((stat) => {
                    const li = document.createElement("li");
                    li.style.listStyleType = "none";
                    li.textContent = `${stat.stat.name}: ${stat.base_stat}`.toUpperCase();
                    stats.appendChild(li);
                });
            }
        }
        else {
            console.warn("One or more HTML elements not found", { name, type, image, abilities, status });
        }
    }
    catch (error) {
        console.error("Error fetching Pokémon data: ", error);
    }
}
getPokemon();
export {};
//# sourceMappingURL=async.js.map