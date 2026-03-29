import logo from '../assets/images/logo.svg';
import {BgGradient} from "./BgGradient.tsx";
import {HeadingSection} from "./HeadingSection.tsx";
import BmiForm from "./BmiForm.tsx";

export function Hero() {
   return <section className="relative">
      {/* Gradient bg shape */}
      <BgGradient/>

      <div className="relative max-w-[1160px] mx-auto px-6 md:px-10 lg:px-0 pt-10 md:pt-8 lg:pt-[88px] pb-16 md:pb-0 lg:pb-[85px]">
         {/* Logo - desktop only, above the flex row (24px gap via mb-6) */}
         <div className="hidden lg:block mb-6">
            <img src={logo} alt="logo" className="w-16 h-16"/>
         </div>

         {/* Desktop: side by side | Mobile/Tablet: stacked */}
         <div className="flex flex-col lg:flex-row lg:items-start lg:gap-[130px]">
            {/* Left: heading */}
            <div className="lg:flex-1 pb-10 lg:pb-0">
               <HeadingSection/>
            </div>
            {/* Right: form card */}
            <div className="lg:w-[564px] md:h-[475px] lg:h-[476px] -mt-4 md:mt-0">
               <BmiForm/>
            </div>
         </div>
      </div>
   </section>;
}