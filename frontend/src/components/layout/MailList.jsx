const MailList = () => {
    return (
      <div className="w-full flex justify-center mb-20 px-4">
        <div
          className="
            max-w-4xl w-full
            bg-gradient-to-br from-rose-50 via-white to-rose-100
            rounded-3xl shadow-lg
            px-6 py-12 text-center
            transform transition-all duration-700
            hover:shadow-2xl hover:-translate-y-1
          "
        >
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Save time, save money!
          </h1>
  
          {/* Description */}
          <p className="text-gray-600 mb-8 text-base md:text-lg">
            Sign up and we’ll send the best stays and exclusive deals straight to
            your inbox
          </p>
  
          {/* Input + Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="
                w-full sm:w-96
                px-5 py-3
                rounded-full
                border border-gray-300
                outline-none
                focus:ring-2 focus:ring-rose-400
                focus:border-rose-400
                transition-all duration-300
              "
            />
  
            <button
              className="
                px-8 py-3
                rounded-full
                bg-rose-500 text-white font-semibold
                hover:bg-rose-600
                hover:scale-105
                active:scale-95
                transition-all duration-300
                shadow-md hover:shadow-lg
              "
            >
              Subscribe
            </button>
          </div>
  
          {/* Small note */}
          <p className="text-xs text-gray-400 mt-6">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </div>
    );
  };
  
  export default MailList;
  