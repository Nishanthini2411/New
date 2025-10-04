export default function Help() {
  return (
    <div className="min-vh-100 bg-light">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 to-purple-50 py-5 text-center">
        <div className="container">
          <h1 className="display-5 fw-bold text-dark">Help Center</h1>
          <p className="lead text-muted">
            Find answers to common questions and get support
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-5">
        <div className="container">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-3">Frequently Asked Questions</h4>

              <h6 className="fw-bold">1. How do I create an account?</h6>
              <p className="text-muted">
                Click on the "Register" button, fill in your details, and verify your email to get started.
              </p>

              <h6 className="fw-bold">2. Is my data secure?</h6>
              <p className="text-muted">
                Yes, we use encryption and secure servers to protect your personal information.
              </p>

              <h6 className="fw-bold">3. Can I delete my account?</h6>
              <p className="text-muted">
                Yes, you can request account deletion anytime from your profile settings.
              </p>

              <h6 className="fw-bold">4. How do I contact support?</h6>
              <p className="text-muted">
                You can reach our support team through the contact form or email us directly.
              </p>
            </div>
          </div>

          {/* Contact Section */}
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-3">Need More Help?</h4>
              <p className="text-muted">
                If you couldn’t find the answer to your question, feel free to contact us:
              </p>
              <ul className="list-unstyled">
                <li>
                  📧 Email: <strong>support@perfectmatch.com</strong>
                </li>
                <li>
                  📞 Phone: <strong>+91 98765 43210</strong>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
