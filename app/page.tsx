import React from "react";
import Link from "next/link";
import Image from "next/image";
import checklistImage from "./../asset/checklist.png";

export default function HomePage() {
  return (
    <>
      <div className="flex flex-col items-center mt-20">
        <Image
          src={checklistImage}
          alt="checklist"
          width={150}
          height={150}
        />
        <h1 className="text-2xl font-bold mt-10">
          Manage Task App
        </h1>
        <h1 className="text-2xl font-bold">
          บันทึกงานที่ต้องทำ
        </h1>
        <Link
          href="/alltask"
          className="mt-10 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-40 rounded"
        >
          Go to Task Page
        </Link>
      </div>
    </>
  );
}
