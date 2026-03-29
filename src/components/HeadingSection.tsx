import logo from '../assets/images/logo.svg';

export function HeadingSection() {
   return (
      <div className="flex flex-col gap-6 md:gap-8 lg:gap-[35px] text-center lg:text-left">
         <div className="lg:hidden">
            <img src={logo} alt="logo" className="w-16 h-16 mx-auto"/>
         </div>
         <div className="flex flex-col gap-6 md:gap-[35px]">
            <h1 className="text-page-title">
               Body Mass Index Calculator
            </h1>
            <p className="text-body">
               Better understand your weight in relation to your height using our body mass index
               (BMI) calculator. While BMI is not the sole determinant of a healthy weight, it
               offers a valuable starting point to evaluate your overall health and well-being.
            </p>
         </div>
      </div>
   );
}
