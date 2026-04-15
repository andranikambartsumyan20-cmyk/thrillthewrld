import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto text-center mb-24"
      >
        <h1 className="text-6xl md:text-8xl font-display mb-8">OUR STORY</h1>
        <p className="text-xl text-muted leading-relaxed">
          Born from the intersection of the emoto community and streetwear culture. 
          THRILLTHEWRLD was created for those who move fast and want to look good doing it.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="aspect-square bg-surface rounded-3xl overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&q=80&w=1000"
            alt="Emoto Riding"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-display mb-6">ENGINEERED FOR THE EMOTO COMMUNITY</h2>
          <p className="text-muted text-lg mb-6 leading-relaxed">
            Traditional motocross gear looks out of place in the city. Traditional streetwear fails when you're pushing 50mph on an E-Ride Pro. We bridge the gap.
          </p>
          <p className="text-muted text-lg leading-relaxed">
            Every piece we design incorporates technical features—wind resistance, strategic reflectivity, reinforced seams—hidden within silhouettes that belong on the street, not just the dirt track.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {[
          { title: 'Technical Fabrics', desc: 'Weather-resistant materials that breathe when you move.' },
          { title: 'Urban Aesthetics', desc: 'Silhouettes designed for the street, not the peloton.' },
          { title: 'Built to Last', desc: 'Reinforced construction for the daily grind.' }
        ].map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="p-8 border border-surface rounded-3xl hover:border-accent transition-colors"
          >
            <h3 className="text-2xl font-display mb-4">{feature.title}</h3>
            <p className="text-muted">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
