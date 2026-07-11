import { motion } from 'framer-motion';
import Hero from '../components/home/Hero';
import Introduction from '../components/home/Introduction';
import SelectedWork from '../components/home/SelectedWork';
import Collaborations from '../components/home/Collaborations';
import Showreel from '../components/home/Showreel';
import Capabilities from '../components/home/Capabilities';
import Leadership from '../components/home/Leadership';
import AboutPreview from '../components/home/AboutPreview';
import FinalCTA from '../components/home/FinalCTA';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <Introduction />
      <SelectedWork />
      <Collaborations />
      <Showreel />
      <Capabilities />
      <Leadership />
      <AboutPreview />
      <FinalCTA />
    </motion.div>
  );
}
