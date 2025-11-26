import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "AI Video Game Character Concept Generator",
	description: "Generate unique video game character concepts with AI",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
