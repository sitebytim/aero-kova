"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type DocId = "index" | "foia" | "hf" | "usenet" | "pgp";

const VAULTS = [
  { file: "cia-crest.txt", href: "https://www.cia.gov/readingroom/", desc: "CIA Reading Room / CREST declassified records" },
  { file: "fbi-vault.txt", href: "https://vault.fbi.gov/", desc: "FBI Vault — FOIA library" },
  { file: "nsa-declass.txt", href: "https://www.nsa.gov/Helpful-Links/NSA-FOIA/Declassification-Transparency/", desc: "NSA declassification & transparency releases" },
  { file: "archives-catalog.txt", href: "https://catalog.archives.gov/", desc: "National Archives Catalog" },
  { file: "foia-gov.txt", href: "https://www.foia.gov/", desc: "FOIA.gov — how to file a request" },
  { file: "textfiles.txt", href: "http://www.textfiles.com/", desc: "Textfiles.com — BBS-era text archive" },
];

export default function GrayFile() {
  const [doc, setDoc] = useState<DocId>("index");
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    try {
      const n = Number(localStorage.getItem("grayfile_visits_this_browser") || "0") + 1;
      localStorage.setItem("grayfile_visits_this_browser", String(n));
      setVisits(n);
    } catch { setVisits(null); }
  }, []);

  const nav: [DocId, string][] = [
    ["index", "00. What's New / Index"],
    ["foia", "01. FOIA Reading Rooms"],
    ["hf", "02. HF Beacon Logs (96-98)"],
    ["usenet", "03. Usenet / Textfiles FAQ"],
    ["pgp", "04. PGP Key & Notes"],
  ];

  return (
    <section className="grayfile" aria-label="The Gray File Archive">
      <table className="gf-layout"><tbody><tr>
        <td>
          <h1>THE GRAY FILE ARCHIVE</h1>
          <div className="gf-sans" style={{ color: "#333" }}>
            Independent Mirror of Declassified Records, Signal Logs &amp; Usenet Textfiles
            &nbsp;|&nbsp; Plain-text edition, est. 1997 style
          </div>
        </td>
        <td align="right" valign="bottom" className="gf-mono">
          MIRROR: AERO-KOVA<br />SUBSCRIBERS: 00
        </td>
      </tr></tbody></table>
      <hr />
      <p className="gf-sans gf-note">
        <b>NOTE:</b> Everything linked below is a real public archive. The sample
        transcriptions are labelled mock placeholders. Graphics are kept minimal
        for 28.8k / 56k dial-up users. No frames. No Java. No tracking cookies.
      </p>

      <table className="gf-layout"><tbody><tr>
        <td className="gf-index">
          <div className="gf-sans" style={{ fontWeight: "bold", borderBottom: "1px solid #666", paddingBottom: 3, marginBottom: 6 }}>
            INDEX / DIRECTORIES
          </div>
          {nav.map(([id, label]) => (
            <button key={id} type="button" className={`gf-nav${doc === id ? " active" : ""}`}
              aria-current={doc === id ? "page" : undefined} onClick={() => setDoc(id)}>{label}</button>
          ))}
          <hr className="gf-thin" />
          <div className="gf-sans" style={{ fontSize: 11, color: "#333" }}>
            <b>Deeper / louder:</b><br />
            <Link href="/retro/sector-09">Sector-09 FOIA vault</Link><br />
            <Link href="/retro">Cyberzone &rsquo;99</Link><br /><br />
            <b>Visits from this browser:</b><br />
            <span className="gf-mono">{visits === null ? "not counted" : String(visits).padStart(6, "0")}</span>
            <br />(local count only — no server hit counter, nothing invented)
          </div>
        </td>
        <td className="gf-main">
          {doc === "index" && (<>
            <h2>Welcome / Recent Additions</h2>
            <p>This site is a low-bandwidth text mirror for Freedom of Information Act
              (FOIA) reading-room logs, shortwave intercept notes, and archived Usenet
              FAQs. Most documents print cleanly on dot-matrix and DeskJet printers.
              {" "}{VAULTS.length} public archives are listed below.</p>
            <table className="gf-dir"><thead>
              <tr><th>File</th><th>Archive</th><th>Description</th></tr></thead>
              <tbody>{VAULTS.map((v) => (
                <tr key={v.file}><td><a href={v.href} target="_blank" rel="noreferrer">{v.file}</a></td>
                  <td>{new URL(v.href).hostname}</td><td>{v.desc}</td></tr>
              ))}</tbody></table>
            <p className="gf-sans" style={{ marginTop: 10 }}>
              <i>Tip: hover over blacked-out redaction bars inside the FOIA file to
              view the transcriber&rsquo;s marginal note.</i></p>
          </>)}
          {doc === "foia" && (<>
            <h2>DOC: FOIA READING ROOMS (REAL LINKS)</h2>
            <div className="gf-docbox gf-mono">
              {`SOURCE: Official agency reading rooms, checked 2027-01-01
STATUS: PUBLIC / DECLASSIFIED IN PART
------------------------------------------------------------

1. Start at FOIA.gov to learn which agency holds a record
   before filing: https://www.foia.gov/

2. Duty officer `}
              <span className="gf-redact" tabIndex={0} title="b(6) privacy exemption — name withheld in this mock sample">[REDACTED]</span>
              {` requested replacement reels
   from depot `}
              <span className="gf-redact" tabIndex={0} title="Facility code omitted — mock sample, nothing real hidden">[REDACTED]</span>
              {`.

3. The paragraph above is a mock transcription in period
   style. The real records live at the archives on the
   Index page — read the exemption codes before jumping
   to conclusions.`}
            </div>
          </>)}
          {doc === "hf" && (<>
            <h2>SHORTWAVE &amp; HF BEACON LOG (6925 kHz USB)</h2>
            <div className="gf-docbox gf-mono">{`RX: Yaesu FRG-100 / 40m longwire dipole (period sample log)
------------------------------------------------------------

1998-09-12  03:00Z  Weak carrier, 5-group cadence: 714 714 09 88 04
1998-09-13  03:00Z  No signal (heavy thunderstorm QRN)
1998-09-19  03:02Z  Carrier drop + 60Hz hum. Off air by 03:05Z.

Note: likely ionospheric skip or a propagation test.
Numbers stations are real, documented, and still largely
unattributed in public — see Sector-09 mysteries.`}</div>
          </>)}
          {doc === "usenet" && (<>
            <h2>Usenet / Reading-Room FAQ (Excerpt)</h2>
            <p><b>Q: Why do half the links on old archives break?</b><br />
              A: GeoCities and Tripod purged accounts regularly. Download entire
              {" "}<code>.txt</code> files locally while they are up. Surviving
              collections: <a href="http://www.textfiles.com/" target="_blank" rel="noreferrer">textfiles.com</a>{" "}
              and the <a href="https://archive.org/details/usenet" target="_blank" rel="noreferrer">Internet Archive Usenet collection</a>.</p>
            <p><b>Q: Is everything in a FOIA dump proof of a cover-up?</b><br />
              A: No. Most pages are mundane budgets, broken-equipment memos and
              routing slips. Read the exemption codes first.</p>
          </>)}
          {doc === "pgp" && (<>
            <h2>Maintainer Notes &amp; PGP</h2>
            <div className="gf-docbox gf-mono">{`No maintainer key is published here — a fingerprint
printed on a web page proves nothing by itself.

Real tools: GnuPG (https://gnupg.org/) implements the
OpenPGP standard. Verify keys out-of-band, keep private
keys offline, and wrap mirrored text at 72 columns.`}</div>
          </>)}
        </td>
      </tr></tbody></table>
      <hr className="gf-thin" />
      <p className="gf-sans" style={{ fontSize: 11, color: "#444" }}>
        Maintained in Notepad, in spirit. Tested at 800x600.{" "}
        <Link href="/retro/sector-09">[Sector-09]</Link> | <Link href="/retro">[Cyberzone &rsquo;99]</Link>
      </p>
    </section>
  );
}
