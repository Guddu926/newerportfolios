import React, { useState } from "react";
import {
  CodeOutlined,
  LaptopOutlined,
  BookOutlined,
  TrophyOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";

import { Row, Col, Progress, Tabs } from "antd";
import { motion } from "framer-motion";

const { TabPane } = Tabs;

const skillsLeft = [
  { name: "HTML", percent: 98 },
  { name: "CSS", percent: 96 },
  { name: "Tailwind CSS", percent: 95 },
  { name: "JavaScript", percent: 94 },
  { name: "TypeScript", percent: 90 },
];

const skillsRight = [
  { name: "React JS", percent: 97 },
  { name: "Next JS", percent: 95 },
  { name: "Node JS", percent: 92 },
  { name: "Express JS", percent: 90 },
  { name: "MongoDB", percent: 88 },
];

const experiences = [
  {
    company: "Techsunset",
    location: "Bangalore Electronic City",
    duration: "2022 - 2026",
    role: "Senior MERN Stack Developer",
    work: "Frontend & Backend Development",
    year: "4+ Years Experience",
  },

  {
    company: "FixKart Interio",
    location: "Remote",
    duration: "2021 - 2022",
    role: "React UI Developer",
    work: "Modern Responsive UI Design",
    year: "1+ Year Experience",
  },
];

const education = [
  {
    degree: "Bachelor Of Arts (B.A)",
    year: "2018 - 2022",
    institute: "Nilamber Pitamber University",
  },

  {
    degree: "ISC - 12th",
    year: "2015 - 2017",
    institute: "Jharkhand Academic Council",
  },

  {
    degree: "10th Board",
    year: "2015",
    institute: "Jharkhand Academic Council",
  },
];

const SkillPage = () => {
  const [activeTab, setActiveTab] = useState("1");

  return (
    <section
      id="skill"
      className="min-h-screen bg-white text-black px-5 md:px-16 lg:px-24 py-20 overflow-hidden"
    >
      <Row gutter={[50, 50]} align="middle">
        {/* LEFT SECTION */}
        <Col xs={24} lg={12}>
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* TOP HEADING */}
            <div className="mb-12">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl font-black leading-tight"
              >
                Skills &
                <span className="text-blue-600"> Experience</span>
              </motion.h1>

              <div className="w-40 h-2 bg-gradient-to-r from-black to-blue-600 rounded-full mt-5"></div>
            </div>

            {/* DESCRIPTION */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-gray-600 text-lg leading-9 mb-12"
            >
              Professional MERN Stack Developer with 4+ years of
              experience building modern, scalable, responsive,
              and production-ready web applications using React,
              Next.js, Node.js, Express.js, MongoDB, and Tailwind CSS.
            </motion.p>

            {/* EXPERIENCE BADGE */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-4 bg-gradient-to-r from-black to-blue-700 text-white rounded-3xl px-8 py-6 shadow-2xl mb-12"
            >
              <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center text-3xl">
                <ThunderboltOutlined />
              </div>

              <div>
                <h2 className="text-4xl font-black">4+</h2>
                <p className="text-lg">Years Professional Experience</p>
              </div>
            </motion.div>

            {/* SKILLS */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* LEFT CARD */}
              <motion.div
                whileHover={{ y: -10 }}
                className="bg-white border border-gray-200 rounded-[30px] p-8 shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                {skillsLeft.map((skill, index) => (
                  <div key={index} className="mb-7">
                    <div className="flex justify-between mb-2">
                      <h3 className="font-bold text-lg">
                        {skill.name}
                      </h3>

                      <span className="font-semibold text-blue-600">
                        {skill.percent}%
                      </span>
                    </div>

                    <Progress
                      percent={skill.percent}
                      showInfo={false}
                      strokeColor="#2563eb"
                      trailColor="#e5e7eb"
                    />
                  </div>
                ))}
              </motion.div>

              {/* RIGHT CARD */}
              <motion.div
                whileHover={{ y: -10 }}
                className="bg-black text-white rounded-[30px] p-8 shadow-2xl transition-all duration-500"
              >
                {skillsRight.map((skill, index) => (
                  <div key={index} className="mb-7">
                    <div className="flex justify-between mb-2">
                      <h3 className="font-bold text-lg">
                        {skill.name}
                      </h3>

                      <span className="font-semibold text-cyan-400">
                        {skill.percent}%
                      </span>
                    </div>

                    <Progress
                      percent={skill.percent}
                      showInfo={false}
                      strokeColor="#22d3ee"
                      trailColor="#374151"
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </Col>

        {/* RIGHT SECTION */}
        <Col xs={24} lg={12}>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-[40px] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-200"
          >
            <Tabs
              activeKey={activeTab}
              onChange={(key) => setActiveTab(key)}
              centered
              className="custom-tabs"
            >
              {/* EXPERIENCE TAB */}
              <TabPane
                tab={
                  <span className="text-lg font-bold">
                    <LaptopOutlined /> Experience
                  </span>
                }
                key="1"
              >
                <div className="space-y-8 mt-10">
                  {experiences.map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.4 }}
                      className="relative overflow-hidden bg-gradient-to-r from-black to-blue-700 text-white rounded-[30px] p-8 shadow-2xl"
                    >
                      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>

                      <div className="flex items-center gap-5 mb-6 relative z-10">
                        <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center text-3xl shadow-xl">
                          <CodeOutlined />
                        </div>

                        <div>
                          <h2 className="text-3xl font-black">
                            {item.company}
                          </h2>

                          <p className="text-gray-200">
                            {item.location}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 text-lg relative z-10">
                        <p>
                          <span className="font-bold">
                            Duration:
                          </span>{" "}
                          {item.duration}
                        </p>

                        <p>
                          <span className="font-bold">
                            Role:
                          </span>{" "}
                          {item.role}
                        </p>

                        <p>
                          <span className="font-bold">
                            Work:
                          </span>{" "}
                          {item.work}
                        </p>

                        <p className="text-cyan-300 font-bold text-xl mt-4">
                          {item.year}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabPane>

              {/* EDUCATION TAB */}
              <TabPane
                tab={
                  <span className="text-lg font-bold">
                    <BookOutlined /> Education
                  </span>
                }
                key="2"
              >
                <div className="space-y-8 mt-10">
                  {education.map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.4 }}
                      className="bg-gray-50 border border-gray-200 rounded-[30px] p-8 shadow-lg hover:shadow-2xl"
                    >
                      <div className="flex items-center gap-5 mb-5">
                        <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl">
                          <TrophyOutlined />
                        </div>

                        <div>
                          <h2 className="text-2xl font-black">
                            {item.degree}
                          </h2>

                          <p className="text-gray-500 text-lg">
                            {item.year}
                          </p>
                        </div>
                      </div>

                      <p className="text-gray-700 text-lg font-medium">
                        {item.institute}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </TabPane>
            </Tabs>
          </motion.div>
        </Col>
      </Row>
    </section>
  );
};

export default SkillPage;