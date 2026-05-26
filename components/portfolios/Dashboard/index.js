import React from "react";
import Image from "next/image";
import { Row, Col, Progress, Button } from "antd";

import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  GlobalOutlined,
  GithubOutlined,
  LinkedinFilled,
} from "@ant-design/icons";

import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaDocker,
  FaGitAlt,
  FaAws,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiTypescript,
  SiMysql,
} from "react-icons/si";

import { motion } from "framer-motion";

const Resume = () => {
  return (
    <section className="min-h-screen bg-[#f4f7fb] py-14 px-4 md:px-10 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-[1600px] mx-auto bg-white rounded-[40px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.12)]"
      >
        <Row>
          {/* LEFT SIDEBAR */}
          <Col xs={24} lg={7}>
            <div className="bg-gradient-to-b from-black via-slate-900 to-blue-700 text-white min-h-screen p-10">
              {/* IMAGE */}
              <div className="flex justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-30 rounded-full"></div>

                  <Image
                    src="/img/raj123.png"
                    width={230}
                    height={230}
                    alt="profile"
                    className="rounded-full border-[8px] border-white shadow-2xl relative z-10"
                  />
                </motion.div>
              </div>

              {/* NAME */}
              <div className="text-center mt-8">
                <h1 className="text-4xl font-black tracking-wide">
                  Guddu Raj
                </h1>

                <p className="text-lg text-gray-300 mt-3 leading-8">
                  MERN Stack Developer <br />
                  Frontend & Backend Engineer
                </p>
              </div>

              {/* EXPERIENCE */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="mt-10 bg-white/10 border border-white/10 rounded-[30px] p-7 backdrop-blur-xl"
              >
                <h2 className="text-6xl font-black text-center">
                  4+
                </h2>

                <p className="text-center text-lg mt-3 text-gray-200">
                  Years Experience
                </p>
              </motion.div>

              {/* CONTACT */}
              <div className="mt-12">
                <h2 className="text-2xl font-black tracking-wider mb-8">
                  CONTACT
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-2xl">
                      <PhoneOutlined />
                    </div>

                    <div>
                      <h3 className="font-bold text-lg">
                        Phone
                      </h3>

                      <p className="text-gray-300">
                        +91 6203194257
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-2xl">
                      <MailOutlined />
                    </div>

                    <div>
                      <h3 className="font-bold text-lg">
                        Email
                      </h3>

                      <p className="text-gray-300 break-all">
                        erguddurajtechsunset@gmail.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-2xl">
                      <EnvironmentOutlined />
                    </div>

                    <div>
                      <h3 className="font-bold text-lg">
                        Location
                      </h3>

                      <p className="text-gray-300">
                        Daltonganj, Jharkhand
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-2xl">
                      <GlobalOutlined />
                    </div>

                    <div>
                      <h3 className="font-bold text-lg">
                        Website
                      </h3>

                      <p className="text-gray-300">
                        www.techsunset.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* SOCIAL */}
              <div className="mt-12">
                <h2 className="text-2xl font-black mb-6">
                  SOCIAL
                </h2>

                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center text-2xl shadow-2xl cursor-pointer">
                    <GithubOutlined />
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl shadow-2xl cursor-pointer">
                    <LinkedinFilled />
                  </div>
                </div>
              </div>

              {/* LANGUAGES */}
              <div className="mt-12">
                <h2 className="text-2xl font-black mb-6">
                  LANGUAGES
                </h2>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span>Hindi</span>
                      <span>100%</span>
                    </div>

                    <Progress
                      percent={100}
                      showInfo={false}
                      strokeColor="#3b82f6"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span>English</span>
                      <span>90%</span>
                    </div>

                    <Progress
                      percent={90}
                      showInfo={false}
                      strokeColor="#3b82f6"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Col>

          {/* RIGHT SECTION */}
          <Col xs={24} lg={17}>
            <div className="p-6 md:p-12 lg:p-16">
              {/* HEADER */}
              <motion.div
                initial={{ opacity: 0, x: 70 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-7xl font-black leading-tight text-black">
                  Professional
                  <span className="text-blue-600"> Resume</span>
                </h1>

                <div className="w-40 h-2 bg-gradient-to-r from-black to-blue-600 rounded-full mt-5"></div>

                <p className="text-gray-600 text-lg leading-9 mt-8">
                  Passionate MERN Stack Developer with 4+
                  years of experience developing scalable,
                  responsive, and high-performance web
                  applications using React.js, Next.js,
                  Node.js, Express.js, MongoDB, and modern
                  frontend technologies.
                </p>
              </motion.div>

              {/* SKILLS */}
              <div className="mt-16">
                <h2 className="text-4xl font-black text-black mb-10">
                  Skills
                </h2>

                <Row gutter={[25, 25]}>
                  {[
                    {
                      icon: <FaReact />,
                      title: "React JS",
                      value: 96,
                    },

                    {
                      icon: <SiNextdotjs />,
                      title: "Next JS",
                      value: 95,
                    },

                    {
                      icon: <FaNodeJs />,
                      title: "Node JS",
                      value: 93,
                    },

                    {
                      icon: <SiExpress />,
                      title: "Express JS",
                      value: 92,
                    },

                    {
                      icon: <SiMongodb />,
                      title: "MongoDB",
                      value: 90,
                    },

                    {
                      icon: <SiTypescript />,
                      title: "TypeScript",
                      value: 88,
                    },

                    {
                      icon: <FaHtml5 />,
                      title: "HTML5",
                      value: 98,
                    },

                    {
                      icon: <FaCss3Alt />,
                      title: "CSS3",
                      value: 95,
                    },

                    {
                      icon: <SiTailwindcss />,
                      title: "Tailwind CSS",
                      value: 96,
                    },

                    {
                      icon: <FaBootstrap />,
                      title: "Bootstrap",
                      value: 94,
                    },

                    {
                      icon: <FaDocker />,
                      title: "Docker",
                      value: 80,
                    },

                    {
                      icon: <FaAws />,
                      title: "AWS Cloud",
                      value: 78,
                    },
                  ].map((skill, index) => (
                    <Col xs={24} md={12} xl={8} key={index}>
                      <motion.div
                        whileHover={{ y: -10 }}
                        className="bg-white border border-gray-200 rounded-[30px] p-7 shadow-xl hover:shadow-2xl transition-all duration-500"
                      >
                        <div className="flex items-center gap-4 mb-5">
                          <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-black to-blue-700 text-white flex items-center justify-center text-3xl">
                            {skill.icon}
                          </div>

                          <div>
                            <h3 className="text-xl font-black">
                              {skill.title}
                            </h3>

                            <p className="text-gray-500">
                              Professional Skill
                            </p>
                          </div>
                        </div>

                        <Progress
                          percent={skill.value}
                          strokeColor="#2563eb"
                        />
                      </motion.div>
                    </Col>
                  ))}
                </Row>
              </div>

              {/* EXPERIENCE */}
              <div className="mt-20">
                <h2 className="text-4xl font-black mb-10">
                  Work Experience
                </h2>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-r from-black to-blue-700 text-white rounded-[40px] p-10 shadow-[0_20px_80px_rgba(37,99,235,0.35)]"
                >
                  <div className="flex items-center justify-between flex-wrap gap-5">
                    <div>
                      <h2 className="text-4xl font-black">
                        Senior MERN Stack Developer
                      </h2>

                      <p className="text-gray-200 text-xl mt-3">
                        Techsunset Company • Bengaluru
                      </p>
                    </div>

                    <div className="bg-white text-black px-8 py-4 rounded-2xl font-black text-xl shadow-2xl">
                      4+ Years
                    </div>
                  </div>

                  <p className="text-lg leading-9 text-gray-200 mt-8">
                    Working on real-world business applications
                    using React.js, Next.js, Node.js,
                    Express.js, MongoDB, Docker, AWS,
                    and scalable backend architecture.
                    Managing both frontend and backend
                    development with modern UI/UX.
                  </p>
                </motion.div>
              </div>

              {/* EDUCATION */}
              <div className="mt-20">
                <h2 className="text-4xl font-black mb-10">
                  Education
                </h2>

                <div className="space-y-8">
                  {[
                    {
                      title: "Bachelor Of Arts (B.A)",
                      year: "2018 - 2022",
                      school:
                        "Nilamber Pitamber University",
                    },

                    {
                      title: "Intermediate Science",
                      year: "2015 - 2017",
                      school:
                        "Jharkhand Academic Council",
                    },

                    {
                      title: "10th Board",
                      year: "2015",
                      school:
                        "Jharkhand Academic Council",
                    },
                  ].map((edu, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ x: 10 }}
                      className="bg-gray-50 border border-gray-200 rounded-[30px] p-8 shadow-lg"
                    >
                      <div className="flex items-center justify-between flex-wrap gap-5">
                        <div>
                          <h2 className="text-2xl font-black">
                            {edu.title}
                          </h2>

                          <p className="text-gray-600 text-lg mt-2">
                            {edu.school}
                          </p>
                        </div>

                        <Button
                          className="h-14 px-8 rounded-2xl font-bold text-lg"
                          type="primary"
                        >
                          {edu.year}
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </motion.div>
    </section>
  );
};

export default Resume;