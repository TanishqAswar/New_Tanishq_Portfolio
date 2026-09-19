import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import { profile } from "../assets";

const ServiceCard = ({ index, title, icon }) => (
    <motion.div
        variants={fadeIn("right", "spring", index * 0.2, 0.75)}
        className='xs:w-[250px] w-full'
        whileHover={{ scale: 1.05 }}
    >
        <div className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card-hover'>
            <div className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'>
                <div className="w-16 h-16 bg-white-100/10 rounded-full flex items-center justify-center text-3xl shadow-lg shadow-purple-900/40">
                    {index === 0 ? "💻" : index === 1 ? "🛡️" : "🧠"}
                </div>
                <h3 className='text-white text-[20px] font-bold text-center'>{title}</h3>
            </div>
        </div>
    </motion.div>
);

const About = () => {
    return (
        <>
            <motion.div variants={textVariant()}>
                <p className={styles.sectionSubText}>Introduction</p>
                <h2 className={styles.sectionHeadText}>Overview.</h2>
            </motion.div>

            <div className="mt-6 flex flex-col-reverse lg:flex-row gap-10 items-center">
                <motion.p
                    variants={fadeIn("", "", 0.1, 1)}
                    className='text-[#aaa6c3] text-[17px] max-w-3xl leading-[30px] flex-1'
                >
                    Software Engineer Intern at Omnissa with experience in backend APIs, automation, 
                    monitoring workflows, and AI-integrated applications. Hands-on with Java/Spring Boot, 
                    Node.js, MongoDB, Docker, and cloud deployment, with a focus on scalable and 
                    maintainable systems. I hold an 8.76 CGPA from IIIT Lucknow and am proficient in 
                    C++, Java, JavaScript, and Python. My technical stack spans React, Next.js, Flutter, 
                    and Spring Boot, alongside experience with DevOps tools like Jenkins, Grafana, and 
                    Prometheus. I am a quick learner who actively collaborates to create efficient, 
                    secure, and user-centric solutions.
                </motion.p>

                {/* Professional Photo */}
                <motion.div
                    variants={fadeIn("left", "spring", 0.3, 0.75)}
                    className="flex-shrink-0"
                >
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-[#915eff] to-[#6d28d9] rounded-2xl blur opacity-40 group-hover:opacity-70 transition duration-500"></div>
                        <img
                            src={profile}
                            alt="Tanishq Aswar"
                            className="relative w-[250px] h-[250px] lg:w-[280px] lg:h-[280px] rounded-2xl object-cover border-2 border-[#915eff]/30 shadow-xl"
                        />
                    </div>
                </motion.div>
            </div>

            <div className='mt-20 flex flex-wrap gap-10 justify-center'>
                {services.map((service, index) => (
                    <ServiceCard key={service.title} index={index} {...service} />
                ))}
            </div>
        </>
    );
};

export default SectionWrapper(About, "about");
