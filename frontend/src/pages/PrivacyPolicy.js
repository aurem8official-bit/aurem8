import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white pt-24">
      <section className="py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <Link 
            to="/" 
            className="text-sm font-['Outfit',sans-serif] text-[#C19B76] hover:text-[#A6825B] transition-colors mb-8 inline-block"
            data-testid="back-home"
          >
            &larr; Back to Home
          </Link>
          
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight leading-tight text-[#0A0A0A] mb-12">
            Privacy Policy
          </h1>
          
          <div className="space-y-8 font-['Manrope',sans-serif]">
            <div>
              <h2 className="text-xl font-medium text-[#0A0A0A] mb-3">1. Introduction</h2>
              <p className="text-base font-light leading-relaxed text-[#52525B]">
                AUREM8 LTD ("we", "our", "us") is committed to protecting your personal data and privacy. This Privacy Policy explains how we collect, use, and protect your information when you visit our website and use our services.
              </p>
            </div>
            
            <div>
              <h2 className="text-xl font-medium text-[#0A0A0A] mb-3">2. Company Information</h2>
              <p className="text-base font-light leading-relaxed text-[#52525B]">
                AUREM8 LTD<br />
                71-75 Shelton Street, Covent Garden<br />
                London, WC2H 9JQ, United Kingdom<br />
                Company No: 17045301<br />
                Contact: info@aurem8.com
              </p>
            </div>
            
            <div>
              <h2 className="text-xl font-medium text-[#0A0A0A] mb-3">3. Data We Collect</h2>
              <p className="text-base font-light leading-relaxed text-[#52525B]">
                We may collect personal information such as your name, email address, and payment details when you purchase our products or subscribe to our services. We also collect usage data through cookies and analytics tools.
              </p>
            </div>
            
            <div>
              <h2 className="text-xl font-medium text-[#0A0A0A] mb-3">4. How We Use Your Data</h2>
              <p className="text-base font-light leading-relaxed text-[#52525B]">
                Your data is used to provide and improve our services, process transactions, send communications about our products, and comply with legal obligations.
              </p>
            </div>
            
            <div>
              <h2 className="text-xl font-medium text-[#0A0A0A] mb-3">5. Your Rights</h2>
              <p className="text-base font-light leading-relaxed text-[#52525B]">
                You have the right to access, correct, or delete your personal data. For any privacy-related inquiries, please contact us at info@aurem8.com.
              </p>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-black/5">
            <p className="text-xs text-[#A1A1AA] font-['Manrope',sans-serif]">
              Last updated: {new Date().getFullYear()}. For the full privacy policy, please visit{' '}
              <a 
                href="https://aurem8.com/privacy-policy/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#C19B76] hover:text-[#A6825B] transition-colors"
                data-testid="original-privacy-link"
              >
                aurem8.com/privacy-policy
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
