import React from "react";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer
     className="text-base-content p-10 bg-[radial-gradient(circle_at_20%_80%,rgba(255,182,153,0.3)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(255,244,214,0.5)_0%,transparent_50%),radial-gradient(circle_at_40%_40%,rgba(255,182,153,0.1)_0%,transparent_50%)]"
    >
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
      </div>

      <p className="text-center mt-10 text-black/90 text-sm">
        © {new Date().getFullYear()} Community Food Sharing Hub — All rights
        reserved.
      </p>
    </footer>
  );
}
