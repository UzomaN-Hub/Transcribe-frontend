import Image from "next/image";
import Link from "next/link";

export default function Welcome () {
    return (
        <main className="relative bg-welcomepage bg-center bg-cover bg-no-repeat h-screen flex items-center justify-center">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10 cursor-pointer bg-gray-400/40 flex flex-col items-center p-3 w-96 h-screen md:h-[90vh] transition-all duration-300 md:hover:shadow-2xl md:hover:shadow-blue-200/20 md:hover:drop-shadow-[0_0_45px_rgba(59,130,246,0.3)] 2xl:w-[32rem]">
                
                <div className="flex mt-24 items-center justify-center 2xl:mt-40">
                    <Image 
                    src="/voice.png"
                    alt="speech wave"
                    width={24}
                    height={24}
                    className="object-cover w-[100px] rounded-lg max-h-[120px] outline-none"/>
                </div>
                
                <div className="flex flex-col mt-20 gap-3 items-center justify-center">
                    <h2 className="text-black font-bold text-2xl text-center">Welcome to <br />Transcribe</h2>
                    <p className="text-center text-sm mb-10">Unlimited Cloud Storage of Audio files <br /> (up to 500 hours)</p>
                </div>

                <Link href="/transcribe">
                    <button className="bg-gray-300 px-6 py-3 text-stone-950 hover:text-blue-500 rounded-md cursor-pointer 2xl:mt-52">Next</button>
                </Link>

            </div>
        </main>
    );
}