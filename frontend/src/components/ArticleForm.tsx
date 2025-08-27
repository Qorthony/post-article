import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ArticleFormProps {
  onSubmit: (data: ArticleFormData) => void;
  initialData?: ArticleFormData;
  loading?: boolean;
}

export interface ArticleFormData {
  title: string;
  content: string;
  category: string;
  status: "publish" | "draft" | "trash";
}

export function ArticleForm({ onSubmit, initialData, loading }: ArticleFormProps) {
  const [form, setForm] = useState<ArticleFormData>(
    initialData || { title: "", content: "", category: "", status: "draft" }
  );
  const [error, setError] = useState<string | null>(null);

  function validate(data: ArticleFormData) {
    if (data.title.length < 20) return "Judul minimal 20 karakter";
    if (data.content.length < 100) return "Konten minimal 100 karakter";
    if (data.category.length < 3) return "Kategori minimal 3 karakter";
    if (!["publish", "draft", "trash"].includes(data.status)) return "Status tidak valid";
    return null;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate(form);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    onSubmit(form);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label className="block font-medium">Judul</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          className="border rounded w-full p-2"
          minLength={20}
          required
        />
      </div>
      <div>
        <label className="block font-medium">Konten</label>
        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          className="border rounded w-full p-2"
          minLength={100}
          required
        />
      </div>
      <div>
        <label className="block font-medium">Kategori</label>
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          className="border rounded w-full p-2"
          minLength={3}
          required
        />
      </div>
      <div>
        <label className="block font-medium">Status</label>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="border rounded w-full p-2"
          required
        >
          <option value="publish">Publish</option>
          <option value="draft">Draft</option>
          <option value="trash">Trash</option>
        </select>
      </div>
      {error && <div className="text-red-500">{error}</div>}
      <Button type="submit" disabled={loading}>Simpan</Button>
    </form>
  );
}
