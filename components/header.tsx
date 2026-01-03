"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { headerMenu } from "../data/menuData";
import { FaChevronLeft, FaChevronRight, FaBell, FaUserCircle, FaBars } from "react-icons/fa";
import { menuItems } from "./../data/sidebardata";

export default function Header({
  sidebarOpen,
  setSidebarOpen,
}: {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const scrollRef = useRef<HTMLUListElement>(null);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const toggleSubMenu = (slug: string) =>
    setOpenSubMenu(openSubMenu === slug ? null : slug);

  const getLink = (itemSlug: string, subSlug?: string) =>
    subSlug ? `/${itemSlug}/${subSlug}` : `/${itemSlug}`;

  return (
    <header className="header-wrapper">
      {/* -------------------- TOP BAR -------------------- */}
      <div className="top-navbar">
        {/* Mobile toggle button */}
        {!sidebarOpen && (
          <button
            className="mobile-toggle-btn"
            onClick={(e) => {
              e.stopPropagation();
              setSidebarOpen(true);
            }}
          >
            <FaBars size={20} />
          </button>
        )}

        <div className="brand-div">
          <Link href="/" className="brand">
            Aladdin AI
          </Link>
        </div>

        <div className="search-div">
          <input type="text" placeholder="Search" className="search-input" />
        </div>

        <div className="right-div">
          <button className="create-btn">Create</button>
          
          <button className="icon-btn" aria-label="Notifications">
            <FaBell className="icon" />
          </button>

          <button className="icon-btn" aria-label="Profile">
            <FaUserCircle className="icon" />
          </button>
        </div>
      </div>

      {/* -------------------- SCROLLING MENU -------------------- */}
      <div className="scrolling-navbar">
        <button className="scroll-arrow left" onClick={() => scroll("left")}>
          <FaChevronLeft />
        </button>

        <ul className="menu-list" ref={scrollRef}>
          {headerMenu.map((item) => (
            <li key={item.href} className="menu-item">
              <Link href={item.href} className="menu-link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <button className="scroll-arrow right" onClick={() => scroll("right")}>
          <FaChevronRight />
        </button>
      </div>

      {/* -------------------- MOBILE SIDEBAR -------------------- */}
      {sidebarOpen && (
        <div
          className="mobile-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        >
          <div
            className="mobile-sidebar"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sidebar header */}
            <div className="mobile-sidebar-header">
              <button
                className="mobile-toggle-btn"
                onClick={() => setSidebarOpen(false)}
              >
                <FaBars size={20} />
              </button>
              <div className="brand-div">
                <Link href="/" className="brand">
                  Aladdin AI
                </Link>
              </div>
            </div>

            {/* Sidebar menu */}
            <ul className="sidebar-menu">
              {menuItems.map((item) => (
                <li key={item.slug} className="menu-item">
                  <div className="menu-header">
                    <Link href={getLink(item.slug)} className="menu-title">
                      {item.title}
                    </Link>

                    {item.subMenu && (
                      <span
                        className="submenu-arrow"
                        onClick={() => toggleSubMenu(item.slug)}
                      >
                        {openSubMenu === item.slug ? "▲" : "▼"}
                      </span>
                    )}
                  </div>

                  {item.subMenu && (
                    <ul className={`submenu ${openSubMenu === item.slug ? "open" : ""}`}>
                      {item.subMenu.map((sub) => (
                        <li key={sub.slug}>
                          <Link href={getLink(item.slug, sub.slug)} className="menu-title">
                            {sub.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
