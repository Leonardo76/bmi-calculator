import { useBmiStore } from '../store/useBmiStore';

export default function SystemToggle() {
    const system = useBmiStore(s => s.system);
    const setSystem = useBmiStore(s => s.setSystem);

    return (
        <div className="flex gap-6">
            <label className="toggle-label">
                <input
                    type="radio"
                    name="system"
                    value="metric"
                    checked={system === 'metric'}
                    onChange={() => setSystem('metric')}
                    className="w-[31px] h-[31px] accent-accent"
                />
                <span className="text-body-bold">Metric</span>
            </label>
            <label className="toggle-label">
                <input
                    type="radio"
                    name="system"
                    value="imperial"
                    checked={system === 'imperial'}
                    onChange={() => setSystem('imperial')}
                    className="w-[31px] h-[31px] accent-accent"
                />
                <span className="text-body-bold">Imperial</span>
            </label>
        </div>
    );
}
