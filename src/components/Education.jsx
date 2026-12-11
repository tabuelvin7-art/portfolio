import { motion } from 'framer-motion';
import styles from './Education.module.css';

const Education = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'African Nazarene University',
      period: '2021 – 2025',
      description:
        'Graduated with a focus on software engineering, web development, and database systems. Completed projects spanning full-stack web applications, algorithms, and cloud computing.',
      highlights: [
        'Final Year Project: Seed Locator — agricultural platform for farmer-supplier connectivity',
        'Relevant coursework: Data Structures, Algorithms, Database Systems, Web Development, Cloud Computing',
        'Currently exploring cybersecurity concepts and practices',
      ],
    },
  ];

  return (
    <section id="education" className={styles.education}>
      <div className={styles.container}>
        <motion.div
          className={styles.educationContent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <motion.div variants={item} className={styles.heading}>
            <h2>Education</h2>
            <div className={styles.line}></div>
          </motion.div>

          <div className={styles.timeline}>
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={item}
                className={styles.timelineItem}
              >
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineHeader}>
                    <h3 className={styles.degree}>{edu.degree}</h3>
                    <span className={styles.period}>{edu.period}</span>
                  </div>
                  <h4 className={styles.institution}>{edu.institution}</h4>
                  <p className={styles.description}>{edu.description}</p>
                  <ul className={styles.highlights}>
                    {edu.highlights.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
