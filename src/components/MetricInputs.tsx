import { useBmiStore } from '../store/useBmiStore';

export default function MetricInputs() {
    const heightCm = useBmiStore(s => s.heightCm);
    const weightKg = useBmiStore(s => s.weightKg);
    const setHeightCm = useBmiStore(s => s.setHeightCm);
    const setWeightKg = useBmiStore(s => s.setWeightKg);

    return (
        <div className="flex flex-col md:flex-row gap-4">
            <div className="flex flex-col gap-2 flex-1">
                <label className="text-input-label">Height</label>
                <div className="input-field">
                    <input
                        type="number"
                        placeholder="0"
                        value={heightCm}
                        onChange={e => setHeightCm(e.target.value)}
                        className="text-input-value flex-1 outline-none w-full"
                    />
                    <span className="text-input-unit">cm</span>
                </div>
            </div>
            <div className="flex flex-col gap-2 flex-1">
                <label className="text-input-label">Weight</label>
                <div className="input-field">
                    <input
                        type="number"
                        placeholder="0"
                        value={weightKg}
                        onChange={e => setWeightKg(e.target.value)}
                        className="text-input-value flex-1 outline-none w-full"
                    />
                    <span className="text-input-unit">kg</span>
                </div>
            </div>
        </div>
    );
}
