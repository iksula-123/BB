import Link from "next/link";
import { Mail } from "lucide-react";
import "@/styles/footer.css";
export default function Footer() {
  return (
    <footer className="bb_footer">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-[80px]">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">

          {/* Quick Links */}

          <div>
            <h3 className="bb_footer_heading">Quick links</h3>

            <ul className="space-y-4 mt-6">
              <li>
                <Link href="/" className="bb_footer_link">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/contact" className="bb_footer_link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Compliance */}

          <div>
            <h3 className="bb_footer_heading">Compliance</h3>

            <ul className="space-y-4 mt-6">
              <li>
                <Link href="#" className="bb_footer_link">
                  Terms and Conditions
                </Link>
              </li>

              <li>
                <Link href="#" className="bb_footer_link">
                  GDPR
                </Link>
              </li>

              <li>
                <Link href="#" className="bb_footer_link">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}

          <div>
            <h3 className="bb_footer_heading">Connect with us</h3>

            <div className="mt-6">
              <a
                href="mailto:contact@bridgebeyond.in"
                className="bb_footer_link flex items-center gap-3"
              >
                <Mail size={18} />
                <span>Email: contact@bridgebeyond.in</span>
              </a>

              <a
                href="https://www.linkedin.com/company/bridgebeyond/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex mt-8"
              >                
              </a>
            </div>
          </div>

          {/* Office */}

          <div>
            <h3 className="bb_footer_heading">Offices</h3>

            <p className="bb_footer_address mt-6">
              <strong>India HQ:</strong> #401, Kushwah Chambers,
              <br />
              702 Makwana Rd. Gamdevi, Marol,
              Andheri (E),
              <br />
              Mumbai - 400 059, Maharashtra, India
            </p>
          </div>

        </div>

        {/* Divider */}

        <div className="bb_footer_divider" />

      </div>
    </footer>
  );
}