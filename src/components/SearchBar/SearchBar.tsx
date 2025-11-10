import React, { ReactElement, useEffect, useState } from "react";
import { ISearchBar } from "./types";
import { useDebounce } from "../../shared/hooks/useDebounce";

const SearchBar = React.memo(({ onSearch }: ISearchBar): ReactElement => {
  const [value, setValue] = useState("");
  const debouncedInput = useDebounce(value, 500);

  useEffect(() => {
    onSearch(debouncedInput);
  }, [debouncedInput, onSearch]);

  return (
    <div className="mb-5 w-full flex justify-center">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Поиск персонажа..."
        className="w-full max-w-md p-2 rounded-lg border border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
});

export default SearchBar;
