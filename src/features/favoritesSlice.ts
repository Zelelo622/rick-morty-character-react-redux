import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ICharacter } from "../shared/types";

interface IFavoritesState {
  items: ICharacter[];
}

const initialState: IFavoritesState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addToFavorites(state, action: PayloadAction<ICharacter>) {
      if (
        !state.items.find((character) => character.id === action.payload.id)
      ) {
        state.items.push(action.payload);
      }
    },
    removeFromFavorites(state, action: PayloadAction<number>) {
      state.items = state.items.filter(
        (character) => character.id !== action.payload
      );
    },
  },
});

export const { addToFavorites, removeFromFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
