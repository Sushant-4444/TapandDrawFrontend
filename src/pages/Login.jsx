import LoginForm from "../components/LoginForm.jsx";

const Login = () => {
    return (
        <div className="registration-container flex overflow-hidden justify-center items-center h-screen w-full bg-[#fff6ea] max-md:flex-col max-md:h-screen max-md:w-full">
        <div className="left-child-reg w-[50%] h-screen max-md:w-full max-md:h-[50%] flex justify-center items-center max-md:mb-[10vh] max-md:overflow-hidden">
            <img src="/assets/ik-signup-desktop-v2.jpg" alt="" />
        </div>
        <div className="right-child-reg w-[50%] h-screen flex justify-center items-center max-md:w-full max-md:h-[50%]">
        <LoginForm />
        </div>
        </div>
    );
    }
export default Login;