"use client";

import { useState } from "react";

export default function ContactForm() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);

        const res = await fetch("/api/contact", {
            method: "POST",
            body: JSON.stringify({
                name: formData.get("name"),
                email: formData.get("email"),
                message: formData.get("message"),
            }),
            headers: {
                "Content-Type": "application/json",
            },
        });

        setLoading(false);

        if (res.ok) {
            setSuccess(true);
            e.currentTarget.reset();
        } else {
            setError("Une erreur est survenue. Veuillez réessayer.");
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="border border-slate-200 rounded-xl p-8 space-y-6 shadow-sm"
        >
            <div>
                <label className="block text-sm font-semibold mb-1 text-slate-900">
                    Nom
                </label>
                <input
                    name="name"
                    required
                    className="w-full border border-slate-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                />
            </div>

            <div>
                <label className="block text-sm font-semibold mb-1 text-slate-900">
                    Email
                </label>
                <input
                    type="email"
                    name="email"
                    required
                    className="w-full border border-slate-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                />
            </div>

            <div>
                <label className="block text-sm font-semibold mb-1 text-slate-900">
                    Message
                </label>
                <textarea
                    name="message"
                    rows={4}
                    required
                    className="w-full border border-slate-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                className="bg-primary-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-primary-700 transition disabled:opacity-50"
            >
                {loading ? "Envoi..." : "Envoyer le message"}
            </button>

            {success && (
                <p className="text-sm text-primary-600 font-medium">
                    Message envoyé avec succès.
                </p>
            )}

            {error && (
                <p className="text-sm text-red-600 font-medium">
                    {error}
                </p>
            )}
        </form>
    );
}
