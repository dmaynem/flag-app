export const CountryCard = ({ country }) => {
  const name = country?.name?.common ?? "Unknown";
  const flag = country?.flags?.svg || country?.flags?.png;
  const alt = country?.flags?.alt || `${name} flag`;
  const capital = Array.isArray(country?.capital)
    ? country.capital.join(", ")
    : country?.capital || "—";
  const region = country?.region || "—";
  const population = country?.population?.toLocaleString?.() ?? "—";

  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
      <img
        className="rounded-t-lg w-full h-56 object-cover"
        src={flag}
        alt={alt}
        loading="lazy"
      />

      <div className="p-5">
        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          {name}
        </h5>

        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
          <span className="font-semibold">Capital:</span> {capital}<br />
          <span className="font-semibold">Region:</span> {region}<br />
          <span className="font-semibold">Population:</span> {population}
        </p>

        <a href="#"
          rel="noreferrer"
          className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300"
        >
          Learn More
          <svg
            className="w-3.5 h-3.5 ms-2"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
        </a>
      </div>
    </div>
  );
};