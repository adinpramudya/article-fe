"use client";

import { Card, CardBody, Pagination } from "@heroui/react";
import { useState } from "react";
import { useParams } from "next/navigation";

export default function PreviewPage() {
  const { id } = useParams();
  const [page, setPage] = useState(1);

  const articles = [
    {
      id: 1,
      title: "First Published Post",
      content: "Lorem ipsum dolor sit amet...",
      category: "Tech",
    },
    {
      id: 2,
      title: "Second Published Post",
      content: "Another published article...",
      category: "Life",
    },
  ];

  const perPage = 1;
  const total = articles.length;
  const current = articles[(page - 1) * perPage];

  return (
    <div className="space-y-6">
      <Card>
        <CardBody>
          <h1 className="text-2xl font-bold">{current.title}</h1>
          <p className="text-gray-500 mb-2">Category: {current.category}</p>
          <p>{current.content}</p>
        </CardBody>
      </Card>

      <Pagination total={total} page={page} onChange={setPage} />
    </div>
  );
}
