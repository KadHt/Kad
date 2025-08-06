
import { useState } from "react";

export default function KadHTForm() {
  const [form, setForm] = useState({
    name: "",
    cardType: "Apple Gift Card",
    amount: "",
    paymentMethod: "MonCash",
    contact: ""
  });

  const cardOptions = [
    "Apple Gift Card",
    "PlayStation Store",
    "Amazon Gift Card",
    "Google Play",
    "Steam",
    "Netflix",
    "Xbox"
  ];

  const paymentOptions = ["MonCash", "NatCash", "Carte de crédit", "Carte de débit"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Bonjour, je voudrais commander une carte cadeau :\n- Nom: ${form.name}\n- Carte: ${form.cardType} - ${form.amount} USD\n- Paiement: ${form.paymentMethod}\n- Contact: ${form.contact}`;
    const whatsappUrl = `https://wa.me/50937211963?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="max-w-xl mx-auto p-4 bg-white rounded-2xl shadow-md mt-6">
      <h1 className="text-2xl font-bold text-center mb-4">Commander une carte KadHT</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Votre nom"
          className="w-full p-2 border rounded-xl"
          value={form.name}
          onChange={handleChange}
          required
        />

        <select
          name="cardType"
          value={form.cardType}
          onChange={handleChange}
          className="w-full p-2 border rounded-xl"
        >
          {cardOptions.map((card) => (
            <option key={card} value={card}>{card}</option>
          ))}
        </select>

        <input
          type="number"
          name="amount"
          placeholder="Montant (USD)"
          className="w-full p-2 border rounded-xl"
          value={form.amount}
          onChange={handleChange}
          required
        />

        <select
          name="paymentMethod"
          value={form.paymentMethod}
          onChange={handleChange}
          className="w-full p-2 border rounded-xl"
        >
          {paymentOptions.map((method) => (
            <option key={method} value={method}>{method}</option>
          ))}
        </select>

        <input
          type="text"
          name="contact"
          placeholder="Numéro WhatsApp ou Email"
          className="w-full p-2 border rounded-xl"
          value={form.contact}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700"
        >
          Envoyer la commande via WhatsApp
        </button>
      </form>
    </div>
  );
}
