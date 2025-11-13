import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-gray-700 bg-black">
      <div className="container mx-auto px-4 py-16 flex flex-col items-center gap-12">
        <div className="w-full max-w-5xl grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white tracking-wide uppercase">Mend</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              An emotional healing ecosystem that unites AI-guided digital reflection
              with real-world art therapy and community connection.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wide uppercase">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link
                  href="/dashboard"
                  className="hover:text-tiffany-blue transition-colors"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-tiffany-blue transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-tiffany-blue transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wide uppercase">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-tiffany-blue transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-tiffany-blue transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/help"
                  className="hover:text-tiffany-blue transition-colors"
                >
                  Help Center
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wide uppercase">Connect</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a
                  href="mailto:support@mend.com"
                  className="hover:text-tiffany-blue transition-colors"
                >
                  support@mend.com
                </a>
              </li>
              <li>
                Bayview Hub
                <br />
                Mornington Peninsula
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Section - Centered */}
        <div className="border-t border-gray-700 pt-10 w-full">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h4 className="text-lg font-bold text-white tracking-wide uppercase">
              Important Disclaimer
            </h4>
            <div className="text-sm text-gray-300 leading-relaxed space-y-4">
              <p>
                <strong className="text-white">Mend is not a substitute for professional mental health care.</strong> This platform is designed to support emotional healing and self-reflection through AI-guided digital reflection, but it does not provide medical diagnosis, treatment, or professional therapy services. The AI-generated reflections, content, and tools provided are for informational and supportive purposes only.
              </p>
              <p>
                <strong className="text-white">Mental Health Emergencies:</strong> If you are experiencing a mental health emergency, crisis, or having thoughts of self-harm, please contact your local emergency services immediately.
              </p>
              <p>
                <strong className="text-white">Professional Medical Advice:</strong> Always seek the advice of qualified healthcare providers, licensed therapists, or mental health professionals with any questions you may have regarding a medical or mental health condition. Never disregard professional medical advice or delay in seeking it because of information you have read or experienced on this platform.
              </p>
              <p>
                <strong className="text-white">Limitation of Liability:</strong> By using Mend, you acknowledge that you understand these limitations and agree to use the platform responsibly. Mend, its operators, Bayview Hub, and all associated parties are not liable for any decisions made, actions taken, or consequences resulting from the use of content, AI-generated reflections, or features provided through this platform.
              </p>
              <p className="text-xs text-gray-400 italic pt-2">
                If you are in immediate danger or experiencing a mental health crisis, please seek emergency medical attention immediately.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 w-full flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
          <div className="text-center md:text-left">
            © {new Date().getFullYear()} Mend. All rights reserved.
          </div>
          <div className="flex gap-6 flex-wrap justify-center">
            <Link
              href="/privacy"
              className="hover:text-tiffany-blue transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-tiffany-blue transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/disclaimer"
              className="hover:text-tiffany-blue transition-colors"
            >
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

