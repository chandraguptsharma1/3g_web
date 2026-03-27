import React, { Component } from "react";
import { Container } from "react-bootstrap";
import { motion } from "framer-motion";

const sections = [
  {
    id: 1,
    title: "Content gets updated every academic year",
    imageUrl: "https://i.ibb.co/0qz9M8k/image1.jpg",
  },
  {
    id: 2,
    title: "Faculty team with 10+ years of experience",
    imageUrl: "https://i.ibb.co/s1Y7c7v/Collaboration.jpg",
  },
  {
    id: 3,
    title: "Past board papers questions are updated in content",
    imageUrl: "https://i.ibb.co/R2TYpRd/image3.jpg",
  },
];

export default class Contents extends Component {
  render() {
    return (
      <Container className="py-16">

        {/* Header */}
        <div className="text-center mb-16 px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Content</h1>

          <p className="text-gray-600 text-sm md:text-lg max-w-3xl mx-auto">
            3G Content aims to deliver updated content every academic year and
            provide high quality study material beneficial for students.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-20">

          {sections.map((section, index) => (
            <div
              key={section.id}
              className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
            >

              {/* TEXT */}
              <div
                className={`px-4 md:px-8 ${index % 2 !== 0 ? "md:order-2" : ""
                  }`}
              >

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                >

                  {/* icon */}
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500 mb-6">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="h-6 w-6 text-white"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75"
                      />
                    </svg>
                  </span>

                  {/* title */}
                  <h2 className="text-xl md:text-3xl font-bold mb-6">
                    {section.title}
                  </h2>

                  {/* button */}
                  <a
                    className="inline-block rounded-lg bg-pink-600 px-5 py-2 text-sm md:text-base font-semibold text-white hover:bg-pink-700 transition"
                    href="/login"
                  >
                    Book a Demo
                  </a>

                </motion.div>
              </div>

              {/* IMAGE */}
              <motion.div
                className="px-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >

                <img
                  src={section.imageUrl}
                  alt={section.title}
                  className="w-full h-[250px] md:h-[380px] object-cover rounded-xl shadow-xl"
                />

              </motion.div>

            </div>
          ))}

        </div>

      </Container>
    );
  }
}