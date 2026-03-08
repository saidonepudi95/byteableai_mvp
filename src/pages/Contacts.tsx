import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { Search, Filter, Mail, Phone, Car, Plus } from "lucide-react";
import { motion } from "framer-motion";

const Contacts = () => {
  const { contacts } = useStore();
  const [search, setSearch] = useState("");

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.interestedVehicle.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Contacts
          </h1>

          <p className="text-textSecondary mt-1">
            Manage your leads and customer database.
          </p>
        </div>

        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          Add Contact
        </button>
      </header>

      {/* Search */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary"
            size={18}
          />

          <input
            type="text"
            placeholder="Search by name or vehicle..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-surface border border-border rounded-xl py-2.5 pl-10 pr-4 focus:outline-none focus:border-primary/50 transition-all"
          />
        </div>

        <button className="px-4 py-2 rounded-xl bg-surface border border-border flex items-center gap-2 hover:bg-white/5 transition-colors">
          <Filter size={18} />
          Filters
        </button>
      </div>

      {/* Table */}
      <div className="glass-panel overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-white/5">
              <th className="px-6 py-4 text-xs font-bold text-textSecondary uppercase tracking-wider">
                Customer
              </th>

              <th className="px-6 py-4 text-xs font-bold text-textSecondary uppercase tracking-wider">
                Interested Vehicle
              </th>

              <th className="px-6 py-4 text-xs font-bold text-textSecondary uppercase tracking-wider">
                Contact Info
              </th>

              <th className="px-6 py-4 text-xs font-bold text-textSecondary uppercase tracking-wider">
                Company
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {filteredContacts.map((contact) => (
              <tr
                key={contact.id}
                className="hover:bg-white/5 transition-all duration-200"
              >
                {/* Name */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30 text-white flex items-center justify-center font-bold shadow-md">
                      {contact.name.charAt(0)}
                    </div>

                    <span className="font-semibold">{contact.name}</span>
                  </div>
                </td>

                {/* Vehicle */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Car size={14} className="text-textSecondary" />

                    {contact.interestedVehicle}
                  </div>
                </td>

                {/* Contact Info */}
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-textSecondary">
                      <Mail size={12} />

                      {contact.email}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-textSecondary">
                      <Phone size={12} />

                      {contact.phone}
                    </div>
                  </div>
                </td>

                {/* Company */}
                <td className="px-6 py-4 text-sm text-textSecondary">
                  {contact.company || "—"}
                </td>
              </tr>
            ))}

            {/* Empty Search State */}
            {filteredContacts.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="text-center py-10 text-textSecondary text-sm"
                >
                  No contacts found for your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default Contacts;