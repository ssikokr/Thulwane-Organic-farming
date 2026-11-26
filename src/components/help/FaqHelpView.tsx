import React, { useState } from 'react';
import {
  HelpCircle,
  Phone,
  Mail,
  Search,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  ShieldCheck,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const FaqHelpView: React.FC = () => {
  const { faqs, coordinators } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(faqs.map((f) => f.id));

  const toggleFaq = (id: string) => {
    if (openFaqIds.includes(id)) {
      setOpenFaqIds(openFaqIds.filter((item) => item !== id));
    } else {
      setOpenFaqIds([...openFaqIds, id]);
    }
  };

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-md border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Soweto Market Support Hub</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            Frequently Asked Questions & Help Center
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Find simple answers about registration, data privacy, and Soweto Market stall allocation.
          </p>
        </div>
      </div>

      {/* Search Input */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-md border border-gray-200">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search questions about registration, privacy, and market access..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm focus:ring-2 focus:ring-green-600 outline-none"
          />
        </div>
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-gray-200">
            <p className="text-sm text-gray-500">No FAQ entries match your search.</p>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openFaqIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden transition"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3 hover:bg-gray-50 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-green-100 text-green-800 flex items-center justify-center font-bold text-xs flex-shrink-0">
                      ?
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-green-700 block tracking-wider">
                        {faq.category}
                      </span>
                      <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                        {faq.question}
                      </h3>
                    </div>
                  </div>
                  <div className="text-gray-400">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="p-4 sm:p-5 pt-0 text-xs sm:text-sm text-gray-700 border-t border-gray-100 bg-gray-50/50 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Programme Coordinator Contact Cards */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-md border border-gray-200 space-y-4">
        <div className="border-b border-gray-100 pb-3">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Phone className="w-5 h-5 text-green-700" />
            <span>Contact Your Soweto Market Programme Coordinators</span>
          </h2>
          <p className="text-xs text-gray-500">
            Need assistance filling out your form or have questions about produce quality standards? Speak directly with our extension officers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {coordinators.map((coord) => (
            <div
              key={coord.id}
              className="p-5 rounded-2xl bg-green-50/50 border border-green-200/80 flex flex-col justify-between space-y-4"
            >
              <div>
                <span className="text-xs font-bold text-green-800 bg-green-100 px-2.5 py-1 rounded-full">
                  {coord.region}
                </span>
                <h3 className="text-base font-bold text-gray-900 mt-2">{coord.name}</h3>
                <p className="text-xs text-green-700 font-semibold">{coord.role}</p>
              </div>

              <div className="space-y-2 text-xs">
                <a
                  href={`tel:${coord.phone}`}
                  className="flex items-center gap-2 text-gray-700 hover:text-green-800 transition"
                >
                  <Phone className="w-4 h-4 text-green-700" />
                  <span className="font-semibold">{coord.phone}</span>
                </a>

                <a
                  href={`mailto:${coord.email}`}
                  className="flex items-center gap-2 text-gray-700 hover:text-green-800 transition truncate"
                >
                  <Mail className="w-4 h-4 text-green-700 flex-shrink-0" />
                  <span className="truncate">{coord.email}</span>
                </a>
              </div>

              <div className="pt-2 border-t border-green-200 flex items-center justify-between">
                <span className="text-[11px] text-gray-500">Available Mon - Fri, 8AM - 4PM</span>
                <a
                  href={`tel:${coord.phone}`}
                  className="bg-green-700 hover:bg-green-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 shadow-sm"
                >
                  <span>Call Officer</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
