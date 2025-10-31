import { useState } from 'react'
import './App.css'
import { CountryList } from './components/CountryList'

const ALL_API_URL = 'https://restcountries.com/v3.1/all'
const SEARCH_API_URL = 'https://restcountries.com/v3.1/name/'

function App() {
  const [countriesData, setCountriesData] = useState([])
  const [showSearch, setShowSearch] = useState(false)
  const [searchedValue, setSearchedValue] = useState('')

  const getAllCountries = async () => {
    const res = await fetch(
      `${ALL_API_URL}?fields=name,flags,capital,region,subregion,population,cca2,cca3`
    )
    const data = await res.json()
    data.sort((a, b) => a.name.common.localeCompare(b.name.common))
    setCountriesData(data)
  }

  const searchCountries = async () => {
    if (!searchedValue.trim()) return
    const res = await fetch(
      `${SEARCH_API_URL}${encodeURIComponent(
        searchedValue.trim()
      )}?fields=name,flags,capital,region,subregion,population,cca2,cca3`
    )
    if (!res.ok) {
      setCountriesData([])
      return
    }
    const data = await res.json()
    data.sort((a, b) => a.name.common.localeCompare(b.name.common))
    setCountriesData(data)
  }

  const renderSearchBar = () => (
    <form
      className="w-full max-w-md mx-auto"
      onSubmit={(e) => {
        e.preventDefault()
        searchCountries()
      }}
    >
      <label htmlFor="country-search" className="sr-only">Search</label>
      <div className="relative">
        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
          <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
          </svg>
        </div>

        <input
          id="country-search"
          type="search"
          placeholder="Type a country (e.g., ind)"
          value={searchedValue}
          onChange={(e) => setSearchedValue(e.target.value)}
          className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
          required
        />

        <button
          type="submit"
          className="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700"
        >
          Search
        </button>
      </div>
    </form>
  )

  return (
    <div className="mt-4">
      <div className="flex flex-col items-center gap-3">
        <div className="flex justify-center gap-2">
          <button
            onClick={getAllCountries}
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5"
          >
            All Countries
          </button>

          <button
            onClick={() => setShowSearch((v) => !v)}
            className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5"
          >
            Search
          </button>
        </div>

        {showSearch ? renderSearchBar() : null}
      </div>
      <CountryList countriesData={countriesData} />
    </div>
  )
}

export default App