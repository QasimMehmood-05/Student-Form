import React from 'react'

const Footer = () => {
  return (
    <>
      
      {/* FOOTER */}
      <footer className="border-t border-black/10 bg-white">

        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:px-7 md:flex-row md:items-center md:justify-between lg:px-8">

          <div>
            <h3 className="font-bold ">
              StudySync
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Connecting students through shared knowledge.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600">
            <a href="#" className="hover:text-primary">About</a>
            <a href="#" className="hover:text-primary">Resources</a>
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Contact</a>
          </nav>

          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} StudySync. All rights reserved.
          </p>

        </div>
      </footer>
    </>
  )
}

export default Footer
