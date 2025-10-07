import React from 'react'
import frameImage from "../assets/frame.png"
import SignupForm from './SignupForm'
import LoginForm from './LoginForm'
import {FcGoogle} from "react-icons/fc"


const Template = ({title, desc1, desc2, image, formtype, setIsLoggedIn}) => {

    // console.log("ye rha mera form type");
    // console.log(formtype)
return (
    <div className="flex justify-between py-12 mx-auto gap-4">
        <div className="flex-1">
            <h1 className="font-semibold text-2xl">{title}</h1>
            <p className="mt-4 text-lg">
                <span>{desc1}</span>
                <br />
                <span className="italic">{desc2}</span>
            </p>

            {formtype === "signup" ? (
                <SignupForm setIsLoggedIn={setIsLoggedIn} />
            ) : (
                <LoginForm setIsLoggedIn={setIsLoggedIn} />
            )}

            <div className="flex items-center my-4 gap-2">
                <div className="flex-1 h-px bg-gray-700"></div>
                <p className="font-medium">OR</p>
                <div className="flex-1 h-px bg-gray-700"></div>
            </div>

            <button className="w-full flex justify-center items-center rounded font-medium text-white border border-gray-700 px-4 py-2 gap-2 mt-6">
                <FcGoogle />
                <p>Sign Up with Google</p>
            </button>
        </div>
        
        <div className="flex-1 relative">
            <img
                src={frameImage}
                alt="Pattern"
                width={558}
                height={504}
                loading="lazy"
            />

            <img
                src={image}
                alt="Students"
                width={558}
                height={490}
                loading="lazy"
                className="absolute -top-4 right-4"
            />    
        </div>
    </div>
)
}

export default Template
