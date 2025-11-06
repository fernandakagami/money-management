import { ChartCard } from "./components/ChartCard";

export function NavExpenses() {
	return (
		<div className="mx-auto grid w-[1200px] grid-cols-2 gap-6 px-10 pt-10">
			<ChartCard />
			<ChartCard />
		</div>
	);
}
