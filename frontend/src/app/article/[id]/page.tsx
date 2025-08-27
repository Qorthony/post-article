'use client'
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArticleForm, ArticleFormData } from "@/components/ArticleForm";
import { Button } from "@/components/ui/button";

interface Article {
  id: number;
  title: string;
  content: string;
  category: string;
  status: "publish" | "draft" | "trash";
  created_date: string;
  updated_date: string;
}

export default function ArticleEditPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:8080/api/article/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        setArticle(data);
        setLoading(false);
      });
  }, [params.id]);

  async function handleUpdate(data: ArticleFormData) {
    const res = await fetch(`http://localhost:8080/api/article/${params.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      router.push("/article");
    } else {
      alert("Gagal update artikel");
    }
  }

  async function handleDelete() {
    if (!confirm("Yakin hapus artikel ini?")) return;
    const res = await fetch(`http://localhost:8080/api/article/${params.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      router.push("/article");
    } else {
      alert("Gagal hapus artikel");
    }
  }

  if (loading) return <div>Loading...</div>;
  if (!article) return <div>Artikel tidak ditemukan</div>;

  return (
    <div className="max-w-xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Edit Artikel</h1>
      <ArticleForm onSubmit={handleUpdate} initialData={article} />
      <div className="flex gap-2 mt-4">
        <Button variant="outline" onClick={() => router.push('/article')}>Kembali</Button>
        <Button variant="destructive" onClick={handleDelete}>Hapus</Button>
      </div>
    </div>
  );
}
