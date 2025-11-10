import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { ICharacter, ICharactersResponse } from "../shared/types";

export const characterApi = createApi({
  reducerPath: "characterApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api/" }),
  endpoints: (builder) => ({
    getAllCharacters: builder.query<ICharactersResponse, number>({
      query: (page = 1, count = 2) => `character?page=${page}&count=${count}`,
    }),
    getCharacterById: builder.query<ICharacter, string>({
      query: (id) => `character/${id}`,
    }),
  }),
});

export const { useGetAllCharactersQuery, useGetCharacterByIdQuery } =
  characterApi;
