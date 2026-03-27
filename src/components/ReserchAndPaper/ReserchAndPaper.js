import React, { Component } from "react";
import { Container } from "react-bootstrap";

class ReserchAndPaper extends Component {
  render() {
    return (
      <Container className="py-10">
        <div className="relative flex flex-col justify-center bg-gray-50 py-6 sm:py-12">
          <div className="w-full mx-auto max-w-screen-xl">

            {/* Responsive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

              {/* LEFT SIDE */}
              <div className="relative flex flex-col md:items-end group">

                {/* Title Box */}
                <div className="relative md:absolute md:top-0 md:left-0 bg-blue-500 w-full md:w-4/6 px-6 md:px-12 py-8 md:py-14 flex flex-col justify-center rounded-xl transition-all group-hover:bg-sky-600">
                  <span className="block mb-4 md:mb-10 font-bold text-white group-hover:text-orange-300">
                    HERE WE ARE
                  </span>

                  <h2 className="text-white font-bold text-xl md:text-3xl">
                    Our Research & Practice Pattern
                  </h2>
                </div>

                {/* Button */}
                <a
                  className="font-bold text-sm flex mt-6 md:mt-28 mb-6 items-center gap-2"
                  href="#"
                >
                  <span>MORE ABOUT US</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </a>

                {/* Image */}
                <div className="rounded-xl overflow-hidden w-full">
                  <img
                    className="w-full object-cover"
                    src="https://i.ibb.co/D8p4Syt/DALL-E-2024-08-19-19-34-02-An-educational-scene-showing-students-collaborating-in-a-classroom-engage.webp"
                    alt=""
                  />
                </div>
              </div>

              {/* RIGHT SIDE TEXT */}
              <div className="px-2 md:px-8">
                <p className="mb-6 text-gray-500 text-sm md:text-base">
                  Emphasis on Textbook Exercises: While solving exercises from
                  textbooks can reinforce understanding of basic concepts and
                  provide practice, relying solely on them may limit students'
                  ability to think critically and apply knowledge in diverse
                  contexts.
                </p>

                <p className="mb-6 text-gray-500 text-sm md:text-base">
                  Low Representation of HOTS in Board Exams: If only 2% of
                  questions in the 10th and 12th standard Board exams come from
                  high-order thinking skills, it might indicate a misalignment
                  between the curriculum and deeper learning.
                </p>

                <p className="mb-6 text-gray-500 text-sm md:text-base">
                  Content Coverage vs. Depth of Understanding: Encouraging
                  inquiry-based learning, problem-solving activities, and
                  projects can help students delve deeper into topics.
                </p>

                <p className="mb-6 text-gray-500 text-sm md:text-base">
                  Pedagogical Strategies: Inquiry-based learning,
                  problem-based learning, and project-based learning can foster
                  higher-order thinking skills among students.
                </p>

                <p className="mb-6 text-gray-500 text-sm md:text-base">
                  Teacher Training and Support: Providing professional
                  development opportunities helps teachers implement innovative
                  teaching strategies.
                </p>

                <p className="mb-6 text-gray-500 text-sm md:text-base">
                  Assessment Practices: Assessments should promote critical
                  thinking, problem-solving, and analysis instead of rote
                  memorization.
                </p>
              </div>

            </div>
          </div>
        </div>
      </Container>
    );
  }
}

export default ReserchAndPaper;