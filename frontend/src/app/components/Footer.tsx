import React from 'react'
import Link from "next/link";

const Footer = () => {
  return (
        <footer id="footer" className='w-full'>
          <ul>
            <li><Link href="https://www.instagram.com/consulta_nutri/" target="_blank" className="footer-link hide instagram">Instagram</Link></li>
            <li><Link href="https://www.facebook.com/nutriologavaleria.adalid" target="_blank" className="footer-link hide facebook">Facebook</Link></li>
            <li><Link href="https://www.tiktok.com/@nutrivaleria8" target="_blank" className="footer-link hide tiktok">Tiktok</Link></li>
          </ul>
          <p>
            <Link className="footer-link" href="https://nutriologadalid.com/privacypolicy">
              Políticas de privacidad
            </Link>
            <br /> &copy; {new Date().getFullYear()} NUTRIOLOGADALID.COM | Desarrollado por{" "}
            <Link href="https://omarbramirez.com" className="footer-link" target="_blank">
              Omar B Ramírez
            </Link>
          </p>
        </footer>
  )
}

export default Footer
