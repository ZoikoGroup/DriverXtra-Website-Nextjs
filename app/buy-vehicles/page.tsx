import type { Metadata } from "next";
import BuyVehiclesFromUrl from "@/components/url-params/BuyVehiclesFromUrl";

export const metadata: Metadata = {
  title: "Buy Vehicles — DriverXtra",
  description:
    "Browse new, used, certified, electric and commercial vehicles from verified private sellers, dealers and fleets.",
};

export default function BuyVehiclesPage() {
  return <BuyVehiclesFromUrl />;
}
