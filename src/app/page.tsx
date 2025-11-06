import Image from "next/image";

import { Header } from "@/components/Header";
import { NavCard } from "@/components/NavCard";
import { NavExpenses } from "@/components/NavExpenses";
import { TableCard } from "@/components/TableCard";

export default function Home() {
	return (
		<div className="bg-gray-50">
			<Header />
			<NavCard />
			<NavExpenses />
			<TableCard />
		</div>
	);
}
