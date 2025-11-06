import { useEffect, useState } from "react";

function useDebounce(value: string, delay: number) {
  const [searchValue, setSearchValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchValue(value);
    }, delay);
    //cleanup function
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  return searchValue;
}
export default useDebounce;
