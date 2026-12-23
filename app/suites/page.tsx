import type { Metadata } from "next";
import AccommodationDetailPage from "../components/AccommodationDetailPage";
export const metadata: Metadata = { title: "The Suites | Jacaranda Villa & Suites Benin City", description: "Ten serene garden bungalow studio suites off Auchi Road, Benin City." };
export default function SuitesPage() { return <AccommodationDetailPage slug="suites" />; }