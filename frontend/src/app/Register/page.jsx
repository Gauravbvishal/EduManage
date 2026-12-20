'use client'

import React, { useState } from 'react'

function Registerpage() {

  const [category, setCategory] = useState('Student')

  const data = [
    {
      type: 'Student portal',
      content: 'Check your timetable, grades and assignments, and see your attendance record.'
    },
    {
      type: 'Teacher portal',
      content: 'Take attendances, enter marks, set homework and message parents.'
    },
    {
      type: 'Admin portal',
      content: 'Manage students, teachers, courses, attendance and academic records.'
    }
  ]

  const [form, setFormData] = useState({
    fullname: '',
    email: '',
    password: ''
  })

  const portal = data[
    category === 'Student' ? 0 :
      category === 'Teacher' ? 1 : 2
  ]

  function selectCategory(role) {
    setCategory(role)
  }

  // Reusable input handler
  function handleChange(e) {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const userData = {
      ...form,
      role: category
    }
    try {
      const response = await fetch('http://localhost:8000/form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      });
      const result = await response.json();
      console.log(result.message)
    }
    catch (error) {
      console.error(error.message)
    }
  }



  return (
    <div className="min-h-screen bg-[#092c25] flex items-center justify-center p-6">

      <div className="w-full max-w-5xl">

        {/* Header */}

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#F0F7F5]">
            Create Account
          </h1>

          <p className="text-[#B3CCC4] mt-2">
            Choose your role to see the right tools.
          </p>
        </div>

        {/* Role Selection */}

        <div className="flex flex-wrap gap-3 mb-6">

          {['Student', 'Teacher', 'Admin'].map((role) => (

            <button
              key={role}
              type="button"
              onClick={() => selectCategory(role)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${category === role
                  ? 'bg-[#D5EAE5] text-[#022F2E] shadow-lg'
                  : 'bg-[#145A55] text-[#E8F3F1] hover:bg-[#1D6860]'
                }`}
            >
              {role}
            </button>

          ))}

        </div>

        {/* Main Card */}

        <div className="grid md:grid-cols-2 overflow-hidden rounded-2xl border border-[#37665D] shadow-2xl">

          {/* Left Portal Section */}

          <div className="bg-[#022F2E] p-8 md:p-12 flex flex-col justify-center">

            <div className="w-14 h-14 rounded-2xl bg-[#145A55] flex items-center justify-center mb-8">
              <span className="text-3xl">
                {category === 'Student' ? '🎓' :
                  category === 'Teacher' ? '📚' : '🛡️'}
              </span>
            </div>

            <span className="text-[#83B9A9] text-sm font-semibold uppercase tracking-widest">
              Welcome to EduManage
            </span>

            <h2 className="text-3xl font-bold text-[#E8F3F1] mt-4">
              {portal.type}
            </h2>

            <p className="text-[#B3CCC4] mt-5 leading-7">
              {portal.content}
            </p>

            <div className="mt-10 border-t border-[#37665D] pt-6">
              <p className="text-sm text-[#83B9A9]">
                Your education, simplified.
              </p>
            </div>

          </div>

          {/* Right Registration Form */}

          <div className="bg-[#F0F7F5] p-8 md:p-12">

            <h2 className="text-2xl font-bold text-[#022F2E]">
              Get started
            </h2>

            <p className="text-[#54716D] text-sm mt-2 mb-8">
              Enter your details to create an account.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              <div>
                <label htmlFor="fullname" className="block text-sm font-semibold text-[#022F2E] mb-2">
                  Full Name
                </label>

                <input
                  id="fullname"
                  name="fullname"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.fullname}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#E8F3F1] border border-[#C6DCD6] text-[#022F2E] placeholder:text-[#78918B] rounded-xl p-3.5 outline-none focus:ring-2 focus:ring-[#145A55]/20 focus:border-[#145A55]"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#022F2E] mb-2">
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#E8F3F1] border border-[#C6DCD6] text-[#022F2E] placeholder:text-[#78918B] rounded-xl p-3.5 outline-none focus:ring-2 focus:ring-[#145A55]/20 focus:border-[#145A55]"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-[#022F2E] mb-2">
                  Password
                </label>

                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  className="w-full bg-[#E8F3F1] border border-[#C6DCD6] text-[#022F2E] placeholder:text-[#78918B] rounded-xl p-3.5 outline-none focus:ring-2 focus:ring-[#145A55]/20 focus:border-[#145A55]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#022F2E] hover:bg-[#145A55] text-[#F0F7F5] font-semibold p-3.5 rounded-xl transition-all mt-2"
              >
                Register as {category}
              </button>

            </form>

            <p className="text-sm text-center text-[#54716D] mt-7">
              Already have an account?
              <a href="/login" className="text-[#145A55] font-bold ml-1 hover:underline">
                Login
              </a>
            </p>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Registerpage
