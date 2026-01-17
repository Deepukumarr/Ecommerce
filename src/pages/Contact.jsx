// import React from 'react';

// const Contact = () => {
//   return (
//     <div className="min-h-screen bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] flex items-center justify-center px-4 py-10">
//       <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-10 w-full max-w-5xl">
//         <h2 className="text-4xl font-bold text-white text-center mb-10">Get in Touch with <span className="text-red-400">Zaptro</span></h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {/* Info Section */}
//           <div className="text-white space-y-6">
//             <div>
//               <h3 className="text-2xl font-semibold">Contact Info</h3>
//               <p className="text-gray-300">Have a question or need support? We're here to help you with your electronics journey.</p>
//             </div>
//             <div>
//               <p><strong>📍 Address:</strong> 123 Tech Lane, Kolkata, India</p>
//               <p><strong>📧 Email:</strong> support@zaptro.com</p>
//               <p><strong>📞 Phone:</strong> +91 98765 43210</p>
//             </div>
//           </div>

//           {/* Form Section */}
//           <form className="space-y-6">
//             <div>
//               <label className="block text-white mb-1">Your Name</label>
//               <input type="text" placeholder="John Doe" className="w-full px-4 py-2 bg-white/20 border border-white/30 text-white rounded-xl placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500" />
//             </div>
//             <div>
//               <label className="block text-white mb-1">Email Address</label>
//               <input type="email" placeholder="john@example.com" className="w-full px-4 py-2 bg-white/20 border border-white/30 text-white rounded-xl placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500" />
//             </div>
//             <div>
//               <label className="block text-white mb-1">Your Message</label>
//               <textarea rows="4" placeholder="Type your message..." className="w-full px-4 py-2 bg-white/20 border border-white/30 text-white rounded-xl placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
//             </div>
//             <button type="submit" className="w-full bg-gradient-to-r from-red-500 to-purple-500 text-white font-semibold py-2 rounded-xl hover:opacity-90 transition-all duration-300">
//               Send Message 🚀
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Contact;

import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] flex items-center justify-center px-4 py-14">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12 w-full max-w-6xl">

        {/* HEADER */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Get in Touch with{" "}
            <span className="text-red-400">Zentro</span>
          </h2>
          <p className="text-gray-300 mt-3 max-w-2xl mx-auto">
            Have a question, feedback, or need support?  
            We’re here to help you every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* INFO SECTION */}
          <div className="text-white space-y-6">
            <div>
              <h3 className="text-2xl font-semibold mb-2">
                Contact Information
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Reach out to us anytime for assistance with your orders,
                products, or general inquiries.
              </p>
            </div>

            <div className="space-y-3 text-gray-200">
              <p>
                <span className="font-semibold text-white">📍 Address:</span>{" "}
                123 Tech Lane, New Delhi, India
              </p>
              <p>
                <span className="font-semibold text-white">📧 Email:</span>{" "}
                support@zentro.com
              </p>
              <p>
                <span className="font-semibold text-white">📞 Phone:</span>{" "}
                +91 98765 43210
              </p>
            </div>

            <div className="pt-6 border-t border-white/20">
              <p className="text-gray-300">
                We usually respond within{" "}
                <span className="text-white font-semibold">24 hours</span>.
              </p>
            </div>
          </div>

          {/* FORM SECTION */}
          <form className="space-y-6">
            <div>
              <label className="block text-white mb-1 font-medium">
                Your Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-4 py-3 bg-white/20 border border-white/30 text-white rounded-xl placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <div>
              <label className="block text-white mb-1 font-medium">
                Email Address
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full px-4 py-3 bg-white/20 border border-white/30 text-white rounded-xl placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <div>
              <label className="block text-white mb-1 font-medium">
                Your Message
              </label>
              <textarea
                rows="4"
                placeholder="Type your message here..."
                className="w-full px-4 py-3 bg-white/20 border border-white/30 text-white rounded-xl placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-red-500 to-purple-500 text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-red-500/40"
            >
              Send Message 🚀
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
