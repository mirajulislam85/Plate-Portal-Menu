import React from "react";

const About = () => {
  return (
    <div>
      {/* About Section */}
      <section className="bg-orange-50 py-16 px-8 text-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6 text-orange-600 text-center">
            About Plate Portal
          </h2>
          <p className="text-lg leading-relaxed mb-4">
            Plate Portal is your digital restaurant solution, offering seamless
            menu browsing, quick QR-based order summaries, and smooth payment
            integration. Designed with modern technologies, Plate Portal ensures
            fast performance and an intuitive interface to enhance your dining
            experience – whether you are a customer or managing the restaurant.
          </p>
          <p className="text-lg leading-relaxed">
            Our mission is to make dining smarter, faster, and more delightful.
            Say goodbye to paper menus and slow service — Plate Portal puts
            everything you need at your fingertips.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-8 bg-white text-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 text-orange-600">
            Why Choose Plate Portal?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold mb-4">Easy QR Orders</h3>
              <p>
                Customers scan a QR code to browse the menu, place orders, and
                view their summary instantly — no waiters needed.
              </p>
            </div>
            <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold mb-4">Secure Payments</h3>
              <p>
                Integrated secure payment gateways make it easy to pay with
                cards or mobile wallets right from the table.
              </p>
            </div>
            <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold mb-4">Fast & Reliable</h3>
              <p>
                Our platform is built for speed and reliability, ensuring smooth
                operation for busy restaurants and happy customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-16 px-8 bg-gray-900 text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to experience smart dining?
        </h2>
        <p className="mb-8 text-lg max-w-xl mx-auto">
          Join thousands of happy customers and restaurants transforming the
          dining experience.
        </p>
        <a
          href="/menu"
          className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 px-8 rounded-full transition"
        >
          Get Started Now
        </a>
      </section>
    </div>
  );
};

export default About;
