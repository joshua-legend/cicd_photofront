"use client";
import { supabase } from "@/supabase";
import axios from "axios";
import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  // const send = async () => {
  //   if (!file) {
  //     alert("사진을 올려주세요.");
  //     return;
  //   }
  //   const bucket = supabase.storage.from("photo");
  //   const tempFilePath = `temp/${crypto.randomUUID()}`;
  //   const { data, error } = await bucket.upload(tempFilePath, file);
  //   if (error) {
  //     alert("업로드 실패");
  //     return;
  //   }
  //   console.log("업로드 성공함  ");
  //   console.log({ data });
  // };

  const send = async () => {
    if (!file) return alert("사진 없음");
    const form = new FormData();
    form.append("file", file);
    const res = await axios.post("http://localhost:3001/upload", form);
    console.log(res.data);
  };

  return (
    <>
      <input onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)} type="file" accept="image/*" />
      <button onClick={send}>사진 전송</button>
    </>
  );
}
