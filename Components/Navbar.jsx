"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Navbar() {
  const pathname = usePathname();

  if (pathname === "/Login") return null;

  return (
    <nav className="relative bg-gray-800">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                <Link
                  href="/Login"
                  className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white"
                >
                  Login
                </Link>
                <Link
                  href="/About"
                  className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white"
                >
                  About
                </Link>
                <Link
                  href="/Contact"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                >
                  Contact
                </Link>
                <Link
                  href="/Products"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                >
                  Products
                </Link>
                <Link
                  href="/Incremental"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                >
                  Incremental
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-cente/r pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            <button className="relative flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">
              <Image
                src="/WhatsApp Image 2025-09-23 at 2.59.36 PM.jpeg"
                alt="Profile"
                className="size-8 rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10"
                width={32}
                height={32}
              />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
