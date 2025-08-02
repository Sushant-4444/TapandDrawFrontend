import { useState } from "react";
import OtpForm from "../components/OtpForm.jsx";
import RegisterForm from "../components/RegisterForm.jsx";

const Register = () => {
    const [email, setEmail] = useState(null);

    return (
        <>
        <div className="registration-container flex justify-center items-center h-screen w-full bg-[#fbfbfb] max-md:flex-col max-md:h-screen max-md:w-full">
            <div className="left-child-reg w-[50%] overflow-hidden  h-screen max-md:w-full max-md:h-[50%] flex justify-center items-center max-md:mb-[10vh] max-md:overflow-hidden">
                <img src="/assets/ik-signup-desktop-v2.jpg" alt="" />
            </div>
            <div className="right-child-reg w-[50%] h-screen flex justify-center items-center max-md:w-full max-md:h-[50%]">
            {email ? (
                <div className="flex flex-col items-center justify-center h-screen">
                <OtpForm email={email} />
                </div>
            ) : (
                <RegisterForm onSuccess={(email) => setEmail(email)} />
            )}
            </div>

        </div>
            </>
        
    );

   
}
export default Register;