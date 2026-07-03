const name = document.getElementById("pokemonName") as HTMLHeadingElement | null
const type = document.getElementById("pokemonType") as HTMLParagraphElement | null
const image = document.getElementById("pokemonImg") as HTMLImageElement | null
const abilities = document.getElementById("pokemonAbilities") as HTMLParagraphElement | null
const stats = document.getElementById("statsList") as HTMLUListElement | null
const cries = document.getElementById("cries") as HTMLSpanElement | null
const search = document.getElementById("searchBarInput") as HTMLInputElement | null
const searchIcon = document.getElementById("searchIcon") as HTMLSpanElement | null

interface Pokemon {
    name: string
    types: { type: { name: string } }[]
    sprites: { front_default: string;
         versions: {
            "generation-i"?:{
                "red-blue"?: {
                    front_transparent: string 
                    }
            }
         }}
    abilities: { ability: { name: string } }[]
    stats: { stat: { name: string }; base_stat: number }[]
    cries: { latest: string }
}

async function getPokemon(query: String) {
    try{
<<<<<<< Updated upstream
        const formattedQuery = query.trim().toLowerCase()
        if(!formattedQuery) return

        const pokeDataFetch = await fetch(`https://pokeapi.co/api/v2/pokemon/${formattedQuery}`, 
=======
        const pokeDataFetch = await fetch("https://pokeapi.co/api/v2/pokemon/", 
>>>>>>> Stashed changes
        {headers: {
            Accept: "application/json"
        }})
        if (!pokeDataFetch.ok) throw new Error(`HTTP error! Status: ${pokeDataFetch.status}`); 

        const pokeData: Pokemon = await pokeDataFetch.json()
        console.log(pokeData)
        if (name && type && image && abilities && cries) {
            name.textContent = pokeData.name.toUpperCase()
            type.textContent = pokeData.types[0]?.type.name.toUpperCase() ?? "Unknown Type"
            image.src = pokeData.sprites.versions["generation-i"]?.["red-blue"]?.front_transparent 
                ?? pokeData.sprites.front_default

            const cryUrl = pokeData.cries.latest
            if (cryUrl) {
            cries.style.display = "inline-block"; 
            cries.style.cursor = "pointer";
            cries.style.opacity = "1";

            cries.onclick = () => {
                const audio = new Audio(cryUrl);
                audio.volume = 0.2;
                audio.play().catch(err => console.error("Playback failed:", err));
            };
            } else {
                cries.style.opacity = "0.3";
                cries.style.cursor = "not-allowed";
                cries.onclick = null;
            }

            abilities.textContent = pokeData.abilities
            .map((ability) => ability.ability.name)
            .join(", ").toUpperCase()

            if (stats) {
                stats.innerHTML = ""
                pokeData.stats.forEach((stat) => {
                    const li = document.createElement("li")
                    li.style.listStyleType = "none"
                    li.textContent = `${stat.stat.name}: ${stat.base_stat}`.toUpperCase()
                    stats.appendChild(li)
                })
            }
        } else {
            console.warn("One or more HTML elements not found", { name, type, image, abilities, stats })
        }
    } catch (error) {
        console.error("Error fetching Pokémon data: ", error)
    }
}
if (search && searchIcon){
    searchIcon.style.cursor = "pointer"
    searchIcon.addEventListener("click", () => {
        getPokemon(search.value)
    })

    search.addEventListener("keydown", (e: KeyboardEvent) => {
        if(e.key === "Enter"){
            getPokemon(search.value)
        }
    })
}