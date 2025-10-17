import { ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import styles from "../../styles/FilterBar.module.css";

const SORT_OPTIONS = [
  "RECOMMENDED",
  "NEWEST FIRST",
  "POPULAR",
  "PRICE : HIGH TO LOW",
  "PRICE : LOW TO HIGH",
];

const FilterBar = ({ products = [], showFilters, setShowFilters }) => {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedSortOption, setSelectedSortOption] = useState(SORT_OPTIONS[0]);
  const dropdownRef = useRef(null);

  const handleSortSelect = (option) => {
    setSelectedSortOption(option);
    setIsSortOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={styles.filterBar}>
      <div className={`container ${styles.filterBarContent}`}>
        <div className={styles.filterInfo}>
          <span className={styles.itemCount}>{products.length} ITEMS</span>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`${styles.filterToggleButton} ${
              showFilters ? styles.active : ""
            }`}
          >
            {showFilters ? (
              <>
                <svg
                  width="6"
                  height="12"
                  viewBox="0 0 6 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5.23167 0.499998L0.885 4.84666C0.371667 5.36 0.371667 6.2 0.885 6.71333L5.23167 11.06"
                    stroke="#292D32"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>

                <span>HIDE FILTER</span>
              </>
            ) : (
              <>
                <svg
                  width="6"
                  height="12"
                  viewBox="0 0 6 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.500022 0.499998L4.84669 4.84666C5.36002 5.36 5.36002 6.2 4.84669 6.71333L0.500022 11.06"
                    stroke="#292D32"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>

                <span>SHOW FILTER</span>
              </>
            )}
          </button>
        </div>

        <div className={styles.middleSeparator}></div>

        <div className={styles.sortDropdown} ref={dropdownRef}>
          <button
            className={styles.sortButton}
            onClick={() => setIsSortOpen(!isSortOpen)}
            aria-expanded={isSortOpen}
            aria-haspopup="true"
          >
            <span className={styles.sortButtonText}>{selectedSortOption}</span>
            <ChevronDown
              size={16}
              className={`${styles.chevron} ${
                isSortOpen ? styles.rotated : ""
              }`}
            />
          </button>

          {isSortOpen && (
            <div className={styles.sortMenu}>
              {SORT_OPTIONS.map((option) => (
                <div
                  key={option}
                  className={`${styles.sortItem} ${
                    selectedSortOption === option ? styles.selectedItem : ""
                  }`}
                  onClick={() => handleSortSelect(option)}
                >
                  <div className={styles.checkIcon}>
                    {selectedSortOption === option && "✓"}
                  </div>
                  {option}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
