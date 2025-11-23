"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getPokemonDetails } from "@/services/pokemon.service";
import LoadingSpinner from "./loading-spinner";
import ErrorDisplay from "./error-display";
import { useRouter } from "next/navigation";

export default function PokemonTypeInfo({
  activeTab,
  searchParams,
  selectedPokemon,
}) {
  const router = useRouter();
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const setActiveTab = (tab) => {
    const url = new URLSearchParams(searchParams || {});
    url.set("activeTab", tab);
    return `?${url.toString()}`;
  };

  useEffect(() => {
    if (selectedPokemon) {
      fetchPokemonData(selectedPokemon);
    }
  }, [selectedPokemon]);

  const fetchPokemonData = async (name) => {
    setLoading(true);
    setError(null);

    const result = await getPokemonDetails(name);

    if (result.success) {
      setPokemonData(result.data);
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (pokemonData && pokemonData.types && !activeTab) {
      const defaultTab = pokemonData.types[0].type.name;
      const url = new URLSearchParams(searchParams || {});
      url.set("activeTab", defaultTab);
      router.replace(`?${url.toString()}`, { scroll: false });
    }
  }, [pokemonData, activeTab, searchParams, router]);

  // No Pokémon selected
  if (!selectedPokemon) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <p className="text-gray-500 text-lg">
          Select a Pokémon to view details
        </p>
      </div>
    );
  }

  // Loading state
  if (loading) {
    return <LoadingSpinner message="Loading Pokémon details..." />;
  }

  // Error state
  if (error) {
    return (
      <ErrorDisplay
        message="Failed to load Pokémon details"
        details={error}
        retry={() => fetchPokemonData(selectedPokemon)}
      />
    );
  }

  // No data
  if (!pokemonData) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <p className="text-gray-500 text-lg">No data available</p>
      </div>
    );
  }
  return (
    <div className="flex flex-col">
      <h1 className="text-3xl font-bold mb-4 capitalize">
        Pokémon Types ({pokemonData.name})
      </h1>
      {/* Type Badges */}
      <div className="flex gap-6 mb-8 border-b border-gray-400">
        {pokemonData.types?.map((type) => (
          <Link
            key={type.type.name}
            href={setActiveTab(type.type.name)}
            className="flex flex-col items-center cursor-pointer border-none bg-none"
          >
            <span
              className={`px-6 py-2 rounded-t font-semibold capitalize ${
                activeTab === type.type.name ? "bg-gray-300" : "bg-white"
              }`}
            >
              {type.type.name}
            </span>
            <div
              className={`w-24 h-1 ${
                activeTab === type.type.name ? "bg-gray-700" : "bg-transparent"
              }`}
            ></div>
          </Link>
        ))}
      </div>

      {/* Info Section */}
      <div className="space-y-6 pt-4">
        <div>
          <span className="font-medium text-lg">Game Indices: </span>
          <span className="text-lg">
            {pokemonData.game_indices?.length || 0}
          </span>
        </div>
        <div>
          <span className="font-medium text-lg">Moves: </span>
          <span className="text-lg">{pokemonData.moves?.length || 0}</span>
        </div>
      </div>
    </div>
  );
}
