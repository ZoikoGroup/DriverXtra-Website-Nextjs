import StatusDot from "@/components/ui/StatusDot";
import { statuses, type StatusId } from "./data";

/** Dot + label for a same-day availability status. */
export default function StatusLabel({ status }: { status: StatusId }) {
  const { label, tone } = statuses[status];
  return <StatusDot tone={tone} label={label} />;
}
