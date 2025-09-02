import { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-blue-100">
            <h2 className="text-3xl font-bold mb-6">Count: {count}</h2>
            <div className="space-x-4">
                <button onClick={() => setCount(count + 1)} className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700 tansition">Increase</button>
                <button onClick={() => setCount(count - 1)} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-700 tansition">Decrease</button>
                <button onClick={() => setCount(0)} className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-700 tansition">Reset</button>
            </div>
        </div>
    );
};

export default Counter;