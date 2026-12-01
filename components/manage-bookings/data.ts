import type { Faq } from "@/components/ui/FaqSection";

export const img = (file: string) => `/images/manage-bookings/${file}`;

export const faqs: Faq[] = [
  {
    q: "Does Manage Bookings work without signing in?",
    a: "No private booking records should be accessible as a guest. An actual supported sign-in route must be verified before release.",
  },
  {
    q: "Does accepting a request confirm it?",
    a: "Not on its own. A booking is only confirmed once the time is agreed and the customer has been told. Until then it stays a request.",
  },
  {
    q: "Why can I see a slot but not accept it?",
    a: "Your role may not allow accepting bookings, the slot may have been taken by someone else, or the service or location may not be approved for your account.",
  },
  {
    q: "Can I see bookings for every provider location?",
    a: "Only for the locations and branches your account has been given access to. An organization admin manages who can see what.",
  },
  {
    q: "Can a technician cancel a job?",
    a: "That depends on the permissions set by your organization. Any cancellation should be recorded with a reason, and the customer must be told.",
  },
  {
    q: "How are time zones handled?",
    a: "Appointment times should be shown in the time zone of the provider location where the work takes place, with the zone clearly labelled.",
  },
  {
    q: "Can two people accept the same booking?",
    a: "No. A booking should only be accepted once. If someone else accepts it first, you'll see that it's no longer available.",
  },
  {
    q: "Can I change a confirmed appointment without customer agreement?",
    a: "No. Changes to a confirmed appointment should be proposed to the customer, and the original time stands until they agree.",
  },
  {
    q: "What happens when the booking service is offline?",
    a: "Changes can't be saved while it's offline. Don't assume a booking was accepted, changed or cancelled until it shows as saved.",
  },
  {
    q: "If a customer is not notified, is the booking cancelled?",
    a: "No. A failed notification doesn't change the booking. Check the booking record and contact the customer another way if needed.",
  },
  {
    q: "Does cancelling guarantee a refund?",
    a: "No. Refunds depend on the payment terms and cancellation policy that applied when the booking was made.",
  },
  {
    q: "Does a completed booking become a verified review?",
    a: "Not automatically. A completed booking may let the customer leave a review, but they choose whether to write one.",
  },
  {
    q: "Who can see customer contact information?",
    a: "Only staff who need it to deliver the booking, and only for as long as they need it. Don't copy it outside DriverXtra.",
  },
  {
    q: "What if my service category license expires?",
    a: "New bookings for that service may be paused until the license is renewed and checked again. Existing bookings should be reviewed with the customer.",
  },
  {
    q: "What if a provider has multiple branches?",
    a: "Each branch's bookings are kept separate. Staff only see the branches they've been given access to.",
  },
  {
    q: "How do I resolve a booking dispute?",
    a: "Try to resolve it with the customer first and keep a record. If that doesn't work, use the Service Disputes process.",
  },
  {
    q: "Can I download the full booking list?",
    a: "Exports, if offered, would be limited to what your role allows. Customer details should only be downloaded when there's a clear need.",
  },
  {
    q: "Is this live on DriverXtra now?",
    a: "Not yet. Manage Bookings isn't available, and no booking records are shown on this page.",
  },
];
