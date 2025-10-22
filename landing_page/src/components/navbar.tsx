import Image from "next/image";

function Navbar() {
  return (
    <div className=" flex  justify-between p-4 shadow md:px-20 fixed top-0 left-0 w-full z-50 bg-white">
      <div className="flex items-center gap-2">
        <Image
          className=""
          src="/logo.png"
          alt="Next.js logo"
          width={100}
          height={80}
          priority
        />
      </div>
      <div className="flex gap-6 items-center ">
        <button className="font-medium">Login</button>

        <button className="bg-primary text-white px-6 py-2 font-medium rounded-md hover:bg-primary/90 transition">
          Sign Up
        </button>
      </div>
    </div>
  );
}

export default Navbar;
