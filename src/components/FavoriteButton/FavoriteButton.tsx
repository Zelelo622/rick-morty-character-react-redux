import { useAppDispatch, useAppSelector } from "../../app/hooksStore";
import { ICharacterCard } from "../CharacterCard/types";
import {
  addToFavorites,
  removeFromFavorites,
} from "../../features/favoritesSlice";

export const FavoriteButton = ({ character }: ICharacterCard) => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((s) => s.favorites.items);
  const isFavorite = favorites.some((g) => g.id === character.id);

  return (
    <button
      onClick={() =>
        isFavorite
          ? dispatch(removeFromFavorites(character.id))
          : dispatch(addToFavorites(character))
      }
    >
      {isFavorite ? "💖" : "🤍"}
    </button>
  );
};
