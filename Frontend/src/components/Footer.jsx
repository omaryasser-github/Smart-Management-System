import Logo from "./logo";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-indigo-900 to-blue-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* TOP SECTION */}
        <div className="flex flex-col items-center gap-6">
          {/* LOGO */}
           <Logo className="text-white "/>

          {/* SUBSCRIBE */}
          <div className="flex w-full max-w-md gap-4">
            <input
              type="email"
              placeholder="Enter your mail"
              className="flex-1 px-4 py-3 rounded-l-md text-black focus:outline-none"
            />
            <button className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-r-md transition">
              Subscribe
            </button>
          </div>

          {/* NAV LINKS */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-200">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Services</a>
            <a href="#">Get in touch</a>
            <a href="#">FAQs</a>
          </div>
        </div>

        {/* DIVIDER */}
        <hr className="my-10 border-white/20" />

        {/* BOTTOM SECTION */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm">

          {/* LANGUAGES */}
          <div className="flex gap-3">
            <button className="px-3 py-1 rounded-md bg-purple-600 text-white text-xs">
              English
            </button>
            <button className="text-gray-300 text-xs hover:text-white">
              French
            </button>
            <button className="text-gray-300 text-xs hover:text-white">
             Dutech
            </button>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4">
            <a className="w-9 h-9 border border-white/40 rounded-full flex items-center justify-center hover:bg-white/10">
              in
            </a>
            <a className="w-9 h-9 border border-white/40 rounded-full flex items-center justify-center hover:bg-white/10">
              IG
            </a>
            <a className="w-9 h-9 border border-white/40 rounded-full flex items-center justify-center hover:bg-white/10">
              f
            </a>
          </div>

          {/* COPYRIGHT */}
          <p className="text-gray-300 text-xs text-center md:text-right">
            Non Copyrighted © 2023 Upload by rich technologies
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
