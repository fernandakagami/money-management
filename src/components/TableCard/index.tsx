import { Card, CardContent, CardHeader } from "../ui/card";

import { TableExpenses } from "./components/TableExpenses";

export function TableCard() {
	return (
		<div className="mx-auto flex w-[1200px] flex-row gap-6 p-10">
			<Card className="flex w-full flex-col bg-white shadow-md">
				<CardHeader className="text-2xl font-bold">Transações Recentes</CardHeader>
				<CardContent>
					<TableExpenses />
				</CardContent>
			</Card>
		</div>
	);
}
