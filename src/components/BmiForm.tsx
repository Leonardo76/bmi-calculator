import { useBmiStore } from '../store/useBmiStore';
import SystemToggle from './SystemToggle';
import MetricInputs from './MetricInputs';
import ImperialInputs from './ImperialInputs';
import BmiResult from './BmiResult';

export default function BmiForm() {
    const system = useBmiStore(s => s.system);

    return (
        <div className="bg-bg-card rounded-2xl shadow-lg p-6 md:p-8 md:h-full flex flex-col gap-6">
            <h2 className="text-card-title">Enter your details below</h2>
            <SystemToggle />
            {system === 'metric' ? <MetricInputs /> : <ImperialInputs />}
            <BmiResult />
        </div>
    );
}
