import React from "react";
import {
  Layout,
  Row,
  Col,
  Input,
  Button,
  Card,
  message,
} from "antd";

import {
  EnvironmentOutlined,
  PhoneOutlined,
  MailOutlined,
  SendOutlined,
  LinkedinFilled,
  YoutubeFilled,
  FacebookFilled,
} from "@ant-design/icons";

import { FaXTwitter } from "react-icons/fa6";
import { motion } from "framer-motion";
import axios from "axios";

const { TextArea } = Input;

const Contact = () => {
  const sendMessage = async (e) => {
    e.preventDefault();

    try {
      await axios.post("/api/mail", {
        name: "Guddu Prajapati",
        email: "erguddurajtechsunset@gmail.com",
        message: "Hello",
      });

      message.success("Message Sent Successfully");
    } catch (error) {
      message.error("Something went wrong");
    }
  };

  return (
    <Layout title="Contact">
      <section
        id="contact"
        className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-blue-50 px-5 md:px-14 lg:px-24 py-20 overflow-hidden"
      >
        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black text-black">
            Contact
            <span className="text-blue-600"> Me</span>
          </h1>

          <div className="w-44 h-2 bg-gradient-to-r from-black to-blue-600 rounded-full mx-auto mt-6"></div>

          <p className="text-gray-500 text-lg mt-8 max-w-3xl mx-auto leading-9">
            Professional MERN Stack Developer with 4+ years of
            experience building scalable and modern applications.
            Let’s create something amazing together.
          </p>
        </motion.div>

        <Row gutter={[40, 40]} align="middle">
          {/* LEFT SIDE */}
          <Col xs={24} lg={10}>
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* EXPERIENCE CARD */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="bg-gradient-to-r from-black to-blue-700 text-white rounded-[35px] p-8 shadow-[0_20px_60px_rgba(37,99,235,0.4)] mb-10"
              >
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-white text-black flex items-center justify-center text-5xl font-black shadow-2xl">
                    4+
                  </div>

                  <div>
                    <h2 className="text-4xl font-black">
                      Years
                    </h2>

                    <p className="text-lg text-gray-200 mt-2">
                      MERN Stack Experience
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* CONTACT INFO */}
              <div className="space-y-6">
                {/* OFFICE */}
                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-[30px] border border-gray-200 p-7 shadow-xl"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl">
                      <EnvironmentOutlined />
                    </div>

                    <div>
                      <h2 className="text-2xl font-black text-black">
                        My Office
                      </h2>

                      <p className="text-gray-600 text-lg mt-2 leading-8">
                        Techsunset Company <br />
                        Bengaluru Electronic City Phase-1
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* PHONE */}
                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-black text-white rounded-[30px] p-7 shadow-2xl"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center text-3xl">
                      <PhoneOutlined />
                    </div>

                    <div>
                      <h2 className="text-2xl font-black">
                        Call Me
                      </h2>

                      <p className="text-gray-300 text-lg mt-2">
                        +91 6203194257
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* EMAIL */}
                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-[30px] border border-gray-200 p-7 shadow-xl"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl">
                      <MailOutlined />
                    </div>

                    <div>
                      <h2 className="text-2xl font-black text-black">
                        Mail Me
                      </h2>

                      <p className="text-gray-600 text-lg mt-2 break-all">
                        erguddurajtechsunset@gmail.com
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* SOCIAL ICONS */}
                <div className="flex gap-5 pt-3">
                  <motion.a
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    href="#"
                    className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-3xl shadow-xl"
                  >
                    <LinkedinFilled />
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.15, rotate: -5 }}
                    href="#"
                    className="w-16 h-16 rounded-2xl bg-red-600 text-white flex items-center justify-center text-3xl shadow-xl"
                  >
                    <YoutubeFilled />
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    href="#"
                    className="w-16 h-16 rounded-2xl bg-black text-white flex items-center justify-center text-3xl shadow-xl"
                  >
                    <FaXTwitter />
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.15, rotate: -5 }}
                    href="#"
                    className="w-16 h-16 rounded-2xl bg-blue-700 text-white flex items-center justify-center text-3xl shadow-xl"
                  >
                    <FacebookFilled />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </Col>

          {/* RIGHT SIDE */}
          <Col xs={24} lg={14}>
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="rounded-[40px] border-0 shadow-[0_20px_80px_rgba(0,0,0,0.12)] overflow-hidden">
                <div className="p-3 md:p-8">
                  <div className="mb-10">
                    <h1 className="text-4xl md:text-5xl font-black text-black">
                      Let’s Work Together
                    </h1>

                    <p className="text-gray-500 text-lg mt-4 leading-8">
                      Send your project details and let’s build
                      modern and powerful web applications together.
                    </p>
                  </div>

                  {/* FORM */}
                  <form onSubmit={sendMessage}>
                    <Row gutter={[25, 25]}>
                      <Col xs={24} md={12}>
                        <Input
                          placeholder="Your Name"
                          size="large"
                          className="h-16 rounded-2xl text-lg px-5 border-2"
                        />
                      </Col>

                      <Col xs={24} md={12}>
                        <Input
                          placeholder="Your Email"
                          size="large"
                          className="h-16 rounded-2xl text-lg px-5 border-2"
                        />
                      </Col>

                      <Col xs={24}>
                        <Input
                          placeholder="Subject"
                          size="large"
                          className="h-16 rounded-2xl text-lg px-5 border-2"
                        />
                      </Col>

                      <Col xs={24}>
                        <TextArea
                          rows={7}
                          placeholder="Write Your Message..."
                          className="rounded-3xl text-lg p-5 border-2"
                        />
                      </Col>

                      <Col xs={24}>
                        <motion.div
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button
                            htmlType="submit"
                            type="primary"
                            className="w-full md:w-72 h-16 rounded-2xl text-xl font-bold bg-gradient-to-r from-black to-blue-700 border-0 shadow-2xl"
                          >
                            <div className="flex items-center justify-center gap-3">
                              <SendOutlined />
                              Send Message
                            </div>
                          </Button>
                        </motion.div>
                      </Col>
                    </Row>
                  </form>
                </div>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </section>
    </Layout>
  );
};

export default Contact;