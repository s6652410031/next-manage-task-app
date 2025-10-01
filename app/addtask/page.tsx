"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";
import Link from "next/link";
import Image from "next/image";
import taskIcon from "../../asset/checklist.png";

export default function Page() {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const uploadImage = async (file: File) => {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("task-images")
      .upload(filePath, file);

    if (uploadError) {
      alert("Error uploading image: " + uploadError.message);
      return null;
    }

    const { data } = supabase.storage.from("task-images").getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let imageUrl = null;
    if (imageFile) {
      imageUrl = await uploadImage(imageFile);
      if (!imageUrl) {
        setLoading(false);
        return;
      }
    }

    const { error } = await supabase
      .from("task_tb")
      .insert([
        {
          title,
          detail,
          is_completed: isCompleted,
          image_url: imageUrl,
        },
      ]);

    if (error) {
      alert("Error adding task: " + error.message);
    } else {
      alert("บันทึกงานใหม่");
      router.push("/alltask");
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <Image src={taskIcon} alt="Manage Task App" width={100} height={100} />
      <h1 className="text-2xl font-bold mt-4">Manage Task App</h1>
      <h2 className="text-lg font-semibold mt-2 mb-6 flex items-center gap-2">
        <span className="text-blue-600 text-2xl font-bold">+</span> เพิ่มงานใหม่
      </h2>
      <form
        onSubmit={handleSubmit}
        className="border border-gray-400 rounded-lg p-6 w-96 flex flex-col gap-4"
      >
        <label className="flex flex-col text-sm font-medium">
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="mt-1 p-2 border border-gray-300 rounded"
          />
        </label>
        <label className="flex flex-col text-sm font-medium">
          Detail
          <textarea
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            required
            className="mt-1 p-2 border border-gray-300 rounded h-24"
          />
        </label>
        <label className="flex flex-col text-sm font-medium">
          อัปโหลดรูป
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="mt-1"
          />
          {imagePreview && (
            <Image
              src={imagePreview}
              alt="Preview"
              width={320}
              height={160}
              className="mt-2 max-h-40 object-contain rounded"
              unoptimized
            />
          )}
        </label>
        <label className="flex flex-col text-sm font-medium">
          สถานะ
          <select
            value={isCompleted ? "completed" : "not_completed"}
            onChange={(e) =>
              setIsCompleted(e.target.value === "completed" ? true : false)
            }
            className="mt-1 p-2 border border-gray-300 rounded"
          >
            <option value="not_completed">❌ ยังไม่เสร็จ</option>
            <option value="completed">✅ เสร็จแล้ว</option>
          </select>
        </label>
        <button
          type="submit"
          disabled={loading}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 rounded"
        >
          {loading ? "กำลังบันทึก..." : "บันทึกงานใหม่"}
        </button>
        <Link
          href="/alltask"
          className="text-center text-blue-600 hover:underline mt-2"
        >
          กลับไปหน้ารายการงานทั้งหมด
        </Link>
      </form>
    </div>
  );
}
