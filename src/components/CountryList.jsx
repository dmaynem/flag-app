import { CountryCard } from "./CountryCard";

export const CountryList = ({ countriesData = [] }) => {
  if (!countriesData.length) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {countriesData.map((country) => (
        <CountryCard
          key={country.cca3 || country.cca2 || country.name.common}
          country={country}
        />
      ))}
    </div>
  );
};