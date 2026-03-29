import manEating from "../assets/images/image-man-eating.webp";
import curvedLine from "../assets/images/pattern-curved-line-left.svg";
import { useBmiStore } from "../store/useBmiStore";
import { getBMIClassificationMessage } from "../lib/bmiMessages";
import { BMI_CLASSIFICATION_MESSAGES, NORMAL } from "../lib/constants";

export function YourResults() {
    const result = useBmiStore(s => s.result);
    const message = result
        ? getBMIClassificationMessage(result.bmi)
        : BMI_CLASSIFICATION_MESSAGES[NORMAL];

    return (
        <section className="relative py-16 md:py-24">
            <div className="hidden lg:block absolute right-[200px] top-[67px]" aria-hidden="true">
                <img src={curvedLine} alt="" />
            </div>
            <div className="max-w-[1160px] mx-auto px-6 md:px-10 lg:px-0">
                <div className="flex flex-col items-center md:flex-row md:items-center md:gap-[50px] lg:gap-[131px]">
                    <div className="flex-shrink-0 w-[311px] h-[333px] md:w-[311px] md:h-[380px] lg:w-[564px] lg:h-[533px]">
                        <img
                            src={manEating}
                            alt="Man eating sushi"
                            className="w-full h-full object-contain object-top"
                        />
                    </div>
                    <div className="flex flex-col gap-6 md:gap-8 mt-10 md:mt-0">
                        <h2 className="text-section-title">What your BMI result means</h2>
                        <p className="text-body">{message}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
