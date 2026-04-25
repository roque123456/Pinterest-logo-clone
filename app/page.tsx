export default function Home() {
  return (
    <div className="relative min-h-screen text-white overflow-hidden">

      {/* SINGLE BACKGROUND IMAGE */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/logo/pinterest.jpg/"
          alt="background"
          className="w-full h-full object-cover blur-md scale-110"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* TOP LEFT SIGN UP */}
      <div className="absolute top-6 left-6 z-20">
        <button className="border border-white px-4 py-1 rounded-full hover:bg-white hover:text-black transition">
          Sign up
        </button>
      </div>

      {/* LOGIN MODAL */}
      <div className="flex items-center justify-center min-h-screen relative z-10">
        <div className="bg-black w-[380px] rounded-2xl p-8 shadow-2xl border border-gray-700">
          
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <div className="w-10 h-10 bg-red-500  rounded-full flex items-center justify-center text-white font-bold">
              P
            </div>
          </div>

          {/* Title */}
          <h2 className="text-center text-2xl font-bold text-red-400 mb-6">
            Log in to see more
          </h2>

          {/* Form */}
          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 rounded-xl bg-black border border-gray-600 outline-none focus:border-green-400"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 rounded-xl bg-black border border-gray-600 outline-none focus:border-green-400"
            />

            <button className="text-sm text-blue-400 hover:underline">
              Forgot your password?
            </button>

            <button className="w-full border border-gray-500 py-2 rounded-full hover:bg-white hover:text-black transition">
              Log in
            </button>

            <p className="text-center text-sm">OR</p>

            <button className="w-full border border-green-500 py-2 rounded-full hover:bg-green-500 hover:text-black transition">
              Continue with Google
            </button>

            <button className="w-full border border-green-500 py-2 rounded-full hover:bg-green-500 hover:text-black transition">
              Use QR code
            </button>

            <p className="text-xs text-center text-gray-400 mt-4">
              Not on Pinterest yet?{" "}
              <span className="text-green-400 underline cursor-pointer">
                Sign up
              </span>
            </p>

            <p className="text-[10px] text-center text-gray-500 mt-2">
              By continuing, you agree to Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}