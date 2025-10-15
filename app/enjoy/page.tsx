import { MessageCircle } from 'lucide-react'
import Link from "next/link";

export default function Enjoy () {
    return (
        <main className="relative bg-enjoypage bg-cover bg-center bg-no-repeat h-screen flex items-center justify-center">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10 cursor-pointer bg-white/50 flex flex-col items-center p-3 w-96 h-screen md:h-[90vh] transition-all duration-300 hover:shadow-2xl md:hover:shadow-blue-200/20 md:hover:drop-shadow-[0_0_45px_rgba(59,130,246,0.3)] 2xl:w-[32rem]">
                <div className="mt-16 flex md:mt-24 items-center justify-center 2xl:mt-32">
                    <MessageCircle size={150} className='text-blue-500 relative' />
                    <span className='absolute text-blue-500 text-5xl font-bold'>AI</span>
                </div>
                
                <div className="flex flex-col mt-20 gap-3 items-center justify-center">
                    <h2 className="text-black font-bold text-2xl text-center">Transcribe <br />With AI</h2>
                    <p className="text-center text-sm mb-10">Unlimited Cloud Storage of Audio files <br /> (up to 500 hours)</p>
                </div>

                <Link href="/dashboard">
                    <button className="bg-blue-500 py-3 px-6 text-white rounded-md cursor-pointer 2xl:mt-52">Enjoy!</button>
                </Link>

            </div>
        </main>
    );
}