/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Card, CardBody, Input, Textarea, Button } from "@heroui/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddNewPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (status: "Publish" | "Draft") => {
    if (title.length < 20) {
      alert("Title minimal 20 karakter");
      return;
    }
    if (content.length < 200) {
      alert("Content minimal 200 karakter");
      return;
    }
    if (category.length < 3) {
      alert("Category minimal 3 karakter");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, category, status }),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(`Gagal submit: ${err.error || res.statusText}`);
        return;
      }

      const data = await res.json();
      alert(`Article berhasil disubmit dengan status: ${status}`);
      router.push("/posts"); // redirect ke halaman list post
    } catch (error: any) {
      alert(`Terjadi error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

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
          <Button
            color="primary"
            onPress={() => handleSubmit("Publish")}
            isLoading={loading}
          >
            Publish
          </Button>
          <Button
            color="secondary"
            onPress={() => handleSubmit("Draft")}
            isLoading={loading}
          >
            Draft
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
