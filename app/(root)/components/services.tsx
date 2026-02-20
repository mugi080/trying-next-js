// Service.tsx
export default function Service() {
  return (
    <section
      id="services"
      className="min-h-screen bg-gray-800 text-white flex flex-col justify-center items-center px-6 sm:px-10"
    >
      <div className="max-w-5xl text-center">
        <h2 className="text-4xl font-bold mb-6">Our Services</h2>
        <p className="text-gray-300 text-lg sm:text-xl mb-12">
          We provide high-quality solutions to help your business grow. Explore our services below.
        </p>

        {/* Example Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div className="bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-2">Service One</h3>
            <p className="text-gray-300">
              Brief description of Service One. Explain what makes it unique.
            </p>
          </div>

          <div className="bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-2">Service Two</h3>
            <p className="text-gray-300">
              Brief description of Service Two. Highlight the value it provides.
            </p>
          </div>

          <div className="bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-2">Service Three</h3>
            <p className="text-gray-300">
              Brief description of Service Three. Add key benefits or features.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
