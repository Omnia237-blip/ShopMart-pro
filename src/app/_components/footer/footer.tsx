import Link from 'next/link'
import React from 'react'

export default function Footer() {
  return (
    <>
      <div className="py-20">
        {/* Footer */}
        <footer className=" text-gray-600 mt-25 pt-5 border-t-2 border-gray-200">
          <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-5 gap-8">

            {/* Logo & Description */}
            <div>
              <h1 className="text-black" ><Link href={'/'}><span className="px-3 py-0.5 rounded-lg text-white bg-black me-1.5">S </span >ShopMart</Link></h1>
              <p className="text-gray-500 text-sm mt-4">
                Your one-stop shop for all the latest products. Quality and affordability guaranteed!
              </p>
              <ul className="space-y-2 text-gray-800 text-sm mt-3 gap-2 flex flex-col">
                <li>123 Shop Street, Octoper City, DC 12345</li>
                <li>(+20) 01093333333</li>
                <li>support@shopmart.com</li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className=" font-bold text-black mb-4">SHOP</h4>
              <ul className="space-y-2">
                <li><a href="/categories" className="hover:text-black transition text-sm">Electronics</a></li>
                <li><a href="/categories" className="hover:text-black transition text-sm">Fashion</a></li>
                <li><a href="/categories" className="hover:text-black transition text-sm">Home & Garden</a></li>
                <li><a href="/categories" className="hover:text-black transition text-sm">Sports</a></li>
                <li><a href="/categories" className="hover:text-black transition text-sm">Deals</a></li>

              </ul>
            </div>

            {/* Support */}
            <div>
              <div>
                <h4 className=" font-bold text-black mb-4">CUSTOMER SERVICE</h4>
                <ul className="space-y-2">
                  <li><a href="/categories" className="hover:text-black transition text-sm">Contact Us</a></li>
                  <li><a href="/categories" className="hover:text-black transition text-sm">Help Center</a></li>
                  <li><a href="/categories" className="hover:text-black transition text-sm">Track Your Order</a></li>
                  <li><a href="/categories" className="hover:text-black transition text-sm">Returns & Exchanges</a></li>
                  <li><a href="/categories" className="hover:text-black transition text-sm">Size Guide</a></li>

                </ul>
              </div>
            </div>

            {/* ABOUT */}
            <div>
              <div>
                <h4 className=" font-bold text-black mb-4">ABOUT</h4>
                <ul className="space-y-2">
                  <li><a href="/categories" className="hover:text-black transition text-sm">About shopmart</a></li>
                  <li><a href="/categories" className="hover:text-black transition text-sm">Careers</a></li>
                  <li><a href="/categories" className="hover:text-black transition text-sm">Press</a></li>
                  <li><a href="/categories" className="hover:text-black transition text-sm">Investor Relations</a></li>
                  <li><a href="/categories" className="hover:text-black transition text-sm">Sustainability</a></li>

                </ul>
              </div>
            </div>

            {/* POLICIES */}
            <div>
              <h4 className=" font-bold text-black mb-4">POLICIES</h4>
              <ul className="space-y-2">
                <li><a href="/categories" className="hover:text-black transition text-sm">Privacy Policy</a></li>
                <li><a href="/categories" className="hover:text-black transition text-sm">Terms of Service</a></li>
                <li><a href="/categories" className="hover:text-black transition text-sm">Cookie Policy</a></li>
                <li><a href="/categories" className="hover:text-black transition text-sm">Shipping Policy</a></li>
                <li><a href="/categories" className="hover:text-black transition text-sm">Refund Policy</a></li>

              </ul>
            </div>

          </div>
        </footer>
      </div>
    </>
  )
}
