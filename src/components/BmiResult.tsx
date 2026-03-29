import { useBmiStore } from '../store/useBmiStore';

export default function BmiResult() {
    const result = useBmiStore(s => s.result);

    if (result === undefined) {
        return (
            <div className="result-card">
                <p className="text-bmi-caption">Welcome!</p>
                <p className="text-bmi-desc mt-2">
                    Enter your height and weight and you'll see your BMI result here.
                </p>
            </div>
        );
    }

    const { bmi, message } = result;

    return (
        <div className="result-card">
            <div className="flex flex-col gap-2 md:min-w-[267px] lg:min-w-[140px]">
                <p className="text-bmi-caption">Your BMI is...</p>
                <p className="text-bmi-value">{bmi.toFixed(1)}</p>
            </div>
            <p className="text-bmi-desc mt-4 md:mt-0">
                Your BMI suggests you're {message.classification}. Your ideal weight is between{' '}
                <strong>{message.minWeight} - {message.maxWeight}</strong>.
            </p>
        </div>
    );
}
