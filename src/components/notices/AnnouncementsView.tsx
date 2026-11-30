import React, { useState } from 'react';
import { Bell, Calendar, Pin, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AnnouncementsView: React.FC = () => {
  const { announcements } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Workshop', 'Grant & Funding', 'Logistics', 'General'];
  const filteredAnnouncements = announcements.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-md border border-gray-200">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
          <Bell className="w-3.5 h-3.5" />
          <span>Thulwane Organic Farming Notices</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900">
          Latest Announcements & Training Workshops
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          Stay updated with farmer workshops, grants, and programme logistics.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-md border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search workshops, grants, logistics..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm focus:ring-2 focus:ring-green-600 outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                selectedCategory === category
                  ? 'bg-green-700 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredAnnouncements.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-gray-200">
            <p className="text-sm text-gray-500">No announcements match your search or filter criteria.</p>
          </div>
        ) : (
          filteredAnnouncements.map((item) => (
            <article
              key={item.id}
              className={`bg-white rounded-3xl p-5 sm:p-7 shadow-md border ${
                item.isPinned ? 'border-green-500 bg-green-50/40' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="bg-green-700 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                    {item.category}
                  </span>
                  {item.isPinned && (
                    <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1">
                      <Pin className="w-3 h-3" />
                      Pinned
                    </span>
                  )}
                </div>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.date}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">{item.title}</h2>
              <p className="text-xs sm:text-sm font-semibold text-green-800 mt-1">{item.summary}</p>
              <p className="text-xs sm:text-sm text-gray-700 mt-3 leading-relaxed whitespace-pre-line">
                {item.content}
              </p>
            </article>
          ))
        )}
      </div>
    </div>
  );
};
