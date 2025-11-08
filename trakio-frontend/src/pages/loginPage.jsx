const LoginPage = () => {

  // const handleLogin = () => {
  //   console.log('Login button clicked');
  //   try {
  //      const res = axios.post(`${import.meta.env.BASE_API_URL}/auth/google`);
  //      window.location = res.data?.redirectUrl || '/';
  //   }
  //   catch(error){
  //     console.log("error while login",error);

  //   }
  // };

  const handleLogin = () => {
    console.log(import.meta.env.VITE_API_BASE_URL);

    window.location.href = `${import.meta.env.VITE_API_BASE_URL}/auth/google`;
  };

  return (
    <div
      className={`
        min-h-screen flex items-center justify-center
        bg-gray-900
        bg-[url('../src/assets/bg.jpeg')] bg-cover bg-center
        lg:bg-none
      `}
    >
      <div
        className="bg-opacity-90 rounded-lg shadow-lg w-full
                   overflow-hidden grid grid-cols-1 lg:grid-cols-2
                   min-h-[500px] lg:min-h-screen"
      >
        {/* Left image only visible on large screens */}
        <img
          src="../src/assets/bg.jpeg"
          alt="Person working on laptop with analytics on screen"
          className="hidden lg:block object-cover w-full h-full"
        />

        {/* Right form */}
        <div className="p-10 flex flex-col justify-center bg-transparent">
          <h2 className="text-center text-white text-2xl font-semibold mb-8">
            Welcome back!
          </h2>

          <button
            type="button"
            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-md flex items-center justify-center py-3 mb-6 transition"
            onClick={handleLogin}
          >
            <img
              src="https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg"
              alt="Google logo"
              className="w-6 h-6 mr-3"
            />
            Sign in with Google
          </button>

          {/* Add other form elements here */}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
