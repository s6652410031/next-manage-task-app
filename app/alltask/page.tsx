"use client";

import Image from "next/image";
import Link from "next/link";
import checklistImage from "./../../asset/checklist.png";
import { useState } from "react";
import { useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

type Task = {
  id: number;
  title: string;
  detail: string;
  is_completed: boolean;
  image_url: string;
  created_at: string;
  update_at: string;
};

export default function Page() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    async function fetchtasks() {
      const { data, error } = await supabase
        .from("task_tb")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        alert("พบข้อผิดพลาด");
        console.log(error.message);
        return;
      }

      if (data) {
        setTasks(data as Task[]);
      }
    }
    fetchtasks();
  }, []);

  return (
    <div className="flex flex-col w-3/4 mx-auto">
      <div className="flex flex-col items-center mt-20">
        <Image src={checklistImage} alt="checklist" width={150} height={150} />
        <h1 className="text-2xl font-bold mt-10">Manage Task App</h1>
        <h1 className="text-2xl font-bold">บันทึกงานที่ต้องทำ</h1>
      </div>
      <div className="flex justify-end">
        <Link
          href="/addtask"
          className="mt-10 bg-blue-500 hover:bg-blue-700
                     text-white font-bold py-3 px-4 w-max rounded"
        >
          Add New Task
        </Link>
      </div>
      <div className="mt-10 mb-20">
        <table className="min-w-full border border-black text-sm ">
          <thead>
            <tr>
          <th className="border border-black p-2">Image</th>
          <th className="border border-black p-2">ID</th>
          <th className="border border-black p-2">Title</th>
          <th className="border border-black p-2">Detail</th>
          <th className="border border-black p-2">Status</th>
          <th className="border border-black p-2">Created at</th>
          <th className="border border-black p-2">Update at</th>
          <th className="border border-black p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
            <tr key={task.id}>
              <td className="border border-black p-2">
                {task.image_url
                  ? <Image src={task.image_url} alt="task image" width={50} height={50} />
                  : '-'}
              </td>
              <td className="border border-black p-2">{task.id}</td>
              <td className="border border-black p-2">{task.title}</td>
              <td className="border border-black p-2">{task.detail}</td>
              <td className="border border-black p-2">
                <span className={task.is_completed ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                  {task.is_completed ? "Completed" : "Not Completed"}
                </span>
              </td>
              <td className="border border-black p-2">
                {new Date(task.created_at).toLocaleDateString()}
              </td>
              <td className="border border-black p-2">
                {new Date(task.update_at).toLocaleDateString()}
              </td>
              <td className="border border-black p-2">
                <Link
                  href={`/edittask/${task.id}`}
                  className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-1 px-2 rounded"
                >
                  Edit
                </Link>
              </td>
            </tr>
            ))}

          </tbody>
        </table>
      </div>
    </div>
  );
}
