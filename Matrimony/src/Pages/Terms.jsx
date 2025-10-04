export default function Terms() {
  return (
    <div className="min-vh-100 bg-light">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 to-purple-50 py-5 text-center">
        <div className="container">
          <h1 className="display-5 fw-bold text-dark">Terms of Service</h1>
          <p className="lead text-muted">
            Please read these terms carefully before using our services
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-5">
        <div className="container">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-3">1. Acceptance of Terms</h4>
              <p className="text-muted">
                By registering on PerfectMatch, you agree to abide by these
                terms and conditions.
              </p>

              <h4 className="fw-bold mb-3">2. Eligibility</h4>
              <p className="text-muted">
                You must be at least 18 years old and legally eligible to marry
                as per your country’s laws to use our services.
              </p>

              <h4 className="fw-bold mb-3">3. User Responsibilities</h4>
              <p className="text-muted">
                You agree to provide accurate information, respect other users,
                and not misuse the platform.
              </p>

              <h4 className="fw-bold mb-3">4. Account Security</h4>
              <p className="text-muted">
                You are responsible for maintaining the confidentiality of your
                account and password.
              </p>

              <h4 className="fw-bold mb-3">5. Termination</h4>
              <p className="text-muted">
                We reserve the right to suspend or terminate accounts found in
                violation of our policies.
              </p>

              <h4 className="fw-bold mb-3">6. Limitation of Liability</h4>
              <p className="text-muted">
                PerfectMatch is not responsible for any disputes or losses
                arising from matches made on the platform.
              </p>

              <h4 className="fw-bold mb-3">7. Contact</h4>
              <p className="text-muted">
                For any queries, reach us at:{" "}
                <strong>support@perfectmatch.com</strong>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
