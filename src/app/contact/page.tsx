import ContactForm from '@/components/ContactForm';
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact the CSE Guru team about computer science tutorials, study playlists, GATE CS learning resources, or collaborations.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactForm />;
}