import React from "react";
import {
  Layout,
  Card,
  Col,
  Row,
  Image,
  Progress,
} from "antd";

import {
  CodeOutlined,
  TrophyOutlined,
  RocketOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";

import { motion } from "framer-motion";

const { Meta } = Card;

const About = () => {
  return (
    <Layout title="About">
      <section
        id="about"
        className="min-h-screen bg-white px-5 md:px-14 lg:px-24 py-20 overflow-hidden"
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
              {/* HEADING */}
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-5xl md:text-7xl font-black leading-tight text-black"
                >
                  About
                  <span className="text-blue-600"> Me</span>
                </motion.h1>

                <div className="w-40 h-2 bg-gradient-to-r from-black to-blue-600 rounded-full mt-5"></div>
              </div>

              {/* EXPERIENCE BOX */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="mt-10 bg-gradient-to-r from-black to-blue-700 rounded-[35px] p-8 text-white shadow-2xl"
              >
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-white text-black flex items-center justify-center text-5xl font-black shadow-2xl">
                    4+
                  </div>

                  <div>
                    <h2 className="text-3xl md:text-5xl font-black">
                      Years
                    </h2>

                    <p className="text-lg text-gray-200 mt-2">
                      Working Experience As MERN Stack Developer
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* DESCRIPTION */}
              <div className="mt-10">
                <p className="text-gray-600 text-lg leading-9">
                  Professional MERN Stack Developer with 4+ years of
                  experience creating scalable, responsive, and
                  high-performance web applications using React.js,
                  Next.js, Node.js, Express.js, MongoDB, and Tailwind CSS.
                </p>
              </div>

              {/* FEATURES */}
              <div className="grid md:grid-cols-2 gap-6 mt-10">
                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-gray-50 border border-gray-200 rounded-3xl p-6 shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl">
                      <RocketOutlined />
                    </div>

                    <div>
                      <h2 className="font-bold text-xl">
                        Fast Delivery
                      </h2>

                      <p className="text-gray-500 mt-1">
                        On Time Project Delivery
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-black text-white rounded-3xl p-6 shadow-2xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center text-2xl">
                      <CheckCircleOutlined />
                    </div>

                    <div>
                      <h2 className="font-bold text-xl">
                        High Quality
                      </h2>

                      <p className="text-gray-300 mt-1">
                        Premium UI & Clean Code
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* BUTTON */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-10 px-10 py-4 rounded-2xl bg-blue-600 text-white text-lg font-bold shadow-2xl hover:bg-black transition-all duration-500"
              >
                Read More
              </motion.button>
            </motion.div>
          </Col>

          {/* RIGHT SECTION */}
          <Col xs={24} lg={12}>
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* IMAGE CARDS */}
              <Row gutter={[25, 25]}>
                <Col xs={24} md={12}>
                  <motion.div whileHover={{ y: -10 }}>
                    <Card
                      hoverable
                      className="rounded-[30px] overflow-hidden border-0 shadow-2xl"
                      cover={
                        <Image
                          preview={false}
                          alt="about"
                          src="/img/about-1.jpg"
                          className="h-[300px] object-cover"
                        />
                      }
                    >
                      <Meta
                        title={
                          <span className="text-xl font-bold">
                            Happy Clients
                          </span>
                        }
                        description={
                          <span className="text-blue-600 font-bold text-lg">
                            500+
                          </span>
                        }
                      />
                    </Card>
                  </motion.div>
                </Col>

                <Col xs={24} md={12}>
                  <motion.div whileHover={{ y: -10 }}>
                    <Card
                      hoverable
                      className="rounded-[30px] overflow-hidden border-0 shadow-2xl"
                      cover={
                        <Image
                          preview={false}
                          alt="about"
                          src="/img/about-2.jpg"
                          className="h-[300px] object-cover"
                        />
                      }
                    >
                      <Meta
                        title={
                          <span className="text-xl font-bold">
                            Projects Done
                          </span>
                        }
                        description={
                          <span className="text-blue-600 font-bold text-lg">
                            120+
                          </span>
                        }
                      />
                    </Card>
                  </motion.div>
                </Col>
              </Row>

              {/* STATS CARD */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="mt-10 bg-white border border-gray-200 rounded-[35px] p-8 shadow-2xl"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center text-3xl">
                    <TrophyOutlined />
                  </div>

                  <div>
                    <h2 className="text-3xl font-black text-black">
                      Professional Skills
                    </h2>

                    <p className="text-gray-500 mt-1">
                      Modern Development Experience
                    </p>
                  </div>
                </div>

                {/* SKILLS */}
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <h2 className="font-bold text-lg">
                        React & Next JS
                      </h2>

                      <span className="font-bold text-blue-600">
                        95%
                      </span>
                    </div>

                    <Progress
                      percent={95}
                      showInfo={false}
                      strokeColor="#2563eb"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <h2 className="font-bold text-lg">
                        Node & Express JS
                      </h2>

                      <span className="font-bold text-black">
                        92%
                      </span>
                    </div>

                    <Progress
                      percent={92}
                      showInfo={false}
                      strokeColor="#000"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <h2 className="font-bold text-lg">
                        MongoDB Database
                      </h2>

                      <span className="font-bold text-blue-600">
                        90%
                      </span>
                    </div>

                    <Progress
                      percent={90}
                      showInfo={false}
                      strokeColor="#2563eb"
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </Col>
        </Row>
      </section>
    </Layout>
  );
};

export default About;