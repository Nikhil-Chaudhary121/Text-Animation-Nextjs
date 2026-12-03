// 'use client'
// import {  Luckiest_Guy } from "next/font/google"
// import { gsap } from 'gsap';
// import { useGSAP } from "@gsap/react";
    
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useRef } from "react";

// gsap.registerPlugin(useGSAP,ScrollTrigger);

// const font = Luckiest_Guy({
//   variable : "--font-luckiest-guy-sans" ,
//   weight : "400"
// })

// const MiniProject = () => {
//   const boxRef = useRef(null);
//   const containerRef = useRef(null);
//   let tl = gsap.timeline()

//   useGSAP(()=>{
    
//     gsap.to(boxRef.current, {
//       scale:3 ,
//       margin : "70px",
//       scrollTrigger : {
//         trigger :  boxRef.current,
//         scrub :1,
//         start : "top 80%",
//         end : "top 50%",
//         // markers : true,
//       }
//     })
//     gsap.to("#video", {
//       minWidth : "450px",
//       minHeight : "450px",
//       zIndex : 2,
//       objectFit : "cover",
//       scrollTrigger : {
//         trigger : "#video" ,
//         start : "top 60%",
//         end : "top 59%",
//         scrub : 2,
//         markers : true,
//       }
//     })
    
    
//   })
//   return (
//     <div ref={containerRef} className={`${font.className}`}> 

//       <div className="h-screen w-screen bg-[#ccc5b9] flex  justify-center font-bold text-[#252422] tracking-[0.2em] font-[500] items-center">
        
//         <div className="flex items-center">

//           <span id="leftBoxText" className=" mx-4 text-[6rem]">PAC</span>

//           <div className="relative w-full  flex justify-center items-center">

//             <div ref={boxRef} id="box"  className="  mx-4 w-[80px] h-[80px] bg-[#252422]">
//             </div>

//             <video id="video" className="  w-0 h-0" autoPlay loop muted playsInline  preload="auto" controlsList="nodownload nofullscreen noremoteplayback"  controls pointer-events-none>
//               <source src="/my-video.mp4" type="video/mp4" />
//               Your browser does not support the video tag.
//             </video>


//           </div>
          
//         <span id="rightBoxText" className=" mx-4 text-[6rem]">NYC</span>
//         </div>
//       </div>
//     </div>  
//   )
// }

// export default MiniProject


'use client'

import { Luckiest_Guy } from "next/font/google"
import { gsap } from 'gsap'
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useRef } from "react"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const font = Luckiest_Guy({
  variable: "--font-luckiest-guy-sans",
  weight: "400"
})

const MiniProject = () => {
  const boxRef = useRef(null)
  const videoRef = useRef(null)
  const wrapperRef = useRef(null)
  const containerRef = useRef(null)

useGSAP(() => {

  gsap.set(videoRef.current, {
    autoAlpha: 0,
    scale: 0.1
  })

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: containerRef.current,
      start: "top top",
      end: "+=1500",
      scrub: 1,
      pin: true,
      markers: true,
    }
  })

  // STAGE 1: Box expands and text spreads
  tl.to(boxRef.current, {
    scale: 3,
    duration: 2,
  })

  .to("#leftBoxText", {
    x: -150,
    duration: 2,
  }, "<")

  .to("#rightBoxText", {
    x: 150,
    duration: 2,
  }, "<")

  // STAGE 2: Old box disappears
  .to(boxRef.current, {
    autoAlpha: 0,
    duration: 0.1,
  })

  // Video pops up AFTER stage 1
  .fromTo(videoRef.current, {
    autoAlpha: 0,
    scale: 0.1,
  }, {
    autoAlpha: 1,
    scale: 1,
    duration: 0.5,
    ease: "back.out(2)",
  })

  // STAGE 3: Video expands
  .to(wrapperRef.current, {
    scale: 5.625,
    duration: 2,
  })

}, { scope: containerRef })   


  return (
    <div
      ref={containerRef}
      className={`${font.className}`}
    >
      <div className="h-screen w-screen bg-[#ccc5b9] flex justify-center items-center font-bold text-[#252422] tracking-[0.2em]">

        <div className="flex items-center">

          <span className="mx-4 text-[6rem]">
            PAC
          </span>

          {/* Video and box share the same wrapper */}

          <div
            ref={wrapperRef}
            className="relative w-[80px] h-[80px] shrink-0"
          >

            <div
              ref={boxRef}
              className="absolute inset-0 bg-[#252422]"
            />

            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
            >
              <source src="/my-video.mp4" type="video/mp4" />
            </video>

          </div>

          <span className="mx-4 text-[6rem]">
            NYC
          </span>

        </div>
      </div>
    </div>
  )
}

export default MiniProject
