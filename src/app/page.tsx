import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob animation-delay-2000"></div>

      <div className="z-10 text-center max-w-2xl px-6">
        <h1 className="text-7xl font-bold mb-6 tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
            EcoCompute
          </span>
        </h1>
        
        <p className="text-xl text-gray-300 mb-12 leading-relaxed">
          The decentralized compute layer for the AI era. 
          <br/>
          Turn your idle device into a revenue stream, or access limitless power on demand.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link href="/user" className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-200"></div>
            <button className="relative px-8 py-4 bg-black rounded-2xl leading-none flex items-center divide-x divide-gray-600">
              <span className="flex items-center space-x-5">
                <span className="pr-6 text-gray-100 font-bold text-lg">Join as Contributor</span>
              </span>
              <span className="pl-6 text-pink-400 group-hover:text-pink-300 transition duration-200">
                Earn &rarr;
              </span>
            </button>
          </Link>

          <Link href="/company" className="group relative">
             <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-200"></div>
            <button className="relative px-8 py-4 bg-black rounded-2xl leading-none flex items-center divide-x divide-gray-600">
              <span className="flex items-center space-x-5">
                <span className="pr-6 text-gray-100 font-bold text-lg">Hire Compute</span>
              </span>
              <span className="pl-6 text-cyan-400 group-hover:text-cyan-300 transition duration-200">
                Build &rarr;
              </span>
            </button>
          </Link>
        </div>
      </div>
      
      <div className="absolute bottom-10 text-gray-500 text-sm">
        Powered by Decentralized Intelligence
      </div>
    </div>
  );
}