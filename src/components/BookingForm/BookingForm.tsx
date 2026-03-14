"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import styles from "./BookingForm.module.css";

export default function BookingForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    toast.success("Car booked successfully!");

    setName("");
    setEmail("");
    setDate("");
    setComment("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Book your car now</h2>
      <p className={styles.text}>
        Stay connected! We are always ready to help you.
      </p>

      <input
        className={styles.input}
        type="text"
        placeholder="Name*"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className={styles.input}
        type="email"
        placeholder="Email*"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className={styles.input}
        type="date"
        required
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <textarea
        className={styles.textarea}
        placeholder="Comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button className={styles.button} type="submit">
        Send
      </button>
    </form>
  );
}