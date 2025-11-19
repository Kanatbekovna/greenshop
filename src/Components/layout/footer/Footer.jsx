import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer id="footer" className="bg-gray-100">
      <div className="container">
        <div className="footer py-6">
          <h4 className="font-semibold mb-3">Social Media</h4>
          <div className="flex gap-3 text-green-600 mb-3">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaLinkedinIn />
            <FaYoutube />
          </div>

          <p className="text-sm text-gray-600 mb-2">We accept</p>
          <div className="flex gap-2">
            <img src="/paypal.png" alt="PayPal" className="h-6" />
            <img src="/mastercard.png" alt="MasterCard" className="h-6" />
            <img src="/visa.png" alt="Visa" className="h-6" />
            <img src="/amex.png" alt="American Express" className="h-6" />
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm py-4 border-t">
        © 2025 GreenShop. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
