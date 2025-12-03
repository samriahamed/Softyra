import React from "react";
import assets from "../assets/assets"
import Title from "./Title";
import ServiceCard from "./ServiceCard";

const Services = () => {
  const ServicesData = [
    {
      title: "Web Application Development",
      description:
        "We create scalable and high-performance web applications tailored for your business.",
    },
    {
      title: "Mobile App Development",
      description:
        "We build smooth, intuitive mobile apps that deliver excellent user experience.",
    },
    {
      title: "UI/UX Design",
      description:
        "We craft modern interface designs that make your digital products shine.",
    },
    {
      title: "Cloud & API Integration",
      description:
        "We integrate secure APIs and cloud systems to boost your app performance.",
    },
  ];

  return (
    <div
      id="Services"
      className="relative flex flex-col items-center gap-10 px-4 sm:px-12 
                 lg:px-24 xl:px-40 pt-32 text-gray-700 dark:text-white"
    >
      <img src={assets.bgImage2} alt=""
        className="absolute top-[-140px] left-1/2 -translate-x-1/2 
                   w-[900px] opacity-90 -z-10 dark:hidden"/>

      <Title title="Services We Provide" desc="Softyra delivers high-quality digital solutions that help businesses grow."/>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl'>
        {ServicesData.map((service, index) => (<ServiceCard key={index} service={service} index={index}/>
        ))}
      </div>
    </div>
  )
}

export default Services
