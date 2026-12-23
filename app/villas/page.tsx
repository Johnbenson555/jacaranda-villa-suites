import type { Metadata } from "next";
import AccommodationDetailPage from "../components/AccommodationDetailPage";
export const metadata: Metadata = { title: "The Villas | Jacaranda Villa & Suites Benin City", description: "Four exclusive two-bedroom terraced residences off Auchi Road, Benin City." };
export default function VillasPage() { return <AccommodationDetailPage slug="villas" />; }