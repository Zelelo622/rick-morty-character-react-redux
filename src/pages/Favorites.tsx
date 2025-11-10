import { ReactElement } from "react";
import { useAppSelector } from "../app/hooksStore";
import CharacterCard from "../components/CharacterCard/CharacterCard";

const Favorites = (): ReactElement => {
  const favotitesCharacter = useAppSelector(
    (character) => character.favorites.items
  );

  if (favotitesCharacter.length === 0) {
    return (
      <p className="text-red-200 font-extrabold text-lg">
        Избранных персонажей пока нет
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-5 pb-10">
      {favotitesCharacter.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
};

export default Favorites;
