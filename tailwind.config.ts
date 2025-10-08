import type { Config } from "tailwindcss";
import DashboardPage from "./app/dashboard/page";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-bg': 'fade-bg 20s infinite', // 20s for 4 images, 5s per image
        'fade-bgd': 'fade-bgd 6s infinite',
      },
      keyframes: {
        'fade-bg': {
          '0%, 20%': { backgroundImage: "url('/mainpageIMG.jpg')" }, // Show image 1 for 20% of the time (4s)
          '25%, 45%': { backgroundImage: "url('/enjoyIMG.jpg')" }, // Show image 2 for 20%
          '50%, 70%': { backgroundImage: "url('/mainpageIMG3.jpg')" }, // Show image 3 for 20%
          '75%, 95%': { backgroundImage: "url('/mainpageIMG4.jpg')" }, // Show image 4 for 20%
          '100%': { backgroundImage: "url('/mainpageIMG.jpg')" }, // Fade back to image 1 for a smooth loop
        },

        'fade-bgd': {
          '0%, 50%': { backgroundImage: "url('/dashboardIMG.jpg')"},
          '55%, 100%': { backgroundImage: "url('/welcomeIMG.jpg')"}
        }
      },
      backgroundImage: {
        welcomepage: "url('/welcomeIMG.jpg')",
        transcribepage: "url('/transcribeIMG.jpg')",
        enjoypage: "url('/enjoyIMG.jpg')",
        dashboardpage: "url('/dashboardIMG.jpg')"
      }
    },
  },
  plugins: [],
};
export default config;