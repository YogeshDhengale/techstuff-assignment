export async function getPokemonData(itemsPerPage = 10, offset = 0) {
  try {
    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${itemsPerPage}&offset=${offset}`,
    );
    
    if(!res.ok) {
      throw new Error("Failed to fetch pokemon data");
    }
    const data = await res.json();
    return {success: true, data: data};
  } catch (error) {
    console.error("[getPokemonData] Failed to fetch pokemon data:", error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Unknown error occurred",
      data: null 
    };
  }
}

export async function getPokemonDetails(name) {
  try {
    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${name}`,
      { cache: 'no-store' }
    );
    
    if (!res.ok) {
      throw new Error(`Failed to fetch pokemon details: ${res.status} ${res.statusText}`);
    }
    
    const data = await res.json();
    return { success: true, data };
  } catch (error) {
    console.error("[getPokemonDetails] Failed to fetch pokemon details:", error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Unknown error occurred",
      data: null 
    };
  }
}