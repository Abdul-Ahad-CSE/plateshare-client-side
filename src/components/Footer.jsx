import React from "react";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="text-base-content p-10 bg-[radial-gradient(circle_at_20%_80%,rgba(255,182,153,0.3)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(255,244,214,0.5)_0%,transparent_50%),radial-gradient(circle_at_40%_40%,rgba(255,182,153,0.1)_0%,transparent_50%)]">
      <div className="footer sm:footer-horizontal max-w-7xl mx-auto">
        {/* Logo + Small Intro */}
        <aside>
          <img className="w-32 h-16 object-contain" src={logo} alt="logo" />
          <p className="mt-2 text-sm leading-relaxed max-w-xs">
            Community Food Sharing Hub
            <br />
            Connecting surplus food with people who need it.
          </p>
        </aside>

        {/* Services */}
        <nav>
          <h6 className="footer-title text-black">Services</h6>
          <a className="link link-hover text-black/90">Food Listings</a>
          <a className="link link-hover text-black/90">Community Drives</a>
          <a className="link link-hover text-black/90">Volunteer</a>
          <a className="link link-hover text-black/90">Donation Support</a>
        </nav>

        {/* Company */}
        <nav>
          <h6 className="footer-title text-black">About</h6>
          <a className="link link-hover text-black/90">Our Mission</a>
          <a className="link link-hover text-black/90">Team</a>
          <a className="link link-hover text-black/90">Contact</a>
          <a className="link link-hover text-black/90">News & Updates</a>
        </nav>

        {/* Legal */}
        <nav>
          <h6 className="footer-title text-black">Legal</h6>
          <a className="link link-hover text-black/90">Terms of Use</a>
          <a className="link link-hover text-black/90">Privacy Policy</a>
          <a className="link link-hover text-black/90">Cookie Policy</a>
        </nav>

        {/* Social Media Links - NEW SECTION */}
        <nav>
          <h6 className="footer-title text-black">Social</h6>
          <div className="grid grid-flow-col gap-4">
            {/* Facebook */}
            <a className="link link-hover text-black/90" href="#" aria-label="Facebook">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
              </svg>
            </a>

            {/* X (New Twitter) */}
            <a className="link link-hover text-black/90" href="#" aria-label="X">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
              </svg>
            </a>

            {/* YouTube */}
            <a className="link link-hover text-black/90" href="#" aria-label="YouTube">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
              </svg>
            </a>
          </div>
        </nav>
      </div>

      <p className="text-center mt-10 text-black/90 text-sm">
        © {new Date().getFullYear()} Community Food Sharing Hub — All rights
        reserved.
      </p>
    </footer>
  );
}