import React, { useEffect, useState } from 'react'
import logo from '../assets/images/swiggy_logo.png'
import { RiArrowRightUpLine } from "react-icons/ri";
import { IoMenu } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import { IoIosArrowDown } from "react-icons/io";
import fruite from '../assets/images/fruite.png'
import sushi from '../assets/images/Sushi_replace.avif'
import food from '../assets/images/food1.png'
import food2 from '../assets/images/food2.png'
import food3 from '../assets/images/food3.png'
import { FaArrowRight } from "react-icons/fa6";
import { IoMdArrowDropright } from "react-icons/io";
import { IoMdArrowDropleft } from "react-icons/io";
import { useNavigate } from 'react-router';
import { ImCross } from "react-icons/im";



const Hero = ({ openLogin, isLoggedIn, setIsLoggedIn }) => {
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);
    const [dropDown, setDropDown] = useState(false);
    const [userName, setUserName] = useState("M"); // default

    useEffect(() => {
        const name = localStorage.getItem("userName");
        if (name) setUserName(name);
    }, []);

    return (
        <section className='bg-orange-500 w-auto md:w-full h-330 md:h-200'>

            <nav className='max-w-7xl mx-auto flex items-center justify-between p-4 md:p-16 '>

                <div className='flex items-center '>
                    <img src={logo} alt="Swiggy logo" className='w-auto h-10 md:h-12  ' />
                </div>
                <ul className='hidden md:flex items-center gap-4 lg:gap-8  cursor-pointer'>
                    <li className='text-1xl md:text-2xl text-white font-bold '>Swiggy Corporate</li>
                    <li className='text-1xl md:text-2xl text-white font-bold '>Partner with us</li>


                    {/*buttons*/}
                    {isLoggedIn ? (
                        <div className="relative">
                            {/* Avatar */}
                            <div
                                onClick={() => setDropDown(!dropDown)}
                                className="w-12 h-12 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold cursor-pointer"
                            >
                                {userName.charAt(0).toUpperCase()}
                            </div>

                            {/* Dropdown */}
                            {dropDown && (
                                <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg p-2">
                                    <button
                                        onClick={() => {
                                            setIsLoggedIn(false);
                                            setDropDown(false);
                                        }}
                                        className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-md"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <a
                            className="border-none rounded-2xl bg-black font-bold text-white flex items-center justify-center px-4 py-2 w-40 h-15 hover:bg-gray-500 transition cursor-pointer"
                            onClick={openLogin}
                        >
                            Sign in
                        </a>
                    )}

                </ul>

                {/*mbile menu icon*/}
                <div className='flex md:hidden text-4xl text-white cursor-pointer' onClick={() => setMenuOpen(!menuOpen)}>
                    <IoMenu />
                </div>

                {menuOpen && (
                    <div className="fixed inset-0 bg-black/40 z-50">

                        {/* Side Menu */}
                        <div className="w-full h-full bg-white p-6">

                            {/* Close Button */}
                            <div className="text-right">
                                <button className="text-2xl"
                                    onClick={() => setMenuOpen(false)} > <ImCross />
                                </button>
                            </div>

                            {/* Menu Items */}
                            <ul className="mt-6 space-y-6 text-lg font-semibold">
                                <li className="cursor-pointer">Swiggy Corporate</li>
                                <li className="cursor-pointer">Partner with us</li>
                                <a onClick={openLogin}>Sign In</a>
                            </ul>

                        </div>
                    </div>

                )}


            </nav>

            {/*hero section */}
            <section className='relative overflow-hidden min-h-128 pb- md:pb-0 '>
                <img
                    src={fruite}
                    alt="fruite"
                    className='left-0 top-1/2 transform -translate-y-1/2 w-18  md:w-60 absolute ' />
                <img
                    src={sushi}
                    alt=""
                    className='right-0 top-1/2 transform -translate-y-1/2 w-18 md:w-60 absolute ' />


                <div className='flex flex-col text-center px-4 py-12 items-center justify-center  '>
                    <h1 className=' text-2xl md:text-5xl max-w-3xl  text-center text-white font-bold'>Order food & groceries. Discover best restaurants. Swiggy it!</h1>

                    {/* inputs*/}
                    <div className='flex flex-col items-center   gap-4 mt-8 md:flex-row w-full max-w-3xl '>

                        <div className="relative w-full md:w-80">
                            {/* Location Icon - Left */}
                            <CiLocationOn className="absolute left-4 text-orange-500 top-1/2 transform -translate-y-1/2  text-xl" />

                            {/* Input Field */}
                            <input
                                type="text"
                                placeholder="Enter your delivery location"
                                className="w-full h-15 pl-10 pr-10 rounded-2xl border bg-white text-gray-700 placeholder-gray-400"
                            />

                            {/* Arrow Down Icon - Right */}
                            <IoIosArrowDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-xl" />
                        </div>
                        <div className="relative w-full md:w-96">
                            <input
                                type="text"
                                placeholder="Search for restaurant, item or more"
                                className="w-full h-15 rounded-2xl bg-white border px-4 pr-12 text-gray-700 placeholder-gray-400"
                            />
                            <CiSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-xl" />
                        </div>
                    </div>
                </div>
                {/*cards*/}
                <section className='flex flex-col md:flex-row items-center justify-center gap-6  px-4' onClick={() => navigate("/dashboard")}>
                    <div className='border-none w-60 h-60 rounded-3xl  p-4 bg-white'>
                        <h1 className='uppercase font-bold text-start  text-2xl'> Food delivery</h1>
                        <p className='uppercase text-start text-1xl text-gray-500'>from restaurants</p>
                        <button className='border-none rounded-2xl w-30 mt-2 text-orange-500 bg-orange-100 font-bold uppercase  '>Upto 60% off</button>
                        <div className='flex items-end justify-between'>
                            <div className='border w-10 h-10 flex items-center justify-center rounded-3xl bg-orange-500 text-2xl text-white '>
                                <FaArrowRight />
                            </div>

                            <img src={food} alt="food image" className='w-30 h-30   ' />
                        </div>
                    </div >


                    <div className='border-none w-60 h-60 rounded-3xl  p-4 bg-white'>
                        <h1 className='uppercase font-bold text-start  text-2xl'> instamart</h1>
                        <p className='uppercase text-start text-1xl text-gray-500'>instant grocery</p>
                        <button className='border-none rounded-2xl w-30 mt-2 text-orange-500 bg-orange-100 font-bold uppercase  '>Upto 60% off</button>
                        <div className='flex items-end justify-between'>
                            <div className='border w-10 h-10 flex items-center justify-center rounded-3xl bg-orange-500 text-2xl text-white '>
                                <FaArrowRight />
                            </div>

                            <img src={food2} alt="food image" className='w-30 h-30 rounded-4xl p-2 ' />
                        </div>
                    </div >

                    <div className='border-none w-60 h-60 rounded-3xl  p-4 bg-white '>
                        <h1 className='uppercase font-bold text-start  text-2xl'> dineout</h1>
                        <p className='uppercase text-start text-1xl text-gray-500'>eat out&save more</p>
                        <button className='border-none rounded-2xl w-30 mt-2 text-orange-500 bg-orange-100 font-bold uppercase  '>Upto 50% off</button>
                        <div className='flex items-end justify-between'>
                            <div className='border w-10 h-10 flex items-center justify-center rounded-3xl bg-orange-500 text-2xl text-white '>
                                <FaArrowRight />
                            </div>

                            <img src={food3} alt="food image" className='w-30 h-30  rounded-4xl p-2 ' />
                        </div>
                    </div >

                </section>
                <div className="bg-white  flex items-center justify-between mt-8 mx-18 md:mx-32 ">
                    <IoMdArrowDropleft className='text-3xl cursor-pointer ' />
                    <IoMdArrowDropright className='text-3xl cursor-pointer' />
                </div>

            </section>




        </section>
    )
}

export default Hero
