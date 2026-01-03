"use client";

import Link from "next/link";
import { useState } from "react";
import { menuItems } from "./../data/sidebardata";

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (slug: string) => {
    setOpenMenu(openMenu === slug ? null : slug);
  };

  // Helper to generate link URLs
  const getLink = (itemSlug: string, subSlug?: string) =>
    subSlug ? `/${itemSlug}/${subSlug}` : `/${itemSlug}`;

  return (
    <div className="sidebar">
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
                  onClick={() => toggleMenu(item.slug)}
                >
                  {openMenu === item.slug ? "▲" : "▼"}
                </span>
              )}
            </div>

            {item.subMenu && (
              <ul className={`submenu ${openMenu === item.slug ? "open" : ""}`}>
                {item.subMenu.map((sub) => (
                  <li key={sub.slug}>
                    <Link href={getLink(item.slug, sub.slug)}>{sub.title}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
