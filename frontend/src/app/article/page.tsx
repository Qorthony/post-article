
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

interface Article {
  id: number;
  title: string;
  content: string;
  category: string;
  status: "publish" | "draft" | "trash";
  created_date: string;
  updated_date: string;
}

const TABS = [
  { key: "all", label: "All Posts" },
  { key: "publish", label: "Published" },
  { key: "draft", label: "Drafts" },
  { key: "trash", label: "Trashed" },
];


export default function ArticleListPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"all" | "publish" | "draft" | "trash">("all");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 3;

  useEffect(() => {
    setLoading(true);
    if (tab === "all") {
      fetch(`http://localhost:8080/api/article?limit=${limit}&offset=${(page - 1) * limit}`)
        .then((res) => res.json())
        .then((res) => {
          setArticles(res.data);
          setTotal(res.total);
          setLoading(false);
        })
        .catch(() => {
          setError("Gagal memuat artikel");
          setLoading(false);
        });
    } else {
      fetch(`http://localhost:8080/api/article?limit=100&offset=0`)
        .then((res) => res.json())
        .then((res) => {
          setArticles(res.data);
          setLoading(false);
        })
        .catch(() => {
          setError("Gagal memuat artikel");
          setLoading(false);
        });
    }
  }, [page, tab]);

  async function moveToTrash(id: number) {
    await fetch(`http://localhost:8080/api/article/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });
    setArticles((prev) => prev.map((a) => (a.id === id ? { ...a, status: "trash" } : a)));
  }

  const filtered = tab === "all"
    ? articles.filter((a) => a.status !== "trash")
    : articles.filter((a) => a.status === tab);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">All Posts</h1>
        <Link href="/article/new">
          <Button>Tambah Artikel</Button>
        </Link>
      </div>
      <div className="mb-6 flex gap-2 border-b">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`px-4 py-2 font-medium border-b-2 ${tab === t.key ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500"}`}
            onClick={() => setTab(t.key as any)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border rounded">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left">Title</th>
              <th className="px-4 py-2 text-left">Category</th>
              <th className="px-4 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center py-6 text-gray-400">Tidak ada artikel</td>
              </tr>
            ) : (
              filtered.map((article) => (
                <tr key={article.id} className="border-b">
                  <td className="px-4 py-2 font-semibold">
                    <Link href={`/article/${article.id}`}>{article.title}</Link>
                  </td>
                  <td className="px-4 py-2">{article.category}</td>
                  <td className="px-4 py-2 flex gap-2">
                    {tab !== "trash" ? (
                      <>
                        <Link href={`/article/${article.id}`} title="Edit">
                          <Pencil className="w-5 h-5 text-blue-500 hover:text-blue-700 cursor-pointer" />
                        </Link>
                        <button title="Trash" onClick={() => moveToTrash(article.id)}>
                          <Trash2 className="w-5 h-5 text-red-500 hover:text-red-700 cursor-pointer" />
                        </button>
                      </>
                    ) : null}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {/* Pagination hanya untuk tab All Posts */}
      {tab === "all" && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <Button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
          <span>Page {page}</span>
          <Button
            disabled={page * limit >= total}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
