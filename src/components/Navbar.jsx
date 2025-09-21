import React, { useEffect, useState, useCallback } from "react";
import { Disclosure } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import '../App.css';
import '../index.css';

const navigation = [
  { name: "Home", id: "home", href: "#home" },
  { name: "About us", id: "about", href: "#about" },
  { name: "Services", id: "services", href: "#services" },
  { name: "Blog", id: "blog", href: "#blog" },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Navbar() {
  const [active, setActive] = useState("home");

  // Smooth scroll handler
  const handleClick = useCallback((e, href) => {
    if (!href?.startsWith("#")) return;
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    const sectionIds = navigation.map((n) => n.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -15% 0px",
        threshold: 0.25,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      sections.forEach((sec) => observer.unobserve(sec));
      observer.disconnect();
    };
  }, []);

  return (
    <Disclosure
      as="nav"
      className="sticky top-0 z-40 border-b border-gray-100 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60"
    >
      {({ open }) => (
        <>
          <div className="max-width mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative flex h-16 sm:h-20 items-center justify-between">
              {/* Mobile menu button */}
              <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                <Disclosure.Button className="group inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2196f3]">
                  <span className="sr-only">Open main menu</span>
                  {open ? (
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                  )}
                </Disclosure.Button>
              </div>

              <div className="flex flex-1 items-center justify-center sm:justify-start">
                <a href="#home" onClick={(e) => handleClick(e, "#home")} className="flex items-center">
                  <div className="text-2xl sm:text-[29px] poppins-bold text-sky-600">LOGO</div>
                </a>
              </div>

              <div className="hidden sm:flex sm:items-center gap-8 lg:gap-12 xl:gap-16">
                <nav className="hidden sm:flex sm:items-center gap-8 lg:gap-12 xl:gap-16">
                  {navigation.map((item) => {
                    const isActive = active === item.id;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onClick={(e) => handleClick(e, item.href)}
                        className={classNames(
                          "relative pl-5 text-sm sm:text-[16px] poppins-regular transition-colors whitespace-nowrap",
                          isActive
                            ? "text-[#2196f3]"
                            : "text-gray-700 hover:text-[#1090CB]"
                        )}
                        aria-current={isActive ? "page" : undefined}
                      >
                        <span
                          className={classNames(
                            "absolute left-1/4 top-[-3/5] -translate-x-1/2 w-2 h-2 ml-[-6px] rounded-full  transition-all",

                            isActive
                              ? "bg-teal-400 scale-100 opacity-100"
                              : "bg-teal-400 scale-0 opacity-0"
                          )}
                          aria-hidden="true"
                        />
                        {item.name}
                      </a>
                    );
                  })}
                </nav>

                <a
                  href="#contact"
                  onClick={(e) => handleClick(e, "#contact")}
                  className="inline-flex items-center justify-center 
                   w-[110px] sm:w-[125px] h-[38px] sm:h-[41px]
                   rounded-[6px] bg-[#1090CB] 
                   text-xs sm:text-[13px]
                   poppins-regular text-white shadow-sm 
                   hover:bg-[#1976d2] 
                   
                   focus-visible:outline-offset-2 focus-visible:outline-[#2196f3]
                   transition-colors"
                >
                  Contact us
                </a>
              </div>
            </div>
          </div>

          {/* Mobile panel */}
          <Disclosure.Panel className="sm:hidden border-t border-gray-100 bg-white/95">
            <div className="space-y-1 px-4 pb-4 pt-2">
              {navigation.map((item) => {
                const isActive = active === item.id;
                return (
                  <Disclosure.Button
                    key={item.id}
                    as="a"
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    className={classNames(
                      "block rounded-md px-3 py-2 text-base font-medium relative pl-5 transition-colors",
                      isActive
                        ? "bg-gray-100 text-[#2196f3]"
                        : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span
                      className={classNames(
                        "absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-all",
                        isActive ? "bg-teal-400" : "bg-transparent"
                      )}
                    />
                    {item.name}
                  </Disclosure.Button>
                );
              })}
              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={(e) => handleClick(e, "#contact")}
                  className="block w-full rounded-md bg-[#2196f3] px-3 py-2 text-center text-base font-semibold text-white hover:bg-[#1976d2] transition-colors"
                >
                  Contact us
                </a>
              </div>
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
}