import React, { useState } from "react";

const Form2 = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <div className="w-[100vw] h-[100vh] flex justify-center items-center flex-col bg-pink-950">
      <h1 className="text-3xl mb-4 font-bold text-white">Login Form</h1>
      <form
        onSubmit={handleSubmit}
        className="w-[500px] bg-emerald-400 text-black p-8 rounded-lg shadow-lg"
      >
        {/* First Name */}
        <div className="mb-4">
          <label htmlFor="firstName" className="mb-2 block">
            First Name:
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            className="border rounded-md p-2 w-full text-white ring-2 hover:ring-amber-700 hover:bg-blue-950"
            onChange={handleInputChange}
            value={formData.firstName}
            required
          />
        </div>

        {/* Last Name */}
        <div className="mb-4">
          <label htmlFor="lastName" className="mb-2 block">
            Last Name:
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            className="border rounded-md p-2 w-full text-white ring-2 hover:ring-amber-700 hover:bg-blue-950"
            onChange={handleInputChange}
            value={formData.lastName}
            required
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label htmlFor="email" className="mb-2 block">
            Email:
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="border rounded-md p-2 w-full text-white ring-2 hover:ring-amber-700 hover:bg-blue-950"
            onChange={handleInputChange}
            value={formData.email}
            required
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label htmlFor="password" className="mb-2 block">
            Password:
          </label>
          <input
            type="password"
            id="password"
            name="password"
            className="border rounded-md p-2 w-full text-white ring-2 hover:ring-amber-700 hover:bg-blue-950"
            onChange={handleInputChange}
            value={formData.password}
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-4 bg-blue-800 px-4 py-2  text-white w-full hover:bg-amber-950 hover:cursor-pointer rounded-lg"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form2;