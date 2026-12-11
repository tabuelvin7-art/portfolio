import { motion } from 'framer-motion';
import styles from './About.module.css';

const About = () => {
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

  const skills = [
    'HTML5',
    'CSS3',
    'JavaScript (ES6+)',
    'React js',
    'AWS web services',
    'Git',
    'Responsive Design',
    'Node.js',
    'MongoDB',
    'Express js'
    
    
  ];

  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <motion.div
          className={styles.aboutContent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <motion.div variants={item} className={styles.heading}>
            <h2>About Me</h2>
            <div className={styles.line}></div>
          </motion.div>

          <div className={styles.aboutGrid}>
            <motion.div variants={item} className={styles.aboutText}>
              <p>
                Hello! I'm Elvin, a Computer Science graduate with a strong foundation in web development.
                My journey in programming started when I built my first website, and since then, I've been fascinated by
                the endless possibilities of creating things that live on the internet.
              </p>
              <p>
                I have hands-on experience building responsive and user-friendly web applications using modern
                technologies. My projects span full-stack systems — from health and logistics platforms to
                e-commerce and booking systems — giving me a solid grasp of both frontend and backend development.
              </p>
              <p>
                With my degree complete, I'm actively seeking opportunities where I can apply my skills,
                contribute to real-world products, and continue growing as a full-stack developer.
              </p>
              <p>Here are a few technologies I've been working with recently:</p>
            </motion.div>

            <motion.div variants={item} className={styles.skillsList}>
              <ul>
                {skills.map((skill, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
