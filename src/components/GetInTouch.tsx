"use client";

import { useState } from "react";
import Modal from "@components/Modal";
import ContactDetails from "@components/ContactDetails";
import { ArrowIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";

// The "Get in Touch" button. It opens a popup with your contact details.
export default function GetInTouch() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={`btn ${styles.ctaButton}`} onClick={() => setOpen(true)}>Get in Touch <ArrowIcon /></button>
      {open && (
        <Modal title="Get in touch" narrow onClose={() => setOpen(false)}>
          <ContactDetails />
        </Modal>
      )}
    </>
  );
}
