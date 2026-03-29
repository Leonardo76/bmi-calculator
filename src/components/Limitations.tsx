import cn from 'classnames';
import curvedLineRight from '../assets/images/pattern-curved-line-right.svg';
import iconGender from '../assets/images/icon-gender.svg';
import iconAge from '../assets/images/icon-age.svg';
import iconMuscle from '../assets/images/icon-muscle.svg';
import iconPregnancy from '../assets/images/icon-pregnancy.svg';
import iconRace from '../assets/images/icon-race.svg';
import { LimitationCard } from './LimitationCard.tsx';

const GENDER_TEXT = "The development and body fat composition of girls and boys vary with age. Consequently, a child's age and gender are considered when evaluating their BMI.";
const AGE_TEXT = "In aging individuals, increased body fat and muscle loss may cause BMI to underestimate body fat content.";
const MUSCLE_TEXT = "BMI may misclassify muscular individuals as overweight or obese, as it doesn't differentiate muscle from fat.";
const PREGNANCY_TEXT = "Expectant mothers experience weight gain due to their growing baby. Maintaining a healthy pre-pregnancy BMI is advisable to minimise health risks for both mother and child.";
const RACE_TEXT = "Certain health concerns may affect individuals of some Black and Asian origins at lower BMIs than others. To learn more, it is advised to discuss this with your GP or practice nurse.";

export function Limitations() {
    return (
        <section className="bg-bg-page relative">
            <div className={cn(
                'max-w-[1160px] mx-auto',
                'px-6 py-[72px]',
                'md:px-10 md:py-24',
                'lg:px-0 lg:py-[120px]'
            )}>

                {/* ── Mobile & Tablet ── */}
                <div className={cn(
                    'flex flex-col gap-14 lg:hidden'
                )}>
                    <div className="flex flex-col gap-8 text-center">
                        <h2 className="text-limitations-heading">Limitations of BMI</h2>
                        <p className="text-body">
                            Although BMI is often a practical indicator of healthy weight, it is not
                            suited for every person. Specific groups should carefully consider their
                            BMI outcomes, and in certain cases, the measurement may not be beneficial
                            to use.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <LimitationCard icon={iconGender}    title="Gender"    text={GENDER_TEXT} />
                        <LimitationCard icon={iconAge}       title="Age"       text={AGE_TEXT} />
                        <LimitationCard icon={iconMuscle}    title="Muscle"    text={MUSCLE_TEXT} />
                        <LimitationCard icon={iconPregnancy} title="Pregnancy" text={PREGNANCY_TEXT} />
                        <LimitationCard
                            icon={iconRace}
                            title="Race"
                            text={RACE_TEXT}
                            className="md:col-span-2 md:max-w-[calc(50%-8px)] md:mx-auto"
                        />
                    </div>
                </div>

                {/* ── Desktop ── */}
                <div className="hidden lg:flex lg:flex-col">

                    {/* Curved line — absolute relative to section */}
                    <img
                        src={curvedLineRight}
                        alt=""
                        aria-hidden="true"
                        className="absolute top-[366px] left-[305px]"
                    />

                    {/* Row 1: Intro + Gender */}
                    <div className="flex items-start">
                        <div className="w-[564px] shrink-0 flex flex-col gap-8">
                            <h2 className="text-limitations-heading">Limitations of BMI</h2>
                            <p className="text-body">
                                Although BMI is often a practical indicator of healthy weight, it is not
                                suited for every person. Specific groups should carefully consider their
                                BMI outcomes, and in certain cases, the measurement may not be beneficial
                                to use.
                            </p>
                        </div>
                        <LimitationCard
                            icon={iconGender}
                            title="Gender"
                            text={GENDER_TEXT}
                            className="ml-[132px] w-[365px] shrink-0"
                        />
                    </div>

                    {/* Row 2: Age + Muscle */}
                    <div className="flex ml-[394px] gap-8 mt-8">
                        <LimitationCard icon={iconAge}    title="Age"    text={AGE_TEXT}    className="w-[365px] shrink-0" />
                        <LimitationCard icon={iconMuscle} title="Muscle" text={MUSCLE_TEXT} className="w-[365px] shrink-0" />
                    </div>

                    {/* Row 3: Pregnancy + Race */}
                    <div className="flex ml-[195px] gap-8 mt-6">
                        <LimitationCard icon={iconPregnancy} title="Pregnancy" text={PREGNANCY_TEXT} className="w-[365px] shrink-0" />
                        <LimitationCard icon={iconRace}      title="Race"      text={RACE_TEXT}      className="w-[365px] shrink-0" />
                    </div>

                </div>
            </div>
        </section>
    );
}
