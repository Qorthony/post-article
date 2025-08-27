'use client'
import { useRouter } from "next/navigation";
import { ArticleForm, ArticleFormData } from "@/components/ArticleForm";

export default function ArticleNewPage() {
  const router = useRouter();

  async function handleSubmit(data: ArticleFormData) {
    const res = await fetch("http://localhost:8080/api/article", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      router.push("/article");
    } else {
      alert("Gagal membuat artikel");
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Tambah Artikel</h1>
      <ArticleForm onSubmit={handleSubmit} />
      <button
        className="mt-4 px-4 py-2 border rounded text-gray-700 hover:bg-gray-100"
        type="button"
        onClick={() => router.push('/article')}
      >
        Kembali
      </button>
    </div>
  );
}
