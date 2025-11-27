import "./styles.css";
import { useState } from "react";

export default function App() {
	return (
		<div className='App'>
			<h1>Hello World !!</h1>
			<Counter />
		</div>
	);
}

function Counter() {
	const [step, setStep] = useState(1);
	const [count, setCount] = useState(0); // may temporarily be string

	// Normalize count into a number for calculations
	const numericCount = count === "" || count === "-" ? 0 : Number(count);

	function countAddDay() {
		setCount((c) => {
			const n = c === "" || c === "-" ? 0 : Number(c);
			return n + step;
		});
	}

	function countMinusDay() {
		setCount((c) => {
			const n = c === "" || c === "-" ? 0 : Number(c);
			return n - step;
		});
	}

	// Date formatting options
	const options = {
		weekday: "short",
		month: "short",
		day: "numeric",
		year: "numeric",
	};

	const today = new Date();
	const todayDateStr = today.toLocaleDateString("en-US", options);

	// Calculate future date using numericCount
	const futureDate = new Date(today);
	futureDate.setDate(today.getDate() + numericCount);
	const futureDateStr = futureDate.toLocaleDateString("en-US", options);

	function handleReset() {
		setStep(1);
		setCount(0);
	}

	return (
		<>
			<div>
				<input
					type='range'
					min='0'
					max='10'
					value={step}
					onChange={(e) => setStep(Number(e.target.value))}
				/>
				<span>Step: {step}</span>

				<div />

				<div>
					<button onClick={countMinusDay}>-</button>

					<input
						type='text'
						value={count}
						onChange={(e) => {
							const val = e.target.value;

							// Allow intermediate typing states
							if (val === "" || val === "-") {
								setCount(val);
								return;
							}

							// Accept only valid numbers
							if (!isNaN(Number(val))) {
								setCount(Number(val));
							}
						}}
					/>

					<button onClick={countAddDay}>+</button>
				</div>

				<p>
					{numericCount === 0
						? `Today is ${todayDateStr}`
						: numericCount > 0
						? `${numericCount} days from today is ${futureDateStr}`
						: `${Math.abs(numericCount)} days ago was ${futureDateStr}`}
				</p>
			</div>

			{count !== 0 || step !== 1 ? (
				<div>
					<button onClick={handleReset}>RESET</button>
				</div>
			) : null}
		</>
	);
}
