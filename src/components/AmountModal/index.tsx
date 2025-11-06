"use client";

import { Plus } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

import { DatePicker } from "../DataPicker";
import { Textarea } from "../ui/textarea";

const formSchema = z.object({
	username: z.string().min(2, {
		message: "Username must be at least 2 characters.",
	}),
});

export function AmountModal() {
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			username: "",
		},
	});

	function onSubmit(values: z.infer<typeof formSchema>) {
		// Do something with the form values.
		// ✅ This will be type-safe and validated.
		console.log(values);
	}

	return (
		<Dialog>
			<form>
				<DialogTrigger asChild>
					<Button className="cursor-pointer !px-8 !py-5">
						<Plus />
						Adicionar Nova Transação
					</Button>
				</DialogTrigger>
				<DialogContent className="sm:max-w-[425px]">
					<DialogHeader>
						<DialogTitle>Adicionar Nova Transação</DialogTitle>
					</DialogHeader>
					<Form {...form}>
						<form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 flex flex-col items-end space-y-4">
							<FormField
								control={form.control}
								name="username"
								render={({ field }) => (
									<FormItem className="w-full">
										<FormLabel>Descrição</FormLabel>
										<FormControl>
											<Textarea placeholder="Adicione uma descrição" {...field} maxLength={100} rows={2} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="username"
								render={({ field }) => (
									<FormItem className="w-full">
										<FormLabel>Valor (R$)</FormLabel>
										<FormControl>
											<Input placeholder="0.00" {...field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="username"
								render={({ field }) => (
									<FormItem className="w-full">
										<FormLabel>Categoria</FormLabel>
										<FormControl>
											<Select>
												<SelectTrigger className="w-[180px] w-full">
													<SelectValue placeholder="Select a fruit" />
												</SelectTrigger>
												<SelectContent>
													<SelectGroup>
														<SelectLabel>Fruits</SelectLabel>
														<SelectItem value="apple">Apple</SelectItem>
														<SelectItem value="banana">Banana</SelectItem>
														<SelectItem value="blueberry">Blueberry</SelectItem>
														<SelectItem value="grapes">Grapes</SelectItem>
														<SelectItem value="pineapple">Pineapple</SelectItem>
													</SelectGroup>
												</SelectContent>
											</Select>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="username"
								render={({ field }) => (
									<FormItem className="w-full">
										<FormLabel>Pessoa</FormLabel>
										<FormControl>
											<Select>
												<SelectTrigger className="w-[180px] w-full">
													<SelectValue placeholder="Select a fruit" />
												</SelectTrigger>
												<SelectContent>
													<SelectGroup>
														<SelectLabel>Fruits</SelectLabel>
														<SelectItem value="apple">Apple</SelectItem>
														<SelectItem value="banana">Banana</SelectItem>
														<SelectItem value="blueberry">Blueberry</SelectItem>
														<SelectItem value="grapes">Grapes</SelectItem>
														<SelectItem value="pineapple">Pineapple</SelectItem>
													</SelectGroup>
												</SelectContent>
											</Select>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="username"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Data</FormLabel>
										<FormControl>
											<DatePicker />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</form>
					</Form>
					<DialogFooter className="mt-4">
						<Button type="submit" className="cursor-pointer">
							Adicionar
						</Button>
					</DialogFooter>
				</DialogContent>
			</form>
		</Dialog>
	);
}
