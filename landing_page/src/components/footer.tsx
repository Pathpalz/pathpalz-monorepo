import Image from "next/image";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#303030] text-white py-10 px-6 md:px-16 border-t border-gray-200 mt-16">
      <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-10">
            <Image
              className=""
              src="/logo.png"
              alt="Next.js logo"
              width={100}
              height={40}
              priority
            />
          </div>
          <div className="flex items-start gap-2  mb-2">
            <FaMapMarkerAlt className="text-primary mt-1" />
            <span>www.martzync.com</span>
          </div>
          <div className="flex items-start gap-2  mb-2">
            <FaEnvelope className="text-primary mt-1" />
            <span> support@martzync.com</span>
          </div>
          <div className="flex items-start gap-3 ">
            Follow Us
            <a
              href="https://www.facebook.com/share/9PJAXtE674E9TaTN/?mibextid=qi2Omg"
              target="_blank"
            >
              <FaFacebook className="text-primary mt-1" />
            </a>
            <a
              href="https://www.instagram.com/pathpalz?igsh=MWE1NjBmeG41Y3U5aA=="
              target="_blank"
            >
              <FaInstagram className="text-primary mt-1" />
            </a>
            <a
              href="https://www.linkedin.com/company/pathpalz/"
              target="_blank"
            >
              <FaLinkedin className="text-primary mt-1" />
            </a>
            <a
              href="https://www.tiktok.com/@pathpalz?_t=ZN-8zc66kKnlzS&_r=1"
              target="_blank"
            >
              <FaTiktok className="text-primary mt-1" />
            </a>
          </div>
        </div>

        {/* <div>
          <h4 className="font-[600] text-lg text-black mb-3">Company</h4>
          <ul className="space-y-2 text-gray-600 ">
            <li>
              <a href="#">Marketplace</a>
            </li>
            <li>
              <a href="#">About us</a>
            </li>
            <li>
              <a href="#">Blog</a>
            </li>
            <li>
              <a href="#">FAQs</a>
            </li>
            <li>
              <a href="#">Contact us</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-lg text-black mb-3">Community</h4>
          <ul className="space-y-2 text-gray-600 ">
            <li>
              <a href="#">Vendor hub</a>
            </li>
            <li>
              <a href="#">Share our dreams</a>
            </li>
            <li>
              <a href="#">Delivery partnership</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-lg text-black mb-3">Legal</h4>
          <ul className="space-y-2 text-gray-600 ">
            <li>
              <a href="#">Terms of service</a>
            </li>
            <li>
              <a href="#">Privacy policy</a>
            </li>
          </ul>
        </div> */}
      </div>

      <div className="text-center   mt-10">
        © 2025 Martzync. All Rights Reserved
      </div>
    </footer>
  );
}
