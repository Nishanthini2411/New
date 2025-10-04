import { useState } from "react";
import { Star, X } from "lucide-react";

export default function StoriesPage() {
  const testimonials = [
    {
      name: "Priya & Arjun",
      location: "Mumbai",
      story:
        "We found each other through this platform and got married last year. Thank you for helping us find true love!",
      image:
        "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Sneha & Rahul",
      location: "Delhi",
      story:
        "The detailed profiles and advanced search helped us find our perfect match. Highly recommended!",
      image:
        "https://images.pexels.com/photos/1024992/pexels-photo-1024992.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Aisha & Varun",
      location: "Chennai",
      story:
        "The privacy features and verified profiles gave us confidence. We met, fell in love, and tied the knot happily.",
      image:
        "https://images.pexels.com/photos/1024994/pexels-photo-1024994.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
  ];

  const [selectedStory, setSelectedStory] = useState(null);

  return (
    <div className="min-vh-100 bg-light">
      {/* Header */}
      <section className="bg-gradient-to-br from-pink-50 to-purple-50 py-5 text-center">
        <div className="container">
          <h1 className="display-5 fw-bold text-dark">Success Stories</h1>
          <p className="lead text-muted">
            Real couples who found love through PerfectMatch ❤️
          </p>
        </div>
      </section>

      {/* Story Cards */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4 justify-content-center">
            {testimonials.map((t, i) => (
              <div className="col-md-6 col-lg-4" key={i}>
                <div
                  className="card shadow-sm border-0 h-100 cursor-pointer hover:shadow-lg transition duration-300"
                  onClick={() => setSelectedStory(t)}
                >
                  <img
                    src={t.image}
                    alt={t.name}
                    className="card-img-top"
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5 className="fw-bold">{t.name}</h5>
                    <small className="text-muted">{t.location}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedStory && (
        <div className="fixed inset-0 z-50 flex justify-center items-start bg-black bg-opacity-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mt-8 animate-slide-down relative text-center">

            {/* Close Button */}
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
              onClick={() => setSelectedStory(null)}
            >
              <X size={24} />
            </button>

            {/* Centered Image */}
            <img
              src={selectedStory.image}
              alt={selectedStory.name}
              className="mx-auto w-32 h-32 rounded-full object-cover -mt-16 border-4 border-white shadow-md"
            />

            {/* Content */}
            <div className="p-5 pt-2">
              <h3 className="fw-bold text-lg">{selectedStory.name}</h3>
              <small className="text-gray-500">{selectedStory.location}</small>
              <p className="mt-3 text-gray-700">"{selectedStory.story}"</p>
              <div className="text-amber-500 mt-3 flex justify-center gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={18} fill="currentColor" />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .cursor-pointer { cursor: pointer; }
        .hover\\:shadow-lg:hover { box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
        .animate-slide-down { 
          animation: slideDown 0.3s ease-out; 
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
