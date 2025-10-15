import Image from "next/image";
import Link from "next/link";

export default function Transcribe() {
    return (
        <main className="relative bg-transcribepage bg-cover bg-center bg-no-repeat h-screen flex items-center justify-center">
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="relative z-10 cursor-pointer bg-white/60 flex flex-col items-center p-3 w-96 h-screen md:h-[90vh] md:transition-all duration-300 md:hover:shadow-2xl md:hover:shadow-blue-200/20 md:hover:drop-shadow-[0_0_45px_rgba(59,130,246,0.3)] 2xl:w-[32rem]">
                <div className="mt-12 flex md:mt-16 items-center justify-center">
                    <Image 
                    src="/google.png"
                    alt="google translate"
                    width={100}
                    height={100}
                    className="object-cover w-[170px] rounded-lg max-h-[170px] outline-none"/>
                </div>
                
                <div className="flex flex-col mt-20 gap-3 items-center justify-center">
                    <h2 className="text-black font-bold text-2xl text-center">Transcribe with 150 <br />Languages</h2>
                    <p className="text-center text-sm mb-10">Unlimited Cloud Storage of Audio files <br /> (up to 500 hours)</p>
                </div>

                <Link href="/enjoy">
                    <button className="bg-blue-500 py-3 px-6 text-white hover:text-red-500 rounded-md cursor-pointer 2xl:mt-52">Next</button>
                </Link>

            </div>
        </main>
    );
}