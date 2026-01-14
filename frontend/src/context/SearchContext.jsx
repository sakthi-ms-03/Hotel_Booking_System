import { createContext, useState } from "react";

export const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  const [guests, setGuests] = useState({
    adults: 0,
    children: 0,
  });

  return (
    <SearchContext.Provider
      value={{
        destination,
        setDestination,
        dates,
        setDates,
        guests,
        setGuests,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};
