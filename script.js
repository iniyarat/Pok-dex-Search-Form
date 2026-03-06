// ── PROVIDED STARTER CODE — do not modify ──────────────────
async function fetchData() {
  try {
    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const response   = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

    if (!response.ok) {
      throw new Error("Could not fetch resource");
    }

    const data          = await response.json();
    const pokemonSprite = data.sprites.front_default;
    const imgElement    = document.getElementById("pokemonSprite");

    imgElement.src           = pokemonSprite;
    imgElement.style.display = "block";
  } catch (error) {
    console.error(error);
  }
}

// my code yayay:
function handleSearch() {
  const input = document.getElementById("pokemonName");
  const errorMessage = document.getElementById("errorMessage");
  const sprite = document.getElementById("pokemonSprite");
  let name = input.value.trim();
  sprite.style.display = "none";
  errorMessage.textContent = "";
  if (name === "") {
    errorMessage.textContent = "Please enter a pokemon name.";
    return;
  } if (name.length > 30) {
    errorMessage.textContent = "Pokemon name cannot be longer than 30 characters.";
    return;
  }
  const validCharacters = /^[a-zA-Z-]+$/;
  if (!validCharacters.test(name)) {
    errorMessage.textContent = "Pokemon names can only contain letters and hyphens.";
    return;
  }
  fetchData();
}

document.getElementById("searchButton").addEventListener("click", handleSearch);