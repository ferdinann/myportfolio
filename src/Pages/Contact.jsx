import { Mail, Phone, MapPin } from "lucide-react";
import SocialLinks from "../components/SocialLinks";

const ContactPage = () => {
  return (
    <section id="Contact" className="relative z-10 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-10 border-b border-[#D8CFC2]">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#7D5A3C] mb-2">
              04 · Inquiries &amp; Collaboration
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#1F1B18]">
              Contact <span className="italic font-normal">Me</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#685E54] max-w-md">
            Terbuka untuk peluang entry-level, magang, maupun kolaborasi proyek
            berbasis data.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#EAE3D7]/70 border border-[#D8CFC2] p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1B18]">
                Direct Contact
              </h3>
              <p className="text-sm text-[#5A5047] mt-1.5 leading-relaxed">
                Hubungi saya secara langsung melalui email atau nomor di bawah
                ini.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#D8CFC2] text-sm">
              <a
                href="mailto:ferdinantag8@gmail.com"
                className="flex items-center gap-3 text-[#1F1B18] hover:text-[#7D5A3C] transition-colors"
              >
                <span className="w-9 h-9 rounded-xl bg-[#FBF9F5] border border-[#D8CFC2] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#7D5A3C]" />
                </span>
                <span className="truncate font-medium">
                  ferdinantag8@gmail.com
                </span>
              </a>

              <a
                href="tel:+6283166896713"
                className="flex items-center gap-3 text-[#1F1B18] hover:text-[#7D5A3C] transition-colors"
              >
                <span className="w-9 h-9 rounded-xl bg-[#FBF9F5] border border-[#D8CFC2] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#7D5A3C]" />
                </span>
                <span className="font-medium tabular-nums">+62 831-6689-6713</span>
              </a>

              <div className="flex items-center gap-3 text-[#5A5047]">
                <span className="w-9 h-9 rounded-xl bg-[#FBF9F5] border border-[#D8CFC2] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#7D5A3C]" />
                </span>
                <span>Medan, Sumatera Utara · Indonesia</span>
              </div>
            </div>
          </div>

          {/* Social Profiles Card */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FBF9F5] border border-[#D8CFC2] p-6 sm:p-8">
            <SocialLinks />
          </div>
        </div>

        <footer className="mt-16 pt-6 border-t border-[#D8CFC2] space-y-5 text-xs text-[#685E54]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <span className="font-medium text-[#1F1B18]">
              Rekrutmen Kerja
            </span>
            <a
              href="mailto:ferdinantag8@gmail.com"
              className="hover:text-[#7D5A3C] transition-colors"
            >
              Hubungi via email
            </a>
            <span
              className="hidden sm:block h-4 border-l border-[#D8CFC2]"
              aria-hidden="true"
            />
            <span className="font-medium text-[#1F1B18]">
              Konsultasi Proyek / Jasa Freelance (Nexora)
            </span>
            <a
              href="https://nexora-steel-phi.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#7D5A3C] transition-colors"
            >
              Konsultasi di Nexora ↗
            </a>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <span>© 2026 Ferdinanta Ginting</span>
            <span>Medan, Sumatera Utara</span>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default ContactPage;