// src/app/portfolio.tsx
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const PortfolioPage = () => {
  const projects = [
    {
      title: "E-commerce Redesign",
      category: "Web Design",
      image: "/project1.jpg",
      link: "#",
    },
    {
      title: "Mobile App Development",
      category: "App Development",
      image: "/project2.jpg",
      link: "#",
    },
    {
      title: "Branding & Identity",
      category: "Graphic Design",
      image: "/project3.jpg",
      link: "#",
    },
    {
      title: "SaaS Dashboard UI",
      category: "UI/UX",
      image: "/project4.jpg",
      link: "#",
    },
    {
      title: "Marketing Website",
      category: "Web Development",
      image: "/project5.jpg",
      link: "#",
    },
    {
      title: "Illustration Series",
      category: "Art Direction",
      image: "/project6.jpg",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased text-gray-800">
      {/* Header */}
      <header className="py-5 px-6 md:px-12 bg-white shadow-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-3xl font-bold text-gray-900">MyWork</div>
          <nav className="hidden md:flex space-x-8">
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200 text-lg font-medium"
            >
              Projects
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200 text-lg font-medium"
            >
              About
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200 text-lg font-medium"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 text-center bg-gray-100">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Creative Solutions, Beautifully Crafted
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-10">
            A showcase of innovative design and development projects.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300">
            View My Resume
          </button>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Selected Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <a
                href={project.link}
                key={project.title}
                className="group relative block rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1"
              >
                <Image
                  src="/az.png"
                  alt={`${project.title} thumbnail`}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <span className="text-sm font-medium text-blue-300 mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-semibold mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center text-blue-300 group-hover:text-blue-200 transition-colors duration-300">
                    View Project <ArrowUpRight className="ml-2 w-5 h-5" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-700 py-16 md:py-20 text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Have a Project in Mind?
          </h2>
          <p className="text-xl md:text-2xl mb-10 opacity-90 max-w-3xl mx-auto">
            Let&apos;s create something amazing together.
          </p>
          <button className="bg-white text-blue-700 hover:bg-gray-100 font-bold py-4 px-10 rounded-full shadow-xl transition duration-300 transform hover:-translate-y-1 text-lg">
            Get in Touch
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10 text-center">
        <div className="container mx-auto px-6">
          <p className="mb-4">
            &copy; {new Date().getFullYear()} MyWork. All rights reserved.
          </p>
          <div className="flex justify-center space-x-6 text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Dribbble
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PortfolioPage;
