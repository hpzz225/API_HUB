import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaAngleRight,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  const mainNavLinks = [
    { to: "/marketplace", label: "APIs" },
    { to: "/node-tiers", label: "Node Tiers" },
    { to: "/news", label: "News" },
    { to: "/resource/faq", label: "FAQ & Terms" },
  ];

  return (
    <footer className="bg-black text-white">
      <div className="w-[97%] mx-auto py-6">
        {/* Top Section */}
        <div className="flex justify-between items-center border-b border-gray-600 pb-8">
          <Link to="/" className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold">
              API <span className="text-gray-400">HUB</span>
            </h1>
          </Link>

          <Link
            to="/marketplace"
            className="px-4 py-2 bg-white text-black rounded-md hover:bg-gray-800 hover:text-white transition-all flex items-center"
          >
            Browse all APIs
            <FaAngleRight size={16} className="ml-2" />
          </Link>
        </div>

        {/* Middle Section - 3 Columns */}
        <div className="flex flex-wrap justify-between gap-6 mt-8 pb-12 border-b border-gray-600">
          {/* About APIHub */}
          <div className="w-full md:w-[30%]">
            <h2 className="text-base font-semibold mb-4">About APIHub</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              APIHub democratizes API usage by providing a user-friendly, secure
              platform that bridges the gap between API providers and consumers.
              We simplify API management complexities, empowering users to
              unlock the full potential of APIs in our interconnected digital
              ecosystem.
            </p>
            <div className="flex items-center gap-2 text-gray-400">
              <FaEnvelope size={16} />
              <a
                href="mailto:apihubservice@gmail.com"
                className="hover:text-white transition-colors text-sm"
              >
                apihubservice@gmail.com
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="w-full md:w-[30%]">
            <h2 className="text-base font-semibold mb-4">Navigation</h2>
            <ul className="space-y-2 text-gray-400">
              {mainNavLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us */}
          <div className="w-full md:w-[30%]">
            <h2 className="text-base font-semibold mb-4">Connect With Us</h2>
            <div className="flex items-center gap-4 text-gray-400">
              {[
                { Icon: FaInstagram, href: "#", label: "Instagram" },
                { Icon: FaFacebookF, href: "#", label: "Facebook" },
                { Icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
                { Icon: FaTwitter, href: "#", label: "Twitter" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800"
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section - Centered Copyright */}
        <div className="mt-8 flex justify-center items-center">
          <p className="text-sm text-gray-400">
            © 2025 APIHub. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
