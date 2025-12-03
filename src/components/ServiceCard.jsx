import React, { useRef, useState } from 'react'
import { motion } from 'motion/react'

const ServiceCard = ({ service,index }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const divRef = useRef(null)

  const handleMouseMove = (e) => {
    const bounds = divRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - bounds.left,
      y: e.clientY - bounds.top,
    })
  }

  return (
    <motion.div
    initial={{opacity:0,y:30}}
    whileInView={{opacity:1,y:0}}
    transition={{duration:0.5, delay: index*0.2}}
    viewport={{once:true}}
      ref={divRef}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onMouseMove={handleMouseMove}
      className='relative overflow-hidden w-full rounded-[22px] border border-gray-200 dark:border-gray-700 
        shadow-lg dark:shadow-white/5 p-[2px] bg-transparent transition-all z-0'>
      
      <div className="absolute inset-0 overflow-hidden rounded-[22px] pointer-events-none">
        <div className={`absolute rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500
            w-[420px] h-[420px] blur-[70px]                       
            transition-opacity duration-500 ${visible ? "opacity-85" : "opacity-0"}
            mix-blend-screen dark:mix-blend-lighten`}
          style={{
            top: position.y - 210,          
            left: position.x - 210,
          }}
        ></div>
      </div>

      <div className='relative z-20 flex flex-col text-center px-8 py-9 rounded-[20px] bg-white dark:bg-[#0b0b0b]'>
        <h3 className="font-bold text-[17px] mb-2">{service.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
};

export default ServiceCard






