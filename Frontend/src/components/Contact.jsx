import React from "react";

function Contact() {
  return (
    <div className="max-w-screen-lg mx-auto p-6 mt-20 text-center">
      <h1 className="text-3xl font-bold text-pink-600 mb-4">Contact Us</h1>
      <p className="text-gray-700 leading-7">
        Have any questions? We'd love to hear from you!  
        You can reach us at:  
      </p>
      <p className="mt-4 font-semibold">📧 Email: support@bookstore.com</p>
      <p className="mt-2 font-semibold">📞 Phone: +91 98765 43210</p>
      <p className="mt-2 text-gray-600">
        Or visit us at our main office: BookStore HQ, New Delhi, India
      </p>
    </div>
  );
}

export default Contact;
