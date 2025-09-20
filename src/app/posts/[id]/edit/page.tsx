"use client";

import { Card, CardBody, Input, Textarea, Button } from "@heroui/react";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditArticlePage() {
  const { id } = useParams();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch article by ID
  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await fetch(`/api/${id}`, { cache: "no-store" });
        const data = await res.json();
        setTitle(data.title);
        setContent(data.content);
        setCategory(data.category);
      } catch (err) {
        console.error("Failed to fetch article:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  const handleSubmit = async (status: "Publish" | "Draft") => {
    try {
      const res = await fetch(`/api/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, category, status }),
      });

      if (!res.ok) {
        const errData = await res.json();
        alert(`Gagal update: ${errData.error || res.statusText}`);
        return;
      }

      router.push("/posts"); // redirect ke list
    } catch (err) {
      alert("Terjadi kesalahan saat update artikel");
      console.error(err);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <Card>
      <CardBody className="space-y-4">
        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          isRequired
        />
        <Textarea
          label="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          isRequired
          minRows={6}
        />
        <Input
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          isRequired
        />
        <div className="flex gap-4">
          <Button color="primary" onPress={() => handleSubmit("Publish")}>
            Publish
          </Button>
          <Button color="secondary" onPress={() => handleSubmit("Draft")}>
            Draft
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
