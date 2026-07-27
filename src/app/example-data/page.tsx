"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeader from "@/components/ui/SectionHeader";
import { useTemplates, useTemplate, useCreateTemplate, useUpdateTemplate, useDeleteTemplate, useSearchTemplates } from "@/hooks/useTemplates";
import { useDebounce } from "@/hooks/useDebounce";
import { Loader, Trash2, Edit2 } from "lucide-react";

export default function ExampleDataPage() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: "", body: "", userId: 1 });

  // Debounce search query with 1200ms delay
  const debouncedSearchQuery = useDebounce(searchQuery, 1200);

  // Queries
  const { data: templates, isLoading, isError, error } = useTemplates();
  const { data: selectedTemplate } = useTemplate(selectedId || 0, !!selectedId);
  const { data: searchResults } = useSearchTemplates(debouncedSearchQuery);

  // Mutations
  const createMutation = useCreateTemplate();
  const updateMutation = useUpdateTemplate();
  const deleteMutation = useDeleteTemplate();

  const handleCreate = async () => {
    if (!formData.title || !formData.body) {
      alert("Please fill in all fields");
      return;
    }

    createMutation.mutate(formData, {
      onSuccess: () => {
        setFormData({ title: "", body: "", userId: 1 });
        setShowForm(false);
        alert("Template created successfully!");
      },
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this template?")) {
      deleteMutation.mutate(id);
    }
  };

  const displayData = debouncedSearchQuery ? searchResults : templates;

  return (
    <>
      <Navbar />
      <main className="bg-black min-h-screen mt-20">
        {/* Main Content */}
        <section className="py-12 px-5 md:px-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Search Bar */}
            <FadeIn>
              <div className="flex gap-4 mb-8">
                <input
                  type="text"
                  placeholder="Search templates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                />
                <button onClick={() => setShowForm(!showForm)} className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-white/90 transition-colors">
                  {showForm ? "Cancel" : "Create New"}
                </button>
              </div>
            </FadeIn>

            {/* Create Form */}
            {showForm && (
              <FadeIn>
                <div className="bg-white/5 border border-white/10 rounded-xl p-8 space-y-4">
                  <h3 className="text-xl font-bold text-white mb-6">Create New Template</h3>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-white/80 mb-2 block">Title *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter template title"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-white/80 mb-2 block">Body *</label>
                    <textarea
                      value={formData.body}
                      onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                      placeholder="Enter template body"
                      rows={4}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30 resize-none"
                    />
                  </div>

                  <button onClick={handleCreate} disabled={createMutation.isPending} className="w-full px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-white/90 disabled:opacity-50 transition-colors">
                    {createMutation.isPending ? "Creating..." : "Create Template"}
                  </button>
                </div>
              </FadeIn>
            )}

            {/* Loading State */}
            {isLoading && (
              <div className="flex items-center justify-center py-12">
                <Loader className="size-8 text-white/60 animate-spin" />
              </div>
            )}

            {/* Error State */}
            {isError && <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-6 text-red-300">Error loading templates: {error?.message}</div>}

            {/* Templates Grid */}
            {!isLoading && displayData && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayData.map((template) => (
                  <FadeIn key={template.id}>
                    <div
                      className={`bg-white/5 border rounded-lg p-6 cursor-pointer transition-all hover:bg-white/10 hover:border-white/30 ${selectedId === template.id ? "border-white/50 bg-white/10" : "border-white/10"}`}
                      onClick={() => setSelectedId(template.id)}
                    >
                      <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">{template.title}</h3>
                      <p className="text-sm text-white/60 mb-4 line-clamp-3">{template.body}</p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/40">ID: {template.id}</span>
                        <div className="flex gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              // Edit functionality would go here
                            }}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Edit2 className="size-4 text-white/60 hover:text-white" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(template.id);
                            }}
                            disabled={deleteMutation.isPending}
                            className="p-2 hover:bg-red-500/20 rounded-lg transition-colors disabled:opacity-50"
                          >
                            <Trash2 className="size-4 text-white/60 hover:text-red-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            )}

            {/* Detail Panel */}
            {selectedTemplate && (
              <FadeIn>
                <div className="bg-white/5 border border-white/10 rounded-xl p-8 sticky bottom-0">
                  <h2 className="text-2xl font-bold text-white mb-4">{selectedTemplate.title}</h2>
                  <p className="text-white/70 mb-6 leading-relaxed">{selectedTemplate.body}</p>
                  <div className="flex gap-4">
                    <button onClick={() => setSelectedId(null)} className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-lg transition-colors">
                      Close Detail
                    </button>
                  </div>
                </div>
              </FadeIn>
            )}

            {/* Empty State */}
            {!isLoading && displayData?.length === 0 && (
              <div className="text-center py-12">
                <p className="text-white/60">No templates found</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
