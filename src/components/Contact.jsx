import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser'; // Import EmailJS
import { 
  FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaMapMarkerAlt, 
  FaPaperPlane, FaCopy, FaCheck, FaPhone, FaWhatsapp 
} from 'react-icons/fa';

const Contact = ({ darkMode }) => {
  const form = useRef(); // Form ka reference
  const [copied, setCopied] = useState(false);
  const [showPhonePopup, setShowPhonePopup] = useState(false);
  const [loading, setLoading] = useState(false); // Loading state for button

  // UNIVERSAL COPY FIX
  const handleCopyEmail = () => {
    const email = "shivagupta2580g@gmail.com";
    const tempInput = document.createElement("input");
    tempInput.value = email;
    document.body.appendChild(tempInput);
    tempInput.select();
    tempInput.setSelectionRange(0, 99999);
    document.execCommand("copy");
    document.body.removeChild(tempInput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // EMAIL JS SEND FUNCTION
  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    // Apne EmailJS keys yaha daalna (Ya .env file se lena better rahega)
   const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
          console.log(result.text);
          alert("Message Sent Successfully!");
          e.target.reset(); // Form clear kar dega
      }, (error) => {
          console.log(error.text);
          alert("Failed to send message. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const socialLinks = [
    { icon: FaGithub, url: "https://github.com/shivagupta-023" },
    { icon: FaLinkedin, url: "https://www.linkedin.com/in/shiva-gupta-9a9183317/" },
    { icon: FaInstagram, url: "https://www.instagram.com/shivagupta_023/" }
  ];

  const phoneNumber = "+91 81308 22748";
  const message = "Hello! I visited your portfolio and want to discuss a project.";


  return (
    <section
      id="contact"
      className={`relative pt-20 md:pt-24 pb-10 px-4 md:px-6 overflow-hidden ${
        darkMode ? "bg-black" : "bg-gray-50"
      }`}
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] right-[-20%] w-[250px] md:w-[420px] h-[250px] md:h-[420px] bg-[#E40B53] rounded-full blur-[110px] opacity-10"></div>
        <div className="absolute bottom-[5%] left-[-20%] w-[200px] md:w-[350px] h-[200px] md:h-[350px] bg-blue-600 rounded-full blur-[100px] opacity-10"></div>
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-16 items-start relative z-10">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* ...Left Side Content Same as before... */}
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] md:text-xs font-semibold mb-6 border ${
              darkMode
                ? "border-green-500/20 bg-green-500/10 text-green-400"
                : "border-green-600/20 bg-green-100 text-green-700"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Available for new projects
          </div>

          <h2 className={`text-3xl sm:text-4xl md:text-6xl font-bold mb-6 leading-tight ${darkMode ? "text-white" : "text-gray-900"}`}>
            Let's work <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E40B53] to-blue-600">
              together.
            </span>
          </h2>

          <p className={`text-base md:text-lg mb-8 max-w-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            Have an idea in mind? I'm open to collaborations, partnerships, or a quick virtual chat.
          </p>

          {/* EMAIL BOX */}
          <div
            onClick={handleCopyEmail}
            className={`group flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all border ${
              darkMode
                ? "bg-white/5 border-white/10 hover:border-[#E40B53]/50"
                : "bg-white border-gray-300 shadow-sm hover:border-[#E40B53]/50"
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E40B53] to-pink-600 flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-110">
              <FaEnvelope size={20} />
            </div>
            <div className="flex-1">
              <p className={`text-xs md:text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Mail me at</p>
              <p className={`text-sm md:text-lg font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>
                shivagupta2580g@gmail.com
              </p>
            </div>
            <div className="text-[#E40B53]">
              {copied ? <FaCheck /> : <FaCopy className="opacity-0 group-hover:opacity-100 transition-opacity" />}
            </div>
          </div>

          {/* PHONE BOX */}
          <div
            onClick={() => setShowPhonePopup(true)}
            className={`group flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all mt-6 border ${
              darkMode
                ? "bg-white/5 border-white/10 hover:border-[#E40B53]/50"
                : "bg-white border-gray-300 shadow-sm hover:border-[#E40B53]/50"
            }`}
          >
             <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
              <FaPhone size={20} />
            </div>
            <div>
              <p className={`text-xs md:text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Call / WhatsApp</p>
              <p className={`text-sm md:text-lg font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>
                {phoneNumber}
              </p>
            </div>
          </div>

          {/* LOCATION */}
          <div className="flex items-center gap-4 p-4 rounded-xl mt-6">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${darkMode ? "bg-gray-800 text-gray-300" : "bg-gray-200 text-gray-600"}`}>
              <FaMapMarkerAlt />
            </div>
            <div>
              <p className={`text-xs md:text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Based in</p>
              <p className={`text-sm md:text-lg font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>
                New Delhi, India
              </p>
            </div>
          </div>

          {/* SOCIALS */}
          <div className="flex gap-4 mt-8">
            {socialLinks.map((item, i) => {
              const Icon = item.icon;
              return (
                <a key={i} href={item.url} target="_blank" rel="noopener noreferrer"
                  className={`p-4 rounded-full border transition-all ${
                    darkMode
                      ? "border-gray-700 bg-gray-900 text-gray-400 hover:text-white hover:border-[#E40B53]"
                      : "border-gray-300 bg-white text-gray-600 shadow-sm hover:text-[#E40B53] hover:border-[#E40B53]"
                  }`}
                >
                  <Icon size={22} />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* RIGHT SIDE — FORM */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`p-6 md:p-10 rounded-2xl border backdrop-blur-xl ${
            darkMode ? "bg-white/5 border-white/10" : "bg-white/80 border-gray-300 shadow-lg"
          }`}
        >
          {/* FORM CONNECTED TO EMAILJS */}
          <form ref={form} onSubmit={sendEmail} className="space-y-6">

            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Your Name
                </label>
                <input
                  type="text"
                  name="user_name" // IMPORTANT for EmailJS
                  required
                  placeholder="John Doe"
                  className={`w-full p-4 rounded-xl border outline-none ${
                    darkMode
                      ? "bg-black/40 border-gray-700 text-white placeholder-gray-500 focus:border-[#E40B53]"
                      : "bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-[#E40B53]"
                  }`}
                />
              </div>

              <div className="space-y-2">
                <label className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Your Email
                </label>
                <input
                  type="email"
                  name="user_email" // IMPORTANT for EmailJS
                  required
                  placeholder="john@example.com"
                  className={`w-full p-4 rounded-xl border outline-none ${
                    darkMode
                      ? "bg-black/40 border-gray-700 text-white placeholder-gray-500 focus:border-[#E40B53]"
                      : "bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-[#E40B53]"
                  }`}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                Subject
              </label>
              <input
                type="text"
                name="subject" // IMPORTANT for EmailJS
                required
                placeholder="Project Inquiry"
                className={`w-full p-4 rounded-xl border outline-none ${
                  darkMode
                    ? "bg-black/40 border-gray-700 text-white placeholder-gray-500 focus:border-[#E40B53]"
                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-[#E40B53]"
                }`}
              />
            </div>

            <div className="space-y-2">
              <label className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                Message
              </label>
              <textarea
                rows="4"
                name="message" // IMPORTANT for EmailJS
                required
                placeholder="Tell me about your project..."
                className={`w-full p-4 rounded-xl border outline-none resize-none ${
                  darkMode
                    ? "bg-black/40 border-gray-700 text-white placeholder-gray-500 focus:border-[#E40B53]"
                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-[#E40B53]"
                }`}
              ></textarea>
            </div>

            <button
              type="submit" // CHANGED to submit
              disabled={loading}
              className={`w-full py-4 bg-gradient-to-r from-[#E40B53] to-pink-600 hover:from-pink-600 hover:to-[#E40B53] text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-[2px] ${
                  loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loading ? (
                  <span>Sending...</span>
              ) : (
                  <>
                      <FaPaperPlane /> Send Message
                  </>
              )}
            </button>
          </form>
        </motion.div>
      </div>

      {/* PHONE POPUP - Same as before */}
      {showPhonePopup && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setShowPhonePopup(false)}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`p-6 rounded-2xl w-72 text-center border ${
              darkMode ? "bg-[#111] border-gray-800 text-white" : "bg-white border-gray-300 text-gray-900"
            }`}
          >
            <h3 className="text-lg font-semibold mb-4">Contact Options</h3>

            <a href={`tel:${phoneNumber}`} className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-xl mb-3 transition-all">
              <FaPhone className="text-xl" />
              <span className="font-medium">Call Now</span>
            </a>

            <a href={`https://wa.me/${phoneNumber.replace(/\s+/g, '').replace('+', '')}?text=${encodeURIComponent(message)}`} target="_blank" className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white w-full py-3 rounded-xl transition-all">
              <FaWhatsapp className="text-xl" />
              <span className="font-medium">WhatsApp</span>
            </a>

            <button className="mt-4 text-sm opacity-70 hover:opacity-100" onClick={() => setShowPhonePopup(false)}>
              Cancel
            </button>
          </motion.div>
        </div>
      )}

      {/* FOOTER */}
      <div className={`mt-16 md:mt-24 pt-6 border-t text-center ${darkMode ? "border-gray-800" : "border-gray-300"}`}>
        <p className={`text-xs md:text-sm font-mono flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 ${darkMode ? "text-gray-500" : "text-gray-600"}`}>
          Designed & Built by <span className="text-[#E40B53] font-bold">Shiva</span>
          <span className="hidden md:inline">|</span>
          <span className="opacity-70">© 2025 CodexShiva</span>
        </p>
      </div>
    </section>
  );
};

export default Contact;