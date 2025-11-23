import ErrorDisplay from "@/components/error-display";
import LoadingSpinner from "@/components/loading-spinner";
import PokemonTypeInfo from "@/components/pokemin-info";
import PokemonTable from "@/components/pokemon-table";
import { getPokemonData } from "@/services/pokemon.service";
import React, { Suspense } from "react";

const ITEMS_PER_PAGE = 10;

async function page({ searchParams }) {
  const viewParams = await searchParams;
  const { pageNumber = "1", activeTab = "grass", selectedPokemon = null } = viewParams;

  const res = await getPokemonData(
    ITEMS_PER_PAGE,
    (parseInt(pageNumber) - 1) * ITEMS_PER_PAGE
  );

  if (!res.success) {
    return (
      <main className="flex bg-white flex-col w-full h-full border border-gray-300 rounded-lg shadow-lg p-8">
        <ErrorDisplay
          message="Failed to load Pokémon data"
          details={res.error}
          retry={() => window.location.reload()}
        />
      </main>
    );
  }


  return (
    <main className="flex bg-white flex-col md:flex-row w-full h-full border border-gray-300 rounded-lg shadow-lg">
      {/* Left Section - Pokemon Table */}
      <div className="flex-1 p-8 border-r border-gray-300">
        <PokemonTable
          searchParams={searchParams}
          pokemonData={res.data.results}
          pageNumber={parseInt(pageNumber)}
          total={res.data.count}
        />
      </div>

      {/* Right Section - Pokemon Type Info */}
      <div className="flex-1 p-8">
        <Suspense fallback={<LoadingSpinner />}>
          <PokemonTypeInfo
            activeTab={activeTab}
            searchParams={viewParams}
            selectedPokemon={selectedPokemon}
          />
        </Suspense>
      </div>
    </main>
  );
}

export default page;
