// // import { Coffee, Heart, Award } from "lucide-react";

// // export default function About() {
// //   return (
// //     <section id="about" className="about-page">

// //       <section className="about-hero">
// //         <p>WELCOME TO LUX CAFE</p>
// //         <h1>Where Every Moment Feels Special</h1>
// //         <p>
// //           Fresh Coffee. Delicious Food. Cozy Moments.
// //         </p>
// //       </section>

// //       <section className="about-content">
// //         <div className="about-image">
// //           <img
// //             src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900"
// //             alt="Beautiful cafe interior"
// //           />
// //         </div>

// //         <div className="about-text">
// //           <span>OUR STORY</span>
// //           <h2>Your Favourite Place to Unwind</h2>
// //           <p>
// //             Great coffee, fresh flavours and a welcoming space.
// //           </p>
// //           <p>
// //             Meet, relax and make every visit memorable.
// //           </p>
// //         </div>
// //       </section>

// //       <section className="about-values">
// //         <h2>What Makes Us Special?</h2>

// //         <div className="about-cards">
// //           <div className="about-card">
// //             <Coffee size={32} />
// //             <h3>Quality Coffee</h3>
// //             <p>Freshly brewed happiness in every cup.</p>
// //           </div>

// //           <div className="about-card">
// //             <Heart size={32} />
// //             <h3>Made with Care</h3>
// //             <p>Good food, thoughtfully prepared.</p>
// //           </div>

// //           <div className="about-card">
// //             <Award size={32} />
// //             <h3>Great Experience</h3>
// //             <p>A cozy place for beautiful moments.</p>
// //           </div>
// //         </div>
// //       </section>

// //     </section>
// //   );
// // }

// import { Coffee, Heart, Award } from "lucide-react";
// import { motion } from "framer-motion";
// import "./About.css";

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.2,
//     },
//   },
// };

// const fadeUp = {
//   hidden: {
//     opacity: 0,
//     y: 40,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       ease: "easeOut",
//     },
//   },
// };

// export default function About() {
//   return (
//     <section id="about" className="about-page">

//       {/* HERO SECTION */}
//       <motion.section
//         className="about-hero"
//         variants={containerVariants}
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true }}
//       >
//         <motion.p variants={fadeUp}>
//           WELCOME TO LUX CAFE
//         </motion.p>

//         <motion.h1 variants={fadeUp}>
//           Where Every Moment Feels Special
//         </motion.h1>

//         <motion.p variants={fadeUp}>
//           Fresh Coffee. Delicious Food. Cozy Moments.
//         </motion.p>
//       </motion.section>

//       {/* ABOUT STORY SECTION */}
//       <section className="about-content">

//         <motion.div
//           className="about-image"
//           initial={{ opacity: 0, x: -60 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.9, ease: "easeOut" }}
//         >
//           <img
//             src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900"
//             alt="Beautiful cafe interior"
//           />
//         </motion.div>

//         <motion.div
//           className="about-text"
//           initial={{ opacity: 0, x: 60 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.9, ease: "easeOut" }}
//         >
//           <span>OUR STORY</span>

//           <h2>Your Favourite Place to Unwind</h2>

//           <p>
//             Great coffee, fresh flavours and a welcoming space.
//           </p>

//           <p>
//             Meet, relax and make every visit memorable.
//           </p>
//         </motion.div>

//       </section>

//       {/* VALUES SECTION */}
//       <motion.section
//         className="about-values"
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true }}
//         variants={containerVariants}
//       >
//         <motion.h2 variants={fadeUp}>
//           What Makes Us Special?
//         </motion.h2>

//         <div className="about-cards">

//           <motion.div
//             className="about-card"
//             variants={fadeUp}
//             whileHover={{ y: -10, scale: 1.03 }}
//             transition={{ duration: 0.3 }}
//           >
//             <Coffee size={32} />
//             <h3>Quality Coffee</h3>
//             <p>Freshly brewed happiness in every cup.</p>
//           </motion.div>

//           <motion.div
//             className="about-card"
//             variants={fadeUp}
//             whileHover={{ y: -10, scale: 1.03 }}
//             transition={{ duration: 0.3 }}
//           >
//             <Heart size={32} />
//             <h3>Made with Care</h3>
//             <p>Good food, thoughtfully prepared.</p>
//           </motion.div>

//           <motion.div
//             className="about-card"
//             variants={fadeUp}
//             whileHover={{ y: -10, scale: 1.03 }}
//             transition={{ duration: 0.3 }}
//           >
//             <Award size={32} />
//             <h3>Great Experience</h3>
//             <p>A cozy place for beautiful moments.</p>
//           </motion.div>

//         </div>
//       </motion.section>

//     </section>
//   );
// }

// import { Coffee, Heart, Award } from "lucide-react";
// import { motion } from "framer-motion";

// const fadeUp = {
//   hidden: { opacity: 0, y: 35 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.8, ease: "easeOut" },
//   },
// };

