import { Button } from './ui/button';

export function Footer() {
  return (
    <footer className="bg-[#232f3e] text-white mt-12">
      {/* Back to top */}
      <div className="bg-[#37475a] hover:bg-[#485769] cursor-pointer">
        <div className="max-w-[1500px] mx-auto px-4 py-4 text-center">
          <span className="text-sm">Back to top</span>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-[1500px] mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1 */}
          <div>
            <h4 className="mb-3">Get to Know Us</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Press Releases
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Shop Science
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="mb-3">Make Money with Us</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Sell on Shop
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Become an Affiliate
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Advertise Your Products
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Self-Publish with Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="mb-3">Shop Payment Products</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Shop Rewards Visa
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Shop Store Card
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Shop Secured Card
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Shop Credit Card
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="mb-3">Let Us Help You</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Your Account
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Your Orders
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Shipping Rates & Policies
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Returns & Replacements
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:underline">
                  Help
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-600">
        <div className="max-w-[1500px] mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">shop</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-300">
              <a href="#" className="hover:underline">
                Conditions of Use
              </a>
              <a href="#" className="hover:underline">
                Privacy Notice
              </a>
              <a href="#" className="hover:underline">
                Your Ads Privacy Choices
              </a>
            </div>
            <div className="text-sm text-gray-300">
              © 2025, Shop.com, Inc. or its affiliates
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
