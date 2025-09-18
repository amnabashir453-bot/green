"use client";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-blue-600 to-yellow-500 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-bold text-white">EduVision</h1>
          <ul className="flex space-x-6 font-medium text-white">
            <li><a href="#home" className="hover:text-gray-200">Home</a></li>
            <li><a href="#about" className="hover:text-gray-200">About</a></li>
            <li><a href="#courses" className="hover:text-gray-200">Courses</a></li>
            <li><a href="#features" className="hover:text-gray-200">Features</a></li>
            <li><a href="#pricing" className="hover:text-gray-200">Pricing</a></li>
            <li><a href="#faq" className="hover:text-gray-200">FAQ</a></li>
            <li><a href="#contact" className="hover:text-gray-200">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="text-center py-20 px-6 bg-gradient-to-r from-blue-600 to-blue-400 text-white">
        <img
          src="/education.jpg"
          alt="EduVision Learning"
          className="mx-auto rounded-lg shadow-lg mb-8 w-2/3"
        />
        <h2 className="text-5xl font-extrabold mb-4">Learn Without Limits</h2>
        <p className="max-w-3xl mx-auto text-lg">
          EduVision is your gateway to unlimited knowledge. From technology to art, 
          we provide world-class courses designed by industry experts to help you succeed.
        </p>
        <div className="mt-8 flex justify-center space-x-4">
          <button className="px-8 py-3 bg-yellow-400 text-gray-900 rounded-lg font-semibold hover:bg-yellow-300">
            Get Started
          </button>
          <button className="px-8 py-3 bg-white text-blue-700 rounded-lg font-semibold hover:bg-gray-200">
            Browse Courses
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">About EduVision</h3>
        <p className="max-w-5xl mx-auto text-gray-700 text-lg leading-relaxed">
          EduVision is an online learning hub empowering students and professionals worldwide. 
          We believe education should be accessible, engaging, and effective. 
          With thousands of courses and expert instructors, we are shaping the future of learning.
        </p>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 px-6 max-w-7xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12">Popular Courses</h3>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="bg-white p-8 shadow-lg rounded-lg hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-3 text-blue-600">Web Development</h4>
            <p>Master HTML, CSS, JavaScript & frameworks to build stunning websites.</p>
          </div>
          <div className="bg-white p-8 shadow-lg rounded-lg hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-3 text-blue-600">Data Science</h4>
            <p>Learn Python, Machine Learning, and AI with real-world projects.</p>
          </div>
          <div className="bg-white p-8 shadow-lg rounded-lg hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-3 text-blue-600">Graphic Design</h4>
            <p>Create beautiful designs with Photoshop, Illustrator, and Figma.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-gradient-to-r from-yellow-400 to-yellow-300 text-gray-900 text-center">
        <h3 className="text-3xl font-bold mb-6">Why Choose Us?</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h4 className="text-xl font-semibold mb-2">Expert Instructors</h4>
            <p>Learn from industry leaders with years of real-world experience.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h4 className="text-xl font-semibold mb-2">Flexible Learning</h4>
            <p>Study anytime, anywhere with lifetime access to all courses.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h4 className="text-xl font-semibold mb-2">Certification</h4>
            <p>Earn globally recognized certificates to boost your career.</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 max-w-7xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-12">Affordable Pricing</h3>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-3">Basic</h4>
            <p className="mb-4 text-gray-600">Access to 10 courses</p>
            <p className="text-3xl font-bold mb-6">$9/mo</p>
            <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Select</button>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition border-2 border-blue-600">
            <h4 className="text-xl font-semibold mb-3">Pro</h4>
            <p className="mb-4 text-gray-600">Unlimited courses + certificate</p>
            <p className="text-3xl font-bold mb-6">$29/mo</p>
            <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Select</button>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-3">Enterprise</h4>
            <p className="mb-4 text-gray-600">Custom solutions for companies</p>
            <p className="text-3xl font-bold mb-6">Contact Us</p>
            <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Select</button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-6 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">Frequently Asked Questions</h3>
        <div className="max-w-4xl mx-auto space-y-6 text-left">
          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold">1. How do I enroll in a course?</h4>
            <p className="text-gray-600">Simply sign up, choose your course, and start learning instantly.</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold">2. Do I get lifetime access?</h4>
            <p className="text-gray-600">Yes, once enrolled, you get unlimited lifetime access to the course content.</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold">3. Will I receive a certificate?</h4>
            <p className="text-gray-600">Yes, certificates are provided for all paid courses upon completion.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-r from-blue-600 to-yellow-500 text-white text-center">
        <h3 className="text-3xl font-bold mb-6">Contact Us</h3>
        <form className="max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 rounded mb-4 text-black"
          ></textarea>
          <button className="w-full bg-yellow-400 text-gray-900 py-3 font-semibold rounded hover:bg-yellow-300">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© 2025 EduVision. All rights reserved.</p>
      </footer>
    </div>
  );
}
