export default function PrivacyPolicy() {
  return (
    <div className="min-vh-100 bg-light">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 to-purple-50 py-5 text-center">
        <div className="container">
          <h1 className="display-5 fw-bold text-dark">Privacy Policy</h1>
          <p className="lead text-muted">Your privacy is important to us</p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-5">
        <div className="container">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-3">1. Information We Collect</h4>
              <p className="text-muted">
                We collect personal information such as name, email, phone
                number, and profile details when you register or interact with
                our platform.
              </p>

              <h4 className="fw-bold mb-3">2. How We Use Your Information</h4>
              <p className="text-muted">
                Your data is used to provide matchmaking services, improve user
                experience, and communicate with you about updates or offers.
              </p>

              <h4 className="fw-bold mb-3">3. Data Security</h4>
              <p className="text-muted">
                We use industry-standard encryption and security practices to
                keep your data safe and prevent unauthorized access.
              </p>

              <h4 className="fw-bold mb-3">4. Sharing of Information</h4>
              <p className="text-muted">
                We do not sell your personal data. Information is only shared
                with trusted partners to provide better service.
              </p>

              <h4 className="fw-bold mb-3">5. Your Rights</h4>
              <p className="text-muted">
                You can access, update, or delete your information anytime by
                contacting our support team.
              </p>

              <h4 className="fw-bold mb-3">6. Contact Us</h4>
              <p className="text-muted">
                If you have any concerns about our privacy practices, please
                contact us at: <strong>support@perfectmatch.com</strong>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
