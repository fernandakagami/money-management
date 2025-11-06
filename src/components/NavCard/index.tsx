import { TrendingDown } from "lucide-react";

import { Card } from "../ui/card";

export function NavCard() {
	return (
		<div className="mx-auto flex w-[1200px] flex-row justify-end gap-6 px-10 pt-10">
			<Card className="flex w-[350px] flex-row items-center justify-between gap-4 bg-white p-6 shadow-md">
				<div className="flex flex-col gap-4">
					<h3 className="text-sm font-medium text-gray-500">Despesas</h3>
					<p className="text-3xl font-bold text-red-600">R$ 3.270,00</p>
				</div>

				<div className="rounded-full bg-red-100 p-3 text-red-600">
					<TrendingDown size={24} />
				</div>
			</Card>
		</div>
	);
}
