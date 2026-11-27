import Link from "next/link";
import { QrCode } from "lucide-react";
import { categories, categoryDirectory } from "@/data/categories";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";

const customerService = ["Help Centre", "Anais Cares", "Payment Methods", "AnaisPay", "Anais Coins", "Order Tracking", "Free Shipping", "Return & Refund", "Anais Guarantee"];
const about = ["About Us", "Anais Blog", "Anais Careers", "Policies", "Privacy Policy", "Anais Mall", "Seller Centre", "Flash Deals", "Media Contact"];
const payments = ["Cash on Delivery", "Credit Card", "Debit Card", "Bank Transfer", "E-Wallet", "Pay Later"];
const logistics = ["Anais Express", "Standard Delivery", "Same Day", "Pick-up Point"];
const apps = ["App Store", "Google Play", "AppGallery"];

const heading = "mb-4 text-xs font-bold uppercase text-ink";
const link = "text-ink-2 transition-colors duration-100 hover:text-brand-strong";
const chip = "grid h-8 place-items-center rounded-xs bg-white px-1.5 text-center text-[11px] leading-tight font-medium text-ink-2 shadow-card";

export function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-brand bg-[#fbfbfb] text-xs">
      <section aria-labelledby="footer-categories" className="page-container py-10">
        <h2 id="footer-categories" className="mb-5 text-base font-bold text-ink-2">Categories</h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-5">
          {categoryDirectory.map(({ slug, links }) => {
            const name = categories.find((c) => c.slug === slug)?.name ?? slug;
            return (
              <div key={slug}>
                <h3 className="mb-1.5 font-bold uppercase text-ink-2">
                  <Link href={`/search?category=${slug}`} className={link}>{name}</Link>
                </h3>
                <p className="leading-5">
                  {links.map((l, i) => (
                    <span key={l}>
                      {i > 0 && <span aria-hidden="true" className="text-ink-3/50"> | </span>}
                      <Link href={`/search?category=${slug}&keyword=${encodeURIComponent(l)}`} className={link}>{l}</Link>
                    </span>
                  ))}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="border-t border-line">
        <div className="page-container grid grid-cols-2 gap-8 py-10 md:grid-cols-5">
          <nav aria-labelledby="f-cs">
            <h2 id="f-cs" className={heading}>Customer Service</h2>
            <ul className="space-y-3">{customerService.map((t) => <li key={t}><Link href="#" className={link}>{t}</Link></li>)}</ul>
          </nav>
          <nav aria-labelledby="f-about">
            <h2 id="f-about" className={heading}>About Anais</h2>
            <ul className="space-y-3">{about.map((t) => <li key={t}><Link href="#" className={link}>{t}</Link></li>)}</ul>
          </nav>
          <div>
            <h2 className={heading}>Payment</h2>
            <ul className="grid grid-cols-3 gap-2">{payments.map((t) => <li key={t} className={chip}>{t}</li>)}</ul>
            <h2 className={`${heading} mt-6`}>Logistics</h2>
            <ul className="grid grid-cols-3 gap-2">{logistics.map((t) => <li key={t} className={chip}>{t}</li>)}</ul>
          </div>
          <nav aria-labelledby="f-follow">
            <h2 id="f-follow" className={heading}>Follow Us</h2>
            <ul className="space-y-3">
              <li><a href="#" className={`${link} flex items-center gap-2`}><FacebookIcon className="size-4 text-ink-2" inner="#fbfbfb" /> Facebook</a></li>
              <li><a href="#" className={`${link} flex items-center gap-2`}><InstagramIcon className="size-4" /> Instagram</a></li>
            </ul>
          </nav>
          <div>
            <h2 className={heading}>Anais App Download</h2>
            <div className="flex gap-3">
              <div className="grid size-20 place-items-center rounded-xs bg-white shadow-card" aria-label="QR code to download the Anais app" role="img">
                <QrCode className="size-16 text-ink" aria-hidden="true" />
              </div>
              <ul className="flex flex-col justify-between">
                {apps.map((a) => (
                  <li key={a}><a href="#" className={`${chip} px-3 hover:text-brand-strong`}>{a}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <p className="border-t border-line py-8 text-center text-ink-3">© 2026 Anais. All Rights Reserved.</p>
    </footer>
  );
}
