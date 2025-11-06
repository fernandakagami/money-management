import { ClipboardList } from "lucide-react";

import { Card } from "../ui/card";
import { AmountModal } from "../AmountModal";

export function Header() {
	return (
		<header className="mx-auto flex w-[1200px] flex-row items-center justify-between rounded-md border-1 border-gray-100 bg-white px-4 py-6 shadow-lg">
			<div className="flex flex-row items-center gap-3">
				<Card className="bg-blue-400 p-3 text-white">
					<ClipboardList size={24} />
				</Card>

				<div>
					<h1 className="text-2xl font-bold">Finanças Familiares</h1>
					<h2 className="text-sm text-gray-600">Controle financeiro completo da sua família</h2>
				</div>
			</div>

			<AmountModal />
		</header>
	);
}
