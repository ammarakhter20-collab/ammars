import React from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
const LoginComp = ({
  email,
  setEmail,
  password,
  setPassword,
  handleLogin,
  emailError,
  passwordError,
  messages,
  loadingSpinner,
}) => {
  const navigate = useNavigate();

  const handleSignUp = () => {
    // Navigate to the Sign-Up page
    console.log("in function");
    navigate('/signup');
  };
console.log("Loading Spinner", loadingSpinner);
  
  return (
    <>
    {loadingSpinner ? ( // Show loading spinner while loading is true
        <LoadingSpinner />
    ):(
    <div className="min-h-screen bg-cover bg-center py-20 flex flex-col justify-center" style={{ backgroundImage: `url(/assets/images/LoginBackground.png)` }}>
      <div className="max-w-[110rem] mx-auto px- lg:px-12">
        <div className="bg-cover bg-center p-10 rounded-3xl" style={{ backgroundImage: `url(/assets/images/update.jpg)` }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-11 px-10">
            <div className="col">
              <img src="/assets/images/logoText.png" alt="logoText" className="h-28 w-full object-contain" />
              <p className="text-white text-lg font-semibold mt-7 mb-4">Welcome to C.U.S.T FYP management portal</p>
              <h1 className="text-white text-5xl font-semibold">Login</h1>
              <div className="Inputfields py-4 w-3/4 flex flex-col gap-2">
                <form onSubmit={handleLogin}>
                  <div className="Inputfields py-4 w-3/4 flex flex-col gap-2">
                    <div>
                      <label htmlFor="email" className="block mb-2 text-sm font-medium text-white ">Email</label>
                      <input
                        type="text"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`bg-primary  text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5  ${emailError && 'border-red-500'}`}
                        placeholder="Enter your email"
                        required
                      />
                      {emailError && (
                        <p className="text-sm text-red-500 mt-1">{emailError}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="password" className="block mb-2 text-sm font-medium text-white ">Password</label>
                      <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={`bg-primary  text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 ${passwordError && 'border-red-500'}`}
                        placeholder="Enter your password"
                        required
                      />
                      {passwordError && (
                        <p className="text-sm text-red-500 mt-1">{passwordError}</p>
                      )}
                    </div>
                  <div className="buttons flex flex-row gap-2 justify-center mt-2">
                    <button
                      type="button"
                      className="py-2 px-10 me-2 mb-2 text-white bg-primary hover:bg-white hover:text-black focus:ring-4 border-gray-200 focus:ring-blue-300 font-medium rounded-lg text-sm dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
                    onClick={handleSignUp}
                    >
                      Sign-Up
                    </button>
                    <button
                      type="submit"
                      className="py-2 px-12 me-2 mb-2 text-sm font-medium text-white focus:outline-none bg-secondary rounded-lg border border-gray-200 hover:bg-primary hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-200 "
                    >
                      Login
                    </button>
                  </div>
                  </div>
                  {messages && (
                    <p className="text-sm text-red-500 mt-2">{messages}</p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    )}
    </>
  );
}

export default LoginComp;
