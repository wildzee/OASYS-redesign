import Logo from "./logo";
import Image from "next/image";
import FooterIllustration from "@/public/images/footer-illustration.svg";

export default function Footer() {
  return (
    <footer>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -translate-x-1/2"
          aria-hidden="true"
        >
          <Image
            className="max-w-none"
            src={FooterIllustration}
            width={1076}
            height={378}
            alt="Footer illustration"
          />
        </div>
        <div className="grid grid-cols-2 justify-between gap-12 py-8 sm:grid-rows-[auto_auto] md:grid-cols-4 md:grid-rows-[auto_auto] md:py-12 lg:grid-cols-[repeat(4,minmax(0,140px))_1fr] lg:grid-rows-1 xl:gap-20">
          {/* 1st block - HR & Payroll Solutions */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">HR & Payroll Solutions</h3>
            <ul className="space-y-2 text-sm">
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">OASYS H2A</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">OASYS eHCM</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">OASYS Enterprise</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">OASYS Standard</a></li>
            </ul>
            <div className="pt-2">
              <h4 className="text-sm font-medium text-gray-200 mb-2">Mobile Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">OASYS H2A App</a></li>
              </ul>
            </div>
            <div className="pt-2">
              <h4 className="text-sm font-medium text-gray-200 mb-2">Biometric Systems</h4>
              <ul className="space-y-2 text-sm">
                <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">OASYS DMM</a></li>
              </ul>
            </div>
          </div>

          {/* 2nd block - Business Wide Solutions */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">Business Wide Solutions</h3>
            <ul className="space-y-2 text-sm">
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Meal Management</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Casual Employee Management</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Workflow Management</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Time & Labor Management</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Fixed Asset Management</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Process Management</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Workforce Budgeting</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Accommodation Management</a></li>
            </ul>
          </div>

          {/* 3rd block - Services & Support */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">Services & Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Implementation Services</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Product Training</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Support Services</a></li>
              <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Cloud Services</a></li>
            </ul>
            <div className="pt-2">
              <h4 className="text-sm font-medium text-gray-200 mb-2">About OASYS</h4>
              <ul className="space-y-2 text-sm">
                <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Company Information</a></li>
                <li><a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Careers</a></li>
              </ul>
            </div>
          </div>

          {/* 4th block - Contact Us */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">Contact Us</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-gray-200 font-medium mb-1">United Arab Emirates</p>
                <p className="text-indigo-200/65">+97143577666</p>
              </div>
              <div>
                <p className="text-gray-200 font-medium mb-1">State of Qatar</p>
                <p className="text-indigo-200/65">+97440363940</p>
              </div>
              <div>
                <a className="text-indigo-200/65 transition hover:text-indigo-500" href="#0">Contact Us</a>
              </div>
            </div>
          </div>

          {/* 5th block - Logo and Copyright */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 lg:text-right">
            <div className="mb-3">
              <Logo />
              <p className="text-sm text-indigo-200/65 mt-2">Evolving HR Solutions Since 1996</p>
            </div>
            <div className="text-sm">
              <p className="mb-3 text-indigo-200/65">© 2025 OASYS. All rights reserved.</p>
              <ul className="inline-flex gap-1">
                <li>
                  <a className="flex items-center justify-center text-indigo-500 transition hover:text-indigo-400" href="#0" aria-label="Facebook">
                    <svg className="h-8 w-8 fill-current" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.023 24L14 17h-3v-3h3v-2c0-2.7 1.672-4 4.08-4 1.153 0 2.144.086 2.433.124v2.821h-1.67c-1.31 0-1.563.623-1.563 1.536V14H21l-1 3h-2.72v7h-3.257z"/>
                    </svg>
                  </a>
                </li>
                <li>
                  <a className="flex items-center justify-center text-indigo-500 transition hover:text-indigo-400" href="#0" aria-label="LinkedIn">
                    <svg className="h-8 w-8 fill-current" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                      <path d="M23.3 8H8.7c-.4 0-.7.3-.7.7v14.7c0 .3.3.6.7.6h14.7c.4 0 .7-.3.7-.7V8.7c-.1-.4-.4-.7-.8-.7zM12.7 21.6h-2.3V14.4h2.4v7.2h-.1zM11.6 13.5c-.8 0-1.4-.7-1.4-1.4s.6-1.4 1.4-1.4 1.4.6 1.4 1.4-.6 1.4-1.4 1.4zm10 8.1h-2.4v-3.7c0-.9 0-2-1.2-2s-1.4 1-1.4 2v3.8h-2.4V14.4h2.3V15.4s.4-.6 1.5-.6c1.6 0 1.9 1 1.9 2.3v4.6-.1z"/>
                    </svg>
                  </a>
                </li>
                <li>
                  <a className="flex items-center justify-center text-indigo-500 transition hover:text-indigo-400" href="#0" aria-label="Instagram">
                    <svg className="h-8 w-8 fill-current" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 8.2c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 13c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5z"/>
                      <circle cx="24.4" cy="7.6" r="1.9"/>
                      <path d="M16 4c-3.3 0-3.7 0-5 .1s-2.2.2-3 .5c-.8.3-1.5.7-2.2 1.4S4.9 7.2 4.6 8c-.3.8-.4 1.7-.5 3S4 14.7 4 16s0 3.7.1 5 .2 2.2.5 3c.3.8.7 1.5 1.4 2.2s1.4 1.1 2.2 1.4c.8.3 1.7.4 3 .5s1.7.1 5 .1 3.7 0 5-.1 2.2-.2 3-.5c.8-.3 1.5-.7 2.2-1.4s1.1-1.4 1.4-2.2c.3-.8.4-1.7.5-3s.1-1.7.1-5 0-3.7-.1-5-.2-2.2-.5-3c-.3-.8-.7-1.5-1.4-2.2S24.8 4.9 24 4.6c-.8-.3-1.7-.4-3-.5S19.3 4 16 4zm0 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9s.7.8.9 1.4c.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4s-.8.7-1.4.9c-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9s-.7-.8-.9-1.4c-.2-.4-.3-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4s.8-.7 1.4-.9c.4-.2 1-.3 2.2-.4 1.3-.1 1.7-.1 4.9-.1z"/>
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}