// const stagger = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.2 },
//   },
// };

// export default function About() {
//   return (
//     <section id="about" className="about-page">

//       {/* HERO SECTION */}
//       <motion.section
//         className="about-hero"
//         variants={stagger}
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true }}
//       >
//         <motion.p variants={fadeUp}>
//           WELCOME TO LUX CAFE
//         </motion.p>

//         <motion.h1 variants={fadeUp}>
//           Where Every Moment Feels Special
//         </motion.h1>

//         <motion.p variants={fadeUp}>
//           Fresh Coffee. Delicious Food. Cozy Moments.
//         </motion.p>
//       </motion.section>

//       {/* ABOUT CONTENT */}
//       <section className="about-content">

//         <motion.div
//           className="about-image"
//           initial={{ opacity: 0, x: -50 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.9, ease: "easeOut" }}
//         >
//           <img
//             src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900"
//             alt="Beautiful cafe interior"
//           />
//         </motion.div>

//         <motion.div
//           className="about-text"
//           initial={{ opacity: 0, x: 50 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.9, ease: "easeOut" }}
//         >
//           <span>OUR STORY</span>

//           <h2>Your Favourite Place to Unwind</h2>

//           <p>
//             Great coffee, fresh flavours and a welcoming space.
//           </p>

//           <p>
//             Meet, relax and make every visit memorable.
//           </p>
//         </motion.div>

//       </section>

//       {/* ABOUT VALUES */}
//       <motion.section
//         className="about-values"
//         variants={stagger}
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true }}
//       >
//         <motion.h2 variants={fadeUp}>
//           What Makes Us Special?
//         </motion.h2>

//         <div className="about-cards">

//           <motion.div
//             className="about-card"
//             variants={fadeUp}
//             whileHover={{ y: -8, scale: 1.02 }}
//           >
//             <Coffee size={32} />
//             <h3>Quality Coffee</h3>
//             <p>Freshly brewed happiness in every cup.</p>
//           </motion.div>

//           <motion.div
//             className="about-card"
//             variants={fadeUp}
//             whileHover={{ y: -8, scale: 1.02 }}
//           >
//             <Heart size={32} />
//             <h3>Made with Care</h3>
//             <p>Good food, thoughtfully prepared.</p>
//           </motion.div>

//           <motion.div
//             className="about-card"
//             variants={fadeUp}
//             whileHover={{ y: -8, scale: 1.02 }}
//           >
//             <Award size={32} />
//             <h3>Great Experience</h3>
//             <p>A cozy place for beautiful moments.</p>
//           </motion.div>

//         </div>
//       </motion.section>

//     </section>
//   );
// }

import { Coffee, Heart, Award } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function About() {
  return (
    <section id="about" className="about-page">

      {/* HERO SECTION */}
      <motion.section
        className="about-hero"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.p variants={fadeUp}>
          WELCOME TO LUX CAFE
        </motion.p>

        <motion.h1 variants={fadeUp}>
          Where Every Moment Feels Special
        </motion.h1>

        <motion.p variants={fadeUp}>
          Fresh Coffee. Delicious Food. Cozy Moments.
        </motion.p>
      </motion.section>

      {/* ABOUT CONTENT */}
      <section className="about-content">

        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900"
            alt="Beautiful cafe interior"
          />
        </motion.div>

        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 1,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span>OUR STORY</span>

          <h2>Your Favourite Place to Unwind</h2>

          <p>
            Great coffee, fresh flavours and a welcoming space.
          </p>

          <p>
            Meet, relax and make every visit memorable.
          </p>
        </motion.div>

      </section>

      {/* ABOUT VALUES */}
      <motion.section
        className="about-values"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.h2 variants={fadeUp}>
          What Makes Us Special?
        </motion.h2>

        <div className="about-cards">

          <motion.div
            className="about-card"
            variants={fadeUp}
            whileHover={{
              y: -8,
              scale: 1.02,
              transition: {
                type: "spring",
                stiffness: 300,
                damping: 20,
              },
            }}
          >
            <Coffee size={32} />
            <h3>Quality Coffee</h3>
            <p>Freshly brewed happiness in every cup.</p>
          </motion.div>

          <motion.div
            className="about-card"
            variants={fadeUp}
            whileHover={{
              y: -8,
              scale: 1.02,
              transition: {
                type: "spring",
                stiffness: 300,
                damping: 20,
              },
            }}
          >
            <Heart size={32} />
            <h3>Made with Care</h3>
            <p>Good food, thoughtfully prepared.</p>
          </motion.div>

          <motion.div
            className="about-card"
            variants={fadeUp}
            whileHover={{
              y: -8,
              scale: 1.02,
              transition: {
                type: "spring",
                stiffness: 300,
                damping: 20,
              },
            }}
          >
            <Award size={32} />
            <h3>Great Experience</h3>
            <p>A cozy place for beautiful moments.</p>
          </motion.div>

        </div>
      </motion.section>

    </section>
  );
}
