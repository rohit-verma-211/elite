import { Link } from "react-router-dom";

export default function Footer() {
  const company = ["Home","About Us","People","Careers","Media & Press","Blog","CSR","Events","Investor Relations","Partner With Us","Contact Us"];
  const offerings = ["Stock Trading","Stock Market Research","IPO","Stock Market Learning","Mutual Funds","Investment Banking","Algo Trading","Financial Calculators","APIs"];
  const downloads = ["Trading Software","Account Opening Forms","Policies & Circulars","Investor Charter","PMS","Branch Details","AP Details","Advisory for Investors"];
  const assistance = ["Help Desk","Transfer Funds","FAQs","Trading Glossary","Margin Calculator"];
  const howToTrade = ["Online Trading","Call & Trade","Visit Office"];

  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8">

          {/* Brand */}
          <div className="w-full md:w-1/4 flex flex-col gap-4">
            <Link to="/">
              <img
                src="https://elitebrokedge.live/src/images/footer.jpg"
                alt="EliteBrokedge"
                className="h-10"
                onError={e => e.target.style.display = "none"}
              />
            </Link>
            <h2 className="text-xl font-bold">EliteBrokedge Securities</h2>
            <a href="tel:8178546213" className="text-blue-300 hover:text-white text-sm">+91 8655926062</a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=elitebrokedge@gmail.com" target="_blank" rel="noreferrer" className="text-blue-300 hover:text-white text-sm">
              Email: elitebrokedge@gmail.com
            </a>

            {/* Social icons using real URLs from original */}
            <div className="flex flex-wrap gap-2 mt-1">
              {[
                { alt: "Facebook",  src: "https://cdn.prod.website-files.com/649a7bd9d30be4bdd61239e5/64a28ca3a843a3c5c354521e_fb_icon.svg" },
                { alt: "Twitter",   src: "https://cdn.prod.website-files.com/649a7bd9d30be4bdd61239e5/64e8ab057c767aada023e596_twitter_icon.svg" },
                { alt: "Instagram", src: "https://cdn.prod.website-files.com/649a7bd9d30be4bdd61239e5/64a28e3f9af1f6039eee5412_instagram_icon.svg" },
                { alt: "Youtube",   src: "https://cdn.prod.website-files.com/649a7bd9d30be4bdd61239e5/64a28e7038dba40820a73c8d_yt_icon.svg" },
                { alt: "LinkedIn",  src: "https://cdn.prod.website-files.com/649a7bd9d30be4bdd61239e5/64a28ea1efa6065f4369ae84_linkedin_icon.svg", href: "https://www.linkedin.com/company/elitebrokedge/" },
                { alt: "Telegram",  src: "https://cdn.prod.website-files.com/649a7bd9d30be4bdd61239e5/64a28ecab0fc89c29d576e91_telegram_icon.svg" },
              ].map(s => (
                <a key={s.alt} href={s.href || "#"} target="_blank" rel="noreferrer">
                  <img src={s.src} alt={s.alt} className="h-8 w-8 hover:opacity-80 transition" />
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-2 mt-2">
              <a href="#" target="_blank" rel="noreferrer">
                <img src="https://cdn.prod.website-files.com/649a7bd9d30be4bdd61239e5/659f97377f92a9d5b2572d85_google_play.png" alt="Google Play" className="h-10" />
              </a>
              <a href="#" target="_blank" rel="noreferrer">
                <img src="https://cdn.prod.website-files.com/649a7bd9d30be4bdd61239e5/659f97615e983f345bd9d60f_app_store.png" alt="App Store" className="h-10" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="w-full md:w-3/4 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Company</h3>
              <ul className="space-y-2">
                {company.map(l => (
                  <li key={l}>
                    {l === "Careers"
                      ? <Link to="/careers" className="text-gray-300 hover:text-white text-sm">Careers</Link>
                      : <a href="#" className="text-gray-300 hover:text-white text-sm">{l}</a>
                    }
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Offerings</h3>
              <ul className="space-y-2">{offerings.map(l=><li key={l}><a href="#" className="text-gray-300 hover:text-white text-sm">{l}</a></li>)}</ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Downloads</h3>
              <ul className="space-y-2">{downloads.map(l=><li key={l}><a href="#" className="text-gray-300 hover:text-white text-sm">{l}</a></li>)}</ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Assistance</h3>
              <ul className="space-y-2">{assistance.map(l=><li key={l}><a href="#" className="text-gray-300 hover:text-white text-sm">{l}</a></li>)}</ul>
              <h3 className="text-lg font-bold mt-6 mb-4">HOW TO TRADE</h3>
              <ul className="space-y-2">{howToTrade.map(l=><li key={l}><a href="#" className="text-gray-300 hover:text-white text-sm">{l}</a></li>)}</ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 py-6 text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} EliteBrokedge Securities. All rights reserved.</p>
        <p className="mt-1 space-x-4">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Disclaimer</a>
        </p>
      </div>
    </footer>
  );
}
