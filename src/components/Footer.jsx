import React from 'react'
import logo from '../assets/infotech-univ-logo-white.svg'

const Footer = () => {
  return (
    <footer className="bg-gray-900 px-8 pt-12 pb-8 tracking-wide">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 space-x-6 lg:grid-cols-6 gap-10">
          <div className="sm:col-span-3 max-w-sm">
            {/* <h4 className="text-base font-medium mb-6 text-white">About Us</h4> */}
            {/* <p className="text-slate-400 text-sm leading-relaxed">We provide high-quality, ready-to-use UI components and templates designed with modern web standards. Our goal is to help developers and designers build beautiful websites.</p> */}
            <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <img src={logo} className="h-8" alt="Infortech University Logo" />
                </a>
          </div>

          <div>
            <h4 className="text-base font-medium mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-white text-sm">Home</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm">Programs</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm">About Us</a>
              </li>
              
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-base font-medium mb-6 text-white">Contact Us</h4>
            <p className="text-slate-400 hover:text-white text-sm">info@infotech.edu</p>
            <p className="text-slate-400 hover:text-white text-sm">+63 912 3456 789</p>
            <p className="text-slate-400 hover:text-white text-sm">123 Main Street, Manila, Philippines</p>
          
          </div>

           <div className="space-y-4">
            <h4 className="text-base font-medium mb-6 text-white">Legal</h4>
            <p className="text-slate-400 hover:text-white text-sm">Privacy Policy</p>
            <p className="text-slate-400 hover:text-white text-sm">Terms & Condition</p>
          </div>

          
        </div>
        <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
        <div className="mt-16">
          <p className="text-slate-400 text-sm">© 2025 Infotech University. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer