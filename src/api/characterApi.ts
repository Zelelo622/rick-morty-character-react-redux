import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { ICharacter, ICharactersResponse } from "../shared/types";

interface IGetAllCharactersParams {
  page?: number;
  name?: string;
}

export const characterApi = createApi({
  reducerPath: "characterApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api/" }),
  endpoints: (builder) => ({
    getAllCharacters: builder.query<
      ICharactersResponse,
      IGetAllCharactersParams
    >({
      query: ({ page = 1, name = "" }) => `character?page=${page}&name=${name}`,
    }),
    getCharacterById: builder.query<ICharacter, string>({
      query: (id) => `character/${id}`,
    }),
  }),
});

export const { useGetAllCharactersQuery, useGetCharacterByIdQuery } =
  characterApi;
