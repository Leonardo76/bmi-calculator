import cn from 'classnames';
import iconEating from '../assets/images/icon-eating.svg';
import iconExercise from '../assets/images/icon-exercise.svg';
import iconSleep from '../assets/images/icon-sleep.svg';
import { TipCard } from './TipCard.tsx';

const tips = [
    {
        icon: iconEating,
        title: 'Healthy eating',
        text: 'Healthy eating promotes weight control, disease prevention, better digestion, immunity, mental clarity, and mood.',
    },
    {
        icon: iconExercise,
        title: 'Regular exercise',
        text: 'Exercise improves fitness, aids weight control, elevates mood, and reduces disease risk, fostering wellness and longevity.',
    },
    {
        icon: iconSleep,
        title: 'Adequate sleep',
        text: 'Sleep enhances mental clarity, emotional stability, and physical wellness, promoting overall restoration and rejuvenation.',
    },
];

export function Tips() {
    return (
        <section className="bg-bg-page">
            <div className={cn(
                'max-w-[1160px] mx-auto',
                'px-6 py-12',
                'md:px-10 md:py-[50px]',
                'lg:px-0 lg:py-24'
            )}>
                <div className={cn(
                    'flex flex-col gap-10',
                    'lg:flex-row lg:gap-8'
                )}>
                    {tips.map(tip => (
                        <TipCard key={tip.title} {...tip} />
                    ))}
                </div>
            </div>
        </section>
    );
}
