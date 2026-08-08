import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useMessage } from '@/context/MessageContext';

interface MessageModalProps {
  boutiqueId: string;
  open: boolean;
  onClose: () => void;
}

export const MessageModal: React.FC<MessageModalProps> = ({ boutiqueId, open, onClose }) => {
  const { addMessage } = useMessage();
  const [form, setForm] = useState({ name: '', email: '', subject: '', body: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.body) return;
    addMessage({ boutiqueId, ...form });
    onClose();
    setForm({ name: '', email: '', subject: '', body: '' });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-700">
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-semibold mb-4">Envoyer un message à la boutique</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Votre nom"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:border-purple-500"
            required
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Votre email"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:border-purple-500"
            required
          />
          <input
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Sujet"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:border-purple-500"
            required
          />
          <textarea
            name="body"
            value={form.body}
            onChange={handleChange}
            placeholder="Message"
            rows={4}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:border-purple-500"
            required
          />
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition"
          >
            Envoyer
          </button>
        </form>
      </div>
    </div>
  );
};
