"use client";

import { createClient } from "@/lib/supabase/client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function registerPage() {
  const router = useRouter();
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
      });

      if (data.user) {
        await supabase.from("profiles").insert({
          id: data.user.id,
          full_name: name,
        });
      }
      setName("");
      setEmail("");
      setPassword("");

      if (error) {
        setErrorMsg(error.message);
        return;
      }
      router.push("/login");

      console.log(data);
      console.log(error);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-[#f3f4ff]">
      <div className="flex gap-2 mb-0.5">
        <img src="./Logo.png" className="w-8 h-8" />
        <h1 className="font-plus-jakarta text-3xl text-[#1E3A8A] font-bold ">
          Receiptly
        </h1>
      </div>
      <p className="mb-4 text-gray-500 text-md">Precision in every penny.</p>
      <form
        className="shadow-lg rounded-2xl p-9 bg-[#f9f9ff] w-2xl"
        onSubmit={handleRegister}
      >
        <h1 className="font-plus-jakarta text-center text-4xl font-bold mb-4 text-[#141b2b]">
          Start Managing your Receipts
        </h1>
        {errorMsg && (
          <div className="w-full mb-4 bg-red-200 p-4 rounded">
            <p className="text-red-500">{errorMsg}</p>
          </div>
        )}
        <p className="font-plus-jakarta">Full Name</p>
        <input
          type="text"
          placeholder="Enter Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded p-1 mb-4"
        />
        <p>Email</p>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded p-1 mb-4"
          placeholder="email"
        />
        <p>Password</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border rounded p-1 mb-4"
          placeholder="password"
        />
        <button
          disabled={loading}
          className="bg-[#1E3A8A] text-white p-2 rounded w-full font-semibold mb-4"
          type="submit"
        >
          Register
        </button>
        <p className="text-center">
          Already have an account?{" "}
          <a href="/login" className="text-[#1E3A8A] font-bold">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}
