import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-mark"><span>by</span> Brynn Rileigh</p>
      <div className="footer-row">
        <p>Based in Virginia and wherever you take me</p>
        <nav aria-label="Footer">
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/elopements">Elopements</Link>
          <Link href="/about">About</Link>
          <Link href="/inquire">Inquire</Link>
          <a href={site.instagram}>Instagram</a>
        </nav>
      </div>
    </footer>
  );
}
