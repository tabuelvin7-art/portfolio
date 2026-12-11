import { motion } from 'framer-motion';
import {
  FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGitAlt, FaAws,
} from 'react-icons/fa';
import {
  SiJavascript, SiMongodb, SiExpress, SiTypescript, SiNextdotjs, SiVite,
} from 'react-icons/si';
import { MdSecurity } from 'react-icons/md';
import styles from './Skills.module.css';

const Skills = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const categories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'HTML5', icon: <FaHtml5 /> },
        { name: 'CSS3', icon: <FaCss3Alt /> },
        { name: 'JavaScript', icon: <SiJavascript /> },
        { name: 'TypeScript', icon: <SiTypescript /> },
        { name: 'React', icon: <FaReact /> },
        { name: 'Next.js', icon: <SiNextdotjs /> },
        { name: 'Vite', icon: <SiVite /> },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs /> },
        { name: 'Express', icon: <SiExpress /> },
        { name: 'MongoDB', icon: <SiMongodb /> },
        { name: 'AWS', icon: <FaAws /> },
      ],
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git', icon: <FaGitAlt /> },
      ],
    },
    {
      title: 'Cybersecurity',
      exploring: true,
      skills: [
        { name: 'Network Security', icon: <MdSecurity /> },
        { name: 'Ethical Hacking', icon: <MdSecurity /> },
        { name: 'Security Concepts', icon: <MdSecurity /> },
      ],
    },
  ];

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <motion.div
          className={styles.skillsContent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <motion.div variants={item} className={styles.heading}>
            <h2>Skills</h2>
            <div className={styles.line}></div>
          </motion.div>

          <div className={styles.categoriesGrid}>
            {categories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                variants={item}
                className={styles.category}
              >
                <div className={styles.categoryHeader}>
                  <h3>{category.title}</h3>
                  {category.exploring && (
                    <span className={styles.exploringBadge}>Exploring</span>
                  )}
                </div>
                <div className={styles.skillsGrid}>
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      className={styles.skillCard}
                      whileHover={{ y: -4, scale: 1.05 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <span className={styles.skillIcon}>{skill.icon}</span>
                      <span className={styles.skillName}>{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
