import { useState } from "react";
import styles from "../../styles/FilterSidebar.module.css";

const FilterSidebar = ({ filters, setFilters }) => {
  const [openSections, setOpenSections] = useState({
    customizable: true,
    idealFor: true,
    occasion: true,
    work: true,
    fabric: true,
    segment: true,
    suitableFor: true,
    rawMaterials: true,
    pattern: true,
  });

  const [idealFor, setIdealFor] = useState("all");
  const [occasion, setOccasion] = useState("all");

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleIdealForChange = (value) => {
    setIdealFor(value);
    setFilters({ ...filters, idealFor: value });
  };

  const handleOccasionChange = (value) => {
    setOccasion(value);
    setFilters({ ...filters, occasion: value });
  };

  return (
    <div className={styles.filterSidebar}>
      <div className={styles.filterSection}>
        <div
          className={styles.sectionHeader}
          onClick={() => toggleSection("customizable")}
        >
          <span className={styles.sectionTitle}>CUSTOMIZABLE</span>
          {openSections.customizable ? (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499997 5.23L4.84666 0.884864C5.36 0.371712 6.2 0.371712 6.71333 0.884864L11.06 5.23"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499998 0.499992L4.84666 4.84666C5.36 5.35999 6.2 5.35999 6.71333 4.84666L11.06 0.499992"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          )}
        </div>
        {openSections.customizable && (
          <div className={styles.sectionContent}>
            <div className={styles.checkboxGroup}>
              <input
                type="checkbox"
                id="customizable"
                checked={filters.customizable}
                onChange={(e) =>
                  setFilters({ ...filters, customizable: e.target.checked })
                }
                className={styles.checkbox}
              />
              <label htmlFor="customizable" className={styles.checkboxLabel}>
                Customizable
              </label>
            </div>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <div
          className={styles.sectionHeader}
          onClick={() => toggleSection("idealFor")}
        >
          <span className={styles.sectionTitle}>IDEAL FOR</span>
          {openSections.idealFor ? (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499997 5.23L4.84666 0.884864C5.36 0.371712 6.2 0.371712 6.71333 0.884864L11.06 5.23"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499998 0.499992L4.84666 4.84666C5.36 5.35999 6.2 5.35999 6.71333 4.84666L11.06 0.499992"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          )}
        </div>
        {openSections.idealFor && (
          <div className={styles.sectionContent}>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="ideal"
                  checked={idealFor === "all"}
                  onChange={() => handleIdealForChange("all")}
                  className={styles.radioInput}
                />
                All
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="ideal"
                  checked={idealFor === "men"}
                  onChange={() => handleIdealForChange("men")}
                  className={styles.radioInput}
                />
                Men
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="ideal"
                  checked={idealFor === "women"}
                  onChange={() => handleIdealForChange("women")}
                  className={styles.radioInput}
                />
                Women
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="ideal"
                  checked={idealFor === "kids"}
                  onChange={() => handleIdealForChange("kids")}
                  className={styles.radioInput}
                />
                Kids
              </label>
            </div>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <div
          className={styles.sectionHeader}
          onClick={() => toggleSection("occasion")}
        >
          <span className={styles.sectionTitle}>OCCASION</span>
          {openSections.occasion ? (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499997 5.23L4.84666 0.884864C5.36 0.371712 6.2 0.371712 6.71333 0.884864L11.06 5.23"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499998 0.499992L4.84666 4.84666C5.36 5.35999 6.2 5.35999 6.71333 4.84666L11.06 0.499992"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          )}
        </div>
        {openSections.occasion && (
          <div className={styles.sectionContent}>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="occasion"
                  checked={occasion === "all"}
                  onChange={() => handleOccasionChange("all")}
                  className={styles.radioInput}
                />
                All
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="occasion"
                  checked={occasion === "casual"}
                  onChange={() => handleOccasionChange("casual")}
                  className={styles.radioInput}
                />
                Casual
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="occasion"
                  checked={occasion === "formal"}
                  onChange={() => handleOccasionChange("formal")}
                  className={styles.radioInput}
                />
                Formal
              </label>
            </div>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <div
          className={styles.sectionHeader}
          onClick={() => toggleSection("work")}
        >
          <span className={styles.sectionTitle}>WORK</span>
          {openSections.work ? (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499997 5.23L4.84666 0.884864C5.36 0.371712 6.2 0.371712 6.71333 0.884864L11.06 5.23"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499998 0.499992L4.84666 4.84666C5.36 5.35999 6.2 5.35999 6.71333 4.84666L11.06 0.499992"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          )}
        </div>
        {openSections.work && (
          <div className={styles.sectionContent}>
            <p className={styles.filterText}>All options available.</p>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <div
          className={styles.sectionHeader}
          onClick={() => toggleSection("fabric")}
        >
          <span className={styles.sectionTitle}>FABRIC</span>
          {openSections.fabric ? (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499997 5.23L4.84666 0.884864C5.36 0.371712 6.2 0.371712 6.71333 0.884864L11.06 5.23"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499998 0.499992L4.84666 4.84666C5.36 5.35999 6.2 5.35999 6.71333 4.84666L11.06 0.499992"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          )}
        </div>
        {openSections.fabric && (
          <div className={styles.sectionContent}>
            <p className={styles.filterText}>All.</p>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <div
          className={styles.sectionHeader}
          onClick={() => toggleSection("segment")}
        >
          <span className={styles.sectionTitle}>SEGMENT</span>
          {openSections.segment ? (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499997 5.23L4.84666 0.884864C5.36 0.371712 6.2 0.371712 6.71333 0.884864L11.06 5.23"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499998 0.499992L4.84666 4.84666C5.36 5.35999 6.2 5.35999 6.71333 4.84666L11.06 0.499992"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          )}
        </div>
        {openSections.segment && (
          <div className={styles.sectionContent}>
            <p className={styles.filterText}>All.</p>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <div
          className={styles.sectionHeader}
          onClick={() => toggleSection("suitableFor")}
        >
          <span className={styles.sectionTitle}>SUITABLE FOR</span>
          {openSections.suitableFor ? (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499997 5.23L4.84666 0.884864C5.36 0.371712 6.2 0.371712 6.71333 0.884864L11.06 5.23"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499998 0.499992L4.84666 4.84666C5.36 5.35999 6.2 5.35999 6.71333 4.84666L11.06 0.499992"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          )}
        </div>
        {openSections.suitableFor && (
          <div className={styles.sectionContent}>
            <p className={styles.filterText}>All.</p>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <div
          className={styles.sectionHeader}
          onClick={() => toggleSection("rawMaterials")}
        >
          <span className={styles.sectionTitle}>RAW MATERIALS</span>
          {openSections.rawMaterials ? (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499997 5.23L4.84666 0.884864C5.36 0.371712 6.2 0.371712 6.71333 0.884864L11.06 5.23"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499998 0.499992L4.84666 4.84666C5.36 5.35999 6.2 5.35999 6.71333 4.84666L11.06 0.499992"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          )}
        </div>
        {openSections.rawMaterials && (
          <div className={styles.sectionContent}>
            <p className={styles.filterText}>All.</p>
          </div>
        )}
      </div>

      <div className={styles.filterSection}>
        <div
          className={styles.sectionHeader}
          onClick={() => toggleSection("pattern")}
        >
          <span className={styles.sectionTitle}>PATTERN</span>
          {openSections.pattern ? (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499997 5.23L4.84666 0.884864C5.36 0.371712 6.2 0.371712 6.71333 0.884864L11.06 5.23"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="12"
              height="6"
              viewBox="0 0 12 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.499998 0.499992L4.84666 4.84666C5.36 5.35999 6.2 5.35999 6.71333 4.84666L11.06 0.499992"
                stroke="#292D32"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          )}
        </div>
        {openSections.pattern && (
          <div className={styles.sectionContent}>
            <p className={styles.filterText}>All.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterSidebar;
