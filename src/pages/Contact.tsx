import { motion } from 'motion/react';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-6xl md:text-8xl font-display mb-8">HOLLER<br/>AT US</h1>
          <p className="text-xl text-muted mb-12 max-w-md">
            Got a question about sizing? Want to collaborate? Just want to show off your rig? Drop us a line.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-2">Email</h3>
              <p className="text-lg">info@thrillthewrld.com</p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-2">HQ</h3>
              <p className="text-lg text-muted">
                123 Concrete Ave<br />
                Brooklyn, NY 11201<br />
                (Appointment Only)
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-2">Socials</h3>
              <div className="flex gap-4">
                <a href="#" className="text-lg hover:text-accent transition-colors">Instagram</a>
                <a href="#" className="text-lg hover:text-accent transition-colors">Twitter</a>
                <a href="#" className="text-lg hover:text-accent transition-colors">TikTok</a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-surface p-8 md:p-12 rounded-3xl"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-xs font-bold uppercase tracking-widest text-muted">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  className="w-full bg-bg border border-surface rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-xs font-bold uppercase tracking-widest text-muted">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  className="w-full bg-bg border border-surface rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted">Email</label>
              <input
                type="email"
                id="email"
                className="w-full bg-bg border border-surface rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="subject" className="text-xs font-bold uppercase tracking-widest text-muted">Subject</label>
              <select
                id="subject"
                className="w-full bg-bg border border-surface rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors appearance-none"
              >
                <option>Order Inquiry</option>
                <option>Product Question</option>
                <option>Collaboration</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-muted">Message</label>
              <textarea
                id="message"
                rows={5}
                className="w-full bg-bg border border-surface rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors resize-none"
              ></textarea>
            </div>

            <button className="w-full bg-accent text-bg py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white transition-colors">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
