import { ReactElement, useCallback, useState } from "react";
import Spinner from "../components/Spinner/Spinner";
import CharacterCard from "../components/CharacterCard/CharacterCard";
import { useGetAllCharactersQuery } from "../api/characterApi";
import SearchBar from "../components/SearchBar/SearchBar";

const Home = (): ReactElement => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { data, isLoading } = useGetAllCharactersQuery({ page, name: search });

  const handleSearch = useCallback((query: string) => {
    console.log("message");
    setPage(1);
    setSearch(query);
  }, []);

  const handlePrev = () => {
    if (data?.info.pages) {
      setPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (data?.info.pages) {
      setPage((prev) => prev + 1);
    }
  };

  if (isLoading) {
    return <Spinner />;
  }
  if (!data) {
    return (
      <p className="text-red-200 font-extrabold text-lg">
        Не удалось загрузить
      </p>
    );
  }

  return (
    <div className="flex flex-col">
      <SearchBar onSearch={handleSearch} />
      <div className="flex flex-wrap gap-5 pb-10">
        {data.results.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
      <div className="flex items-center gap-3">
        <button
          className="p-1 bg-blue-400 rounded-lg hover:bg-blue-200 transition duration-300"
          onClick={handlePrev}
        >
          Назад
        </button>
        <span className="px-2 py-1 text-white font-bold">
          {page} / {data.info.pages}
        </span>
        <button
          className="p-1 bg-blue-400 rounded-lg hover:bg-blue-200 transition duration-300"
          onClick={handleNext}
        >
          Вперед
        </button>
      </div>
    </div>
  );
};

export default Home;
