import { useState } from "react";
import Dropdown from "../components/Dropdown";
import {
  priceOptions,
  locationOptions,
  dateTimeOptions,
} from "../data/DropdownOptions";
import { SearchCheck } from "lucide-react";

const SearchFilters = () => {
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [dateTime, setDateTime] = useState("");

  const handleSearch = () => {
    console.log({
      price,
      eventType,
      location,
      dateTime,
    });
    alert("Searching with filters...");
  };

  return (
    <div className="bg-indigo-900 p-6 rounded-xl shadow-lg max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 ">
      {/* Price Dropdown */}
      <Dropdown
        label="Price"
        options={priceOptions}
        selectedValue={price}
        onChange={setPrice}
        placeholder="Choose price"
      />

      {/* Location Dropdown */}
      <Dropdown
        label="Location"
        options={locationOptions}
        selectedValue={location}
        onChange={setLocation}
        placeholder="Choose location"
      />

      {/* When Dropdown */}
      <Dropdown
        label="When"
        options={dateTimeOptions}
        selectedValue={dateTime}
        onChange={setDateTime}
        placeholder="Choose date and time"
      />

      {/* Search Button */}
      <button
        onClick={handleSearch}
        className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center w-full md:w-auto"
      >
        <SearchCheck className="mr-2" />
      </button>
    </div>
  );
};

export default SearchFilters;
