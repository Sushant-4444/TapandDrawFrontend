import React from 'react';
import { FaInstagram, FaYoutube } from 'react-icons/fa';
import { MdArrowForward } from 'react-icons/md';

const Footer = () => {
  return (
    <footer className="bg-[#fbfbfb] text-black px-8 py-12 border-t pt-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Newsletter Section */}
        <div>
          <h2 className="text-xl font-bold mb-2">Sign up for Newsletter</h2>
          <p className="mb-4 text-sm text-gray-600">
            Stay updated on the latest trends and exclusive offers.
          </p>
          <div className="flex items-center bg-gray-100 rounded-full p-1 w-full max-w-md">
            <input
              type="email"
              placeholder="Enter email address"
              className="flex-grow px-4 py-2 bg-transparent outline-none"
            />
            <button className="bg-black text-white p-2 rounded-full mr-1">
              <MdArrowForward size={20} />
            </button>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-col justify-start md:items-center">
          <h2 className="text-xl font-bold mb-2">Follow Us</h2>
          <div className="flex items-center space-x-4 text-lg">
            <a href="https://www.instagram.com/tapanddraw_clothing/" className="flex items-center gap-1 hover:underline">
              <FaInstagram /> INSTAGRAM
            </a>
            <span>-</span>
            <a href="https://www.youtube.com/@TapAndDraw" className="flex items-center gap-1 hover:underline">
              <FaYoutube /> YOUTUBE
            </a>
          </div>
        </div>

        {/* Information Links */}
        <div>
          <h2 className="text-xl font-bold mb-2">Information</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Condition</a></li>
            <li><a href="#">Shipping Policy</a></li>
            <li><a href="#">Return & Replacement Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t pt-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>© 2024-25 Tapanddraw | All Rights Reserved</p>
        <p>
          Design & Developed By{' '}
          <a href="" className="font-bold text-black hover:underline">Sushant Arora & Vipul Mishra</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
