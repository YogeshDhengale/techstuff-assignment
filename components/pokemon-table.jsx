import Link from "next/link";

export default function PokemonTable({
  pokemonData = [],
  searchParams,
  pageNumber,
  total = 0,
}) {
  const setPageNumber = (page) => {
    const url = new URLSearchParams(searchParams || {});
    url.set("pageNumber", String(page));
    return `?${url.toString()}`;
  };

const selectPokemon = (pokemonName) => {
    const url = new URLSearchParams(searchParams || {});
    url.set("selectedPokemon", pokemonName);
    return `?${url.toString()}`;
  };

  if (!pokemonData || pokemonData.length === 0) {
    return (
      <div className="flex flex-col h-full">
        <h1 className="text-3xl font-bold mb-6">Pokémon Table</h1>
        <div className="flex-1 flex items-center justify-center border border-gray-400 rounded-lg">
          <p className="text-gray-500 text-lg">No Pokémon data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <h1 className="text-3xl font-bold mb-6">Pokémon Table</h1>

      {/* Table Container */}
      <div className="flex-1 border border-gray-400 rounded-lg overflow-hidden flex flex-col">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="border border-gray-400 px-6 py-3 text-left font-semibold bg-white">
                Sr. No.
              </th>
              <th className="border border-gray-400 px-6 py-3 text-left font-semibold bg-white">
                Poke Name
              </th>
            </tr>
          </thead>
          <tbody>
            {pokemonData.map((pokemon, idx) => (
              <tr key={pokemon.name}>
                <td className="border border-gray-400 px-6 py-4">
                  {(parseInt(pageNumber) - 1) * 10 + idx + 1}
                </td>
                <td className="border border-gray-400 px-6 py-4">
                  <Link
                    href={selectPokemon(pokemon.name)}
                    className="text-blue-600 hover:text-blue-800 hover:underline capitalize cursor-pointer"
                  >
                    {pokemon.name}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-6 px-2 py-2">
        <span className="text-sm font-medium">Total: {total}</span>
        <div className="flex gap-2 items-center">
          <Link
            href={setPageNumber(parseInt(pageNumber) - 1)}
            className={"px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100 transition" + (parseInt(pageNumber) <= 1 ? " pointer-events-none opacity-50" : "")}
            disabled={parseInt(pageNumber) <= 1}
          >
            Prev.
          </Link>
          <span className="px-3 py-1 text-sm font-medium">{pageNumber}</span>
          <Link
            href={setPageNumber(parseInt(pageNumber) + 1)}
            className={"px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100 transition" + (parseInt(pageNumber) * 10 >= total ? " pointer-events-none opacity-50" : "")}
            disabled={parseInt(pageNumber) * 10 >= total}
          >
            Next
          </Link>
        </div>
      </div>
    </div>
  );
}
