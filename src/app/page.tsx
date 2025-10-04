export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-blue-50 via-green-50 to-white text-gray-900 flex flex-col">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-6 bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-md">
        <h1 className="text-2xl font-extrabold tracking-tight">MediCare+</h1>
        <nav className="hidden md:flex space-x-6 font-medium">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Services</a>
          <a href="#" className="hover:underline">Doctors</a>
          <a href="#" className="hover:underline">Contact</a>
        </nav>
        <button className="px-4 py-2 bg-white text-blue-700 rounded-lg font-semibold hover:bg-gray-100">
          Book Appointment
        </button>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row flex-grow items-center justify-center px-10 py-16">
        {/* Left Content */}
        <div className="flex flex-col space-y-6 md:w-1/2">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Your Health, <span className="text-green-600">Our Priority</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-lg">
            At MediCare+, we provide trusted medical services with expert doctors 
            and state-of-the-art facilities for you and your family’s health.
          </p>
          <div className="flex space-x-4">
            <button className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-lg hover:opacity-90">
              Get Started
            </button>
            <button className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/2966/2966488.png" 
            alt="Medical Illustration"
            className="w-72 md:w-96"
          />
        </div>
      </section>

      {/* Services Section */}
      <section className="px-10 py-16 bg-gradient-to-br from-green-50 via-blue-50 to-white">
        <h3 className="text-3xl font-bold text-center text-blue-700 mb-10">Our Services</h3>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Service 1 */}
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <h4 className="text-xl font-bold text-green-600">General Checkup</h4>
            <p className="text-gray-600 mt-2">Regular health checkups to keep you fit and healthy.</p>
          </div>
          {/* Service 2 */}
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <h4 className="text-xl font-bold text-green-600">Specialist Doctors</h4>
            <p className="text-gray-600 mt-2">Consult with top medical specialists for every need.</p>
          </div>
          {/* Service 3 */}
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <h4 className="text-xl font-bold text-green-600">Emergency Care</h4>
            <p className="text-gray-600 mt-2">24/7 emergency services for urgent medical help.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-600 to-green-600 py-6 text-center text-white mt-10">
        <p>&copy; {new Date().getFullYear()} MediCare+. All rights reserved.</p>
      </footer>
    </div>
  );
}
