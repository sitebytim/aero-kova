import GrayFile from "@/components/GrayFile";
import "./gray-file.css";

export const metadata = {
  title: "The Gray File Archive — FOIA & Open Source Mirror (est. 1997)",
  description: "Plain 1997 table-layout text mirror: public FOIA reading rooms, HF beacon logs, Usenet textfiles and PGP notes. Quiet contrast to Sector-09.",
  robots: { index: false, follow: false },
};

export default function GrayFilePage() {
  return <GrayFile />;
}
