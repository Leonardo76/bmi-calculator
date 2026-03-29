import { useBmiStore } from '../store/useBmiStore';

export default function ImperialInputs() {
    const heightFt = useBmiStore(s => s.heightFt);
    const heightIn = useBmiStore(s => s.heightIn);
    const weightSt = useBmiStore(s => s.weightSt);
    const weightLbs = useBmiStore(s => s.weightLbs);
    const setHeightFt = useBmiStore(s => s.setHeightFt);
    const setHeightIn = useBmiStore(s => s.setHeightIn);
    const setWeightSt = useBmiStore(s => s.setWeightSt);
    const setWeightLbs = useBmiStore(s => s.setWeightLbs);

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
                <label className="text-input-label">Height</label>
                <div className="flex gap-4">
                    <div className="input-field flex-1">
                        <input
                            type="number"
                            placeholder="0"
                            value={heightFt}
                            onChange={e => setHeightFt(e.target.value)}
                            className="text-input-value flex-1 outline-none w-full"
                        />
                        <span className="text-input-unit">ft</span>
                    </div>
                    <div className="input-field flex-1">
                        <input
                            type="number"
                            placeholder="0"
                            value={heightIn}
                            onChange={e => setHeightIn(e.target.value)}
                            className="text-input-value flex-1 outline-none w-full"
                        />
                        <span className="text-input-unit">in</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <label className="text-input-label">Weight</label>
                <div className="flex gap-4">
                    <div className="input-field flex-1">
                        <input
                            type="number"
                            placeholder="0"
                            value={weightSt}
                            onChange={e => setWeightSt(e.target.value)}
                            className="text-input-value flex-1 outline-none w-full"
                        />
                        <span className="text-input-unit">st</span>
                    </div>
                    <div className="input-field flex-1">
                        <input
                            type="number"
                            placeholder="0"
                            value={weightLbs}
                            onChange={e => setWeightLbs(e.target.value)}
                            className="text-input-value flex-1 outline-none w-full"
                        />
                        <span className="text-input-unit">lbs</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
