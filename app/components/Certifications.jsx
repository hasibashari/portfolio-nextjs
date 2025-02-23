import { assets } from "@/assets/assets";
import React from "react";
import { motion } from "motion/react";

const brandLogos = [
  {
    src: "https://lh3.googleusercontent.com/d_S5gxu_S1P6NR1gXeMthZeBzkrQMHdI5uvXrpn3nfJuXpCjlqhLQKH_hbOxTHxFhp5WugVOEcl4WDrv9rmKBDOMExhKU5KmmLFQVg",
    link: "https://www.google.com/",
  },
  {
    src: "https://www.logo.wine/a/logo/Microsoft/Microsoft-Logo.wine.svg",
    link: "https://www.microsoft.com/",
  },
  {
    src: "https://seeklogo.com/images/G/github-official-logo-83C3EC56E8-seeklogo.com.png",
    darkSrc:
      "https://www.logo.wine/a/logo/GitHub/GitHub-Wordmark-White-Dark-Background-Logo.wine.svg",
    link: "https://www.github.com/",
  },
  {
    src: "https://www.logo.wine/a/logo/Amazon_Web_Services/Amazon_Web_Services-Logo.wine.svg",
    link: "https://aws.amazon.com/",
  },
  {
    src: "https://assets.bitdegree.org/online-learning-platforms/storage/optimized/coursera-review-square-logo-new.png?tr=w-250",
    link: "https://www.coursera.org/",
  },
  {
    src: "https://dicoding-assets.sgp1.cdn.digitaloceanspaces.com/blog/wp-content/uploads/2014/12/dicoding-header-logo.png",
    link: "https://www.coursera.org/",
  },
];

const Certifications = (isDarkMode) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id='projects'
      className='w-full px-[12%] py-10 scroll-mt-20'>
      <motion.h4
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className='text-center mb-2 text-lg font-Ovo'>
        My Certifications
      </motion.h4>

      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className='text-center text-5xl font-Ovo'>
        My latest certifications
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
        I have earned several certifications in technology and web development :
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 items-center p-4 '>
        {brandLogos.map((logo, index) => (
          <a
            key={index}
            href={logo.link}
            target='_blank'
            rel='noopener noreferrer'
            className='border border-gray-300 p-2 flex items-center justify-center'>
            <img
              className='w-24 h-24 object-contain'
              src={logo.src}
              alt={`Brand ${index + 1}`}
            />
          </a>
        ))}
      </motion.div>
    </motion.div>
  );
};
export default Certifications;
