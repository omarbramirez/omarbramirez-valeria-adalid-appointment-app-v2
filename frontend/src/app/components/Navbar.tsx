"use client";
import React, { useState } from 'react'
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
  return (
          <nav id="menu">
            <Link href="https://nutriologadalid.com/" id="logo" style={{ width: "25%" }}>
              <Image src="/logo002.png" alt="logo" width={200} height={80} />
            </Link>
            <i
              id="hamburger"
              className="fas fa-bars"
              onClick={() => setMenuOpen(!menuOpen)}
            ></i>

            <ul className="menu_options">
              <li><Link href="https://nutriologadalid.com/#services">Servicios</Link></li>
              <li><Link href="https://nutriologadalid.com/#testimonials">Testimoniales</Link></li>
              <li><Link href="https://nutriologadalid.com/#contact">Contacto</Link></li>
              <li><Link href="https://nutriologadalid.com/#aboutme">Sobre mí</Link></li>
              <li>
                <Link
                  href="https://valeria-adalid-appointment-app.herokuapp.com/"
                  className="products-button"
                >
                  Agenda tu Consulta
                </Link>
              </li>
            </ul>
                      <ul className={`_menu_options ${menuOpen ? "m_activate" : ""}`}>
            <li><Link href="https://nutriologadalid.com/services">Servicios</Link></li>
            <li><Link href="https://nutriologadalid.com/testimonials">Testimoniales</Link></li>
            <li><Link href="https://nutriologadalid.com/contact">Contacto</Link></li>
            <li><Link href="https://nutriologadalid.com/aboutme">Sobre mí</Link></li>
            <li>
              <Link
                href="https://valeria-adalid-appointment-app.herokuapp.com/"
                className="products-button"
                style={{ backgroundColor: "transparent" }}
              >
                Agenda tu Consulta
              </Link>
            </li>
            <ul>
              <li className="f_icon">
                <Link href="https://www.instagram.com/consulta_nutri/" target="_blank" className="fab fa-instagram" />
              </li>
              <li className="f_icon">
                <Link href="https://www.facebook.com/nutriologavaleria.adalid" target="_blank" className="fab fa-facebook-f" />
              </li>
              <li className="f_icon">
                <Link href="https://www.tiktok.com/@nutrivaleria8" target="_blank" className="fab fa-tiktok" />
              </li>
            </ul>
          </ul>
          </nav>
  )
}

export default Navbar
