"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import styles from "../../styles/Header.module.css";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className={styles.topItem}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.6667 7.26146V2.72812C14.6667 1.72812 14.24 1.32812 13.18 1.32812H10.4867C9.42667 1.32812 9 1.72812 9 2.72812V7.26146C9 8.26146 9.42667 8.66146 10.4867 8.66146H13.18C14.24 8.66146 14.6667 8.26146 14.6667 7.26146Z"
              stroke="#EB4C6B"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M14.6667 13.2719V12.0719C14.6667 11.0719 14.24 10.6719 13.18 10.6719H10.4867C9.42667 10.6719 9 11.0719 9 12.0719V13.2719C9 14.2719 9.42667 14.6719 10.4867 14.6719H13.18C14.24 14.6719 14.6667 14.2719 14.6667 13.2719Z"
              stroke="#EB4C6B"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.0026 8.72813V13.2615C7.0026 14.2615 6.57594 14.6615 5.51594 14.6615H2.8226C1.7626 14.6615 1.33594 14.2615 1.33594 13.2615V8.72813C1.33594 7.72813 1.7626 7.32812 2.8226 7.32812H5.51594C6.57594 7.32812 7.0026 7.72813 7.0026 8.72813Z"
              stroke="#EB4C6B"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.0026 2.72812V3.92813C7.0026 4.92813 6.57594 5.32813 5.51594 5.32813H2.8226C1.7626 5.32813 1.33594 4.92813 1.33594 3.92813V2.72812C1.33594 1.72812 1.7626 1.32812 2.8226 1.32812H5.51594C6.57594 1.32812 7.0026 1.72812 7.0026 2.72812Z"
              stroke="#EB4C6B"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span className={styles.topText}>Lorem ipsum dolor</span>
        </div>
        <div className={styles.topItem}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.6667 7.26146V2.72812C14.6667 1.72812 14.24 1.32812 13.18 1.32812H10.4867C9.42667 1.32812 9 1.72812 9 2.72812V7.26146C9 8.26146 9.42667 8.66146 10.4867 8.66146H13.18C14.24 8.66146 14.6667 8.26146 14.6667 7.26146Z"
              stroke="#EB4C6B"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M14.6667 13.2719V12.0719C14.6667 11.0719 14.24 10.6719 13.18 10.6719H10.4867C9.42667 10.6719 9 11.0719 9 12.0719V13.2719C9 14.2719 9.42667 14.6719 10.4867 14.6719H13.18C14.24 14.6719 14.6667 14.2719 14.6667 13.2719Z"
              stroke="#EB4C6B"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.0026 8.72813V13.2615C7.0026 14.2615 6.57594 14.6615 5.51594 14.6615H2.8226C1.7626 14.6615 1.33594 14.2615 1.33594 13.2615V8.72813C1.33594 7.72813 1.7626 7.32812 2.8226 7.32812H5.51594C6.57594 7.32812 7.0026 7.72813 7.0026 8.72813Z"
              stroke="#EB4C6B"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.0026 2.72812V3.92813C7.0026 4.92813 6.57594 5.32813 5.51594 5.32813H2.8226C1.7626 5.32813 1.33594 4.92813 1.33594 3.92813V2.72812C1.33594 1.72812 1.7626 1.32812 2.8226 1.32812H5.51594C6.57594 1.32812 7.0026 1.72812 7.0026 2.72812Z"
              stroke="#EB4C6B"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span className={styles.topText}>Lorem ipsum dolor</span>
        </div>
        <div className={styles.topItem}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.6667 7.26146V2.72812C14.6667 1.72812 14.24 1.32812 13.18 1.32812H10.4867C9.42667 1.32812 9 1.72812 9 2.72812V7.26146C9 8.26146 9.42667 8.66146 10.4867 8.66146H13.18C14.24 8.66146 14.6667 8.26146 14.6667 7.26146Z"
              stroke="#EB4C6B"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M14.6667 13.2719V12.0719C14.6667 11.0719 14.24 10.6719 13.18 10.6719H10.4867C9.42667 10.6719 9 11.0719 9 12.0719V13.2719C9 14.2719 9.42667 14.6719 10.4867 14.6719H13.18C14.24 14.6719 14.6667 14.2719 14.6667 13.2719Z"
              stroke="#EB4C6B"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.0026 8.72813V13.2615C7.0026 14.2615 6.57594 14.6615 5.51594 14.6615H2.8226C1.7626 14.6615 1.33594 14.2615 1.33594 13.2615V8.72813C1.33594 7.72813 1.7626 7.32812 2.8226 7.32812H5.51594C6.57594 7.32812 7.0026 7.72813 7.0026 8.72813Z"
              stroke="#EB4C6B"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.0026 2.72812V3.92813C7.0026 4.92813 6.57594 5.32813 5.51594 5.32813H2.8226C1.7626 5.32813 1.33594 4.92813 1.33594 3.92813V2.72812C1.33594 1.72812 1.7626 1.32812 2.8226 1.32812H5.51594C6.57594 1.32812 7.0026 1.72812 7.0026 2.72812Z"
              stroke="#EB4C6B"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span className={styles.topText}>Lorem ipsum dolor</span>
        </div>
      </div>

      <div className={styles.mainHeader}>
        <div className={styles.headerTopRow}>
          <div className={styles.leftSection}>
            <button
              className={styles.mobileMenuButton}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <img src="/Logo.png" alt="Logo Icon" className={styles.logoIcon} />
          </div>

          <h1 className={styles.logoText}>LOGO</h1>

          <div className={styles.iconGroup}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.5 20.9998C16.7467 20.9998 21 16.7465 21 11.4998C21 6.25311 16.7467 1.99982 11.5 1.99982C6.25327 1.99982 1.99998 6.25311 1.99998 11.4998C1.99998 16.7465 6.25327 20.9998 11.5 20.9998Z"
                stroke="#292D32"
                stroke-width="1.40625"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M22 21.9998L20 19.9998"
                stroke="#292D32"
                stroke-width="1.40625"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.62 20.8116C12.28 20.9316 11.72 20.9316 11.38 20.8116C8.48 19.8216 2 15.6916 2 8.69156C2 5.60156 4.49 3.10156 7.56 3.10156C9.38 3.10156 10.99 3.98156 12 5.34156C13.01 3.98156 14.63 3.10156 16.44 3.10156C19.51 3.10156 22 5.60156 22 8.69156C22 15.6916 15.52 19.8216 12.62 20.8116Z"
                stroke="#292D32"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>

            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.39612 6.5H15.5961C18.9961 6.5 19.3361 8.09 19.5661 10.03L20.4661 17.53C20.7561 19.99 19.9961 22 16.4961 22H7.50612C3.99612 22 3.23612 19.99 3.53612 17.53L4.43613 10.03C4.65613 8.09 4.99612 6.5 8.39612 6.5Z"
                stroke="#292D32"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M8 8V4.5C8 3 9 2 10.5 2H13.5C15 2 16 3 16 4.5V8"
                stroke="#292D32"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M20.41 17.0312H8"
                stroke="#292D32"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>

            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.1625 10.87C12.0625 10.86 11.9425 10.86 11.8325 10.87C9.4525 10.79 7.5625 8.84 7.5625 6.44C7.5625 3.99 9.5425 2 12.0025 2C14.4525 2 16.4425 3.99 16.4425 6.44C16.4325 8.84 14.5425 10.79 12.1625 10.87Z"
                stroke="#292D32"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M7.15875 14.56C4.73875 16.18 4.73875 18.82 7.15875 20.43C9.90875 22.27 14.4188 22.27 17.1688 20.43C19.5888 18.81 19.5888 16.17 17.1688 14.56C14.4288 12.73 9.91875 12.73 7.15875 14.56Z"
                stroke="#292D32"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <select className={styles.languageSelect}>
              <option>ENG</option>
            </select>
          </div>
        </div>

        <nav className={styles.desktopNav}>
          <a href="#shop">SHOP</a>
          <a href="#skills">SKILLS</a>
          <a href="#stories">STORIES</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT US</a>
        </nav>

        {mobileMenuOpen && (
          <nav className={styles.mobileNav}>
            <a href="#shop">SHOP</a>
            <a href="#skills">SKILLS</a>
            <a href="#stories">STORIES</a>
            <a href="#about">ABOUT</a>
            <a href="#contact">CONTACT US</a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
