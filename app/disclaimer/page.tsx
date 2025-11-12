import LinkButton from '@/components/ui/LinkButton';

export default function DisclaimerPage() {
  return (
    <div className="bg-black min-h-screen">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="bg-gray-900 rounded-2xl p-10 md:p-12 border border-gray-700 shadow-xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Important Disclaimer</h1>
          
          <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">
                Mend is not a substitute for professional mental health care.
              </h2>
              <p>
                This platform is designed to support emotional healing and self-reflection through AI-guided digital reflection, but it does not provide medical diagnosis, treatment, or professional therapy services. The AI-generated reflections, content, and tools provided are for informational and supportive purposes only.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">
                Mental Health Emergencies
              </h2>
              <p>
                If you are experiencing a mental health emergency, crisis, or having thoughts of self-harm, please contact your local emergency services immediately.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">
                Professional Medical Advice
              </h2>
              <p>
                Always seek the advice of qualified healthcare providers, licensed therapists, or mental health professionals with any questions you may have regarding a medical or mental health condition. Never disregard professional medical advice or delay in seeking it because of information you have read or experienced on this platform.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">
                Limitation of Liability
              </h2>
              <p>
                By using Mend, you acknowledge that you understand these limitations and agree to use the platform responsibly. Mend, its operators, Bayview Hub, and all associated parties are not liable for any decisions made, actions taken, or consequences resulting from the use of content, AI-generated reflections, or features provided through this platform.
              </p>
            </div>

            <div className="bg-red-900/30 border-2 border-red-700 rounded-xl p-6 mt-8">
              <p className="text-red-200 font-semibold text-lg">
                ⚠️ If you are in immediate danger or experiencing a mental health crisis, please seek emergency medical attention immediately.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-700">
            <LinkButton href="/" variant="primary" size="md">
              Return to Home
            </LinkButton>
          </div>
        </div>
      </div>
    </div>
  );
}

