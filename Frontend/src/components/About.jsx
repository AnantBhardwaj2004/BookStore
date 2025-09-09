import React from "react";

function About() {
  return (
    <div className="max-w-screen-lg mx-auto p-6 mt-20">
      <h1 className="text-3xl font-bold text-pink-600 mb-4">About Us</h1>
      <p className="text-gray-700 leading-7">
        Welcome to <span className="font-semibold">BookStore</span>! 📚  
        Our mission is to make reading accessible and enjoyable for everyone.  
        We provide a wide range of books including free and premium titles, 
        so that book lovers from all walks of life can enjoy their favorite reads.
      </p>
      <p className="mt-4 text-gray-700 leading-7">
        Whether you’re a casual reader or a passionate learner, we’ve got something for you.  
        Thank you for choosing us as your go-to place for books!
      </p>
    </div>
  );
}

export default About;
