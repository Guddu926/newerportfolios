import { Col, Row, Button } from "antd";
import React, { useEffect } from "react";
import Layout from "../../shared/layout";
import Style from "../../../styles/index.module.css";

import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";

const Hero = () => {

  // AUTO DOWNLOAD ONLY ONE TIME
  useEffect(() => {
    const resumeUrl = "/img/gudduraj.pdf";

    const a = document.createElement("a");

    if (!sessionStorage.getItem("download")) {

      a.href = resumeUrl;

      a.download = "Guddu-Raj-Resume.pdf";

      document.body.appendChild(a);

      a.click();

      document.body.removeChild(a);

      sessionStorage.setItem("download", "true");
    }

  }, []);

  // BUTTON DOWNLOAD
  const downloadPdf = () => {

    const link = document.createElement("a");

    link.href = "/img/gudduraj.pdf";

    link.download = "Guddu-Raj-Resume.pdf";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  return (
    <div>
      <Layout title="Homepage">
        <div>
          <Row gutter={[16, 16]}>

            {/* LEFT SIDE */}
            <Col xs={24} sm={24} md={12}>
              <div className={Style.mypic}>
                <div>
                  <div className={`${Style.one} ml-2 md:ml-32`}>

                    <div className="flex">
                      <div className="mt-20">

                        {/* I'M TEXT */}
                        <motion.div
                          initial={{ opacity: 0, y: -30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 1 }}
                        >
                          <h1 className="font-bold text-2xl">
                            I'm
                          </h1>
                        </motion.div>

                        {/* NAME */}
                        <motion.div
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 1 }}
                        >
                          <h1
                            className="font-bold text-4xl md:text-6xl"
                            id={Style.textone}
                          >
                            Er Guddu Raj
                          </h1>
                        </motion.div>

                        {/* TYPING EFFECT */}
                        <motion.div
                          initial={{ opacity: 0, y: 40 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 1 }}
                          className="mt-3"
                        >
                          <h1 className="text-3xl font-bold text-orange-500">

                            <ReactTyped
                              strings={[
                                "App Developer",
                                "Website Developer",
                                "Frontend Developer",
                                "Fullstack MERN Developer",
                                "React Developer",
                              ]}
                              typeSpeed={70}
                              backSpeed={40}
                              loop
                            />

                          </h1>
                        </motion.div>

                      </div>
                    </div>

                    {/* BUTTON */}
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1 }}
                      className="flex gap-8 cursor-pointer"
                    >

                      <a
                        href="/img/gudduraj.pdf"
                        download="Guddu-Raj-Resume.pdf"
                      >

                        <Button
                          onClick={downloadPdf}
                          type="primary"
                          className={`${Style.dbutton} mt-2 relative mt-5 flex h-[50px] w-40 items-center justify-center overflow-hidden bg-gray-800 text-white shadow-2xl transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-orange-600 before:duration-500 before:ease-out hover:shadow-orange-600 hover:before:h-56 hover:before:w-56`}
                          style={{ borderRadius: "5px" }}
                        >
                          <span className="relative z-10">
                            Download CV
                          </span>
                        </Button>

                      </a>

                    </motion.div>

                  </div>
                </div>
              </div>
            </Col>

            {/* RIGHT SIDE */}
            <Col xs={24} sm={24} md={12}>
              <div className={`${Style.mainpage}`}>

                <div>

                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                  >

                    <motion.div
                      animate={{
                        y: [0, -20, 0],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 4,
                      }}
                      className={Style.profilebg}
                    ></motion.div>

                  </motion.div>

                </div>

              </div>
            </Col>

          </Row>
        </div>
      </Layout>
    </div>
  );
};

export default Hero;