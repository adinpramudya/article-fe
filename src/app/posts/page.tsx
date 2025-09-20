"use client";

import {
  Tabs,
  Tab,
  Card,
  CardBody,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Button,
} from "@heroui/react";
import { useState, useEffect } from "react";
import { Edit, Trash } from "lucide-react";
import Link from "next/link";

type Article = {
  id: number;
  title: string;
  category?: string;
  status: "Publish" | "Draft" | "Thrash";
};

export default function AllPostsPage() {
  const [activeTab, setActiveTab] = useState("published");
  const [posts, setPosts] = useState<{
    published: Article[];
    drafts: Article[];
    trashed: Article[];
  }>({
    published: [],
    drafts: [],
    trashed: [],
  });

  const [pagination, setPagination] = useState({
    limit: 10,
    offset: 0,
    currentPage: 1,
    totalPages: 1,
  });

  const fetchArticles = async (limit: number, offset: number) => {
    try {
      const res = await fetch(`/api/articles?limit=${limit}&offset=${offset}`, {
        cache: "no-store",
      });
      const data: Article[] = await res.json();

      // misal backend tidak mengembalikan total, kita bisa simulasikan total page
      const totalCount =
        Number(res.headers.get("X-Total-Count")) || data.length + offset;
      const totalPages = Math.ceil(totalCount / limit);

      setPagination((prev) => ({
        ...prev,
        totalPages,
      }));

      setPosts({
        published: data.filter((a) => a.status === "Publish"),
        drafts: data.filter((a) => a.status === "Draft"),
        trashed: data.filter((a) => a.status === "Thrash"),
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchArticles(pagination.limit, pagination.offset);
  }, [pagination.limit, pagination.offset]);

  const renderTable = (data: Article[]) => (
    <Table aria-label="Articles table">
      <TableHeader>
        <TableColumn>Title</TableColumn>
        <TableColumn>Category</TableColumn>
        <TableColumn>Action</TableColumn>
      </TableHeader>
      <TableBody>
        {data.length > 0 ? (
          data.map((article) => (
            <TableRow key={article.id}>
              <TableCell>{article.title}</TableCell>
              <TableCell>{article.category || "-"}</TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Link href={`/posts/${article.id}/edit`}>
                    <Button isIconOnly size="sm" variant="light">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Button
                    isIconOnly
                    size="sm"
                    variant="light"
                    color="danger"
                    onPress={async () => {
                      try {
                        const res = await fetch(`/api/articles/${article.id}`, {
                          method: "PUT",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            title: article.title,
                            category: article.category,
                            status: "Thrash",
                          }),
                        });

                        if (!res.ok) {
                          const errData = await res.json();
                          alert(
                            `Gagal mengubah status: ${
                              errData.error || res.statusText
                            }`
                          );
                          return;
                        }

                        fetchArticles(pagination.limit, pagination.offset);
                      } catch (err) {
                        console.error(err);
                        alert(
                          "Terjadi kesalahan saat memindahkan artikel ke Trash"
                        );
                      }
                    }}
                  >
                    <Trash className="w-4 h-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={3} className="text-center text-gray-500">
              Article not found
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );

  const goPrev = () => {
    setPagination((prev) => ({
      ...prev,
      offset: Math.max(prev.offset - prev.limit, 0),
      currentPage: Math.max(prev.currentPage - 1, 1),
    }));
  };

  const goNext = () => {
    setPagination((prev) => ({
      ...prev,
      offset: prev.offset + prev.limit,
      currentPage: Math.min(prev.currentPage + 1, prev.totalPages),
    }));
  };

  return (
    <Card>
      <CardBody>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">All Posts</h2>
          <Link href="/posts/new">
            <Button color="primary">Add New</Button>
          </Link>
        </div>

        <Tabs
          selectedKey={activeTab}
          onSelectionChange={(key) => setActiveTab(key as string)}
        >
          <Tab key="published" title="Published">
            {renderTable(posts.published)}
          </Tab>
          <Tab key="drafts" title="Drafts">
            {renderTable(posts.drafts)}
          </Tab>
          <Tab key="trashed" title="Trashed">
            {renderTable(posts.trashed)}
          </Tab>
        </Tabs>

        <div className="flex justify-between mt-4 items-center">
          <Button disabled={pagination.currentPage === 1} onPress={goPrev}>
            Prev
          </Button>
          <span>
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>
          <Button
            disabled={pagination.currentPage === pagination.totalPages}
            onPress={goNext}
          >
            Next
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
