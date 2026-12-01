"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert("E-mail ou senha inválidos.");
      return;
    }

    router.push("/");
  }

  async function handleResetPassword() {
    if (!email.trim()) {
      alert("Digite seu e-mail no campo de e-mail primeiro.");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      alert("Erro ao enviar recuperação: " + error.message);
      return;
    }

    alert("Enviamos um link de recuperação para seu e-mail.");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f7f5f7] to-[#eadde9] p-6">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-3xl border border-[#e7dee5] bg-white p-8 shadow-sm"
      >
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#5e2750] text-2xl font-black text-white">
            H
          </div>

          <h1 className="text-2xl font-black text-slate-800">
            Acesso ao sistema
          </h1>

          <p className="mt-2 text-sm text-slate-500">Gestor Odontológico</p>
        </div>

        <div className="mt-8 space-y-4">
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-[#d6c9d3] p-3 outline-none focus:border-[#5e2750]"
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-[#d6c9d3] p-3 outline-none focus:border-[#5e2750]"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-[#5e2750] to-[#772953] py-3 font-black text-white shadow-sm"
          >
            Entrar
          </button>

          <button
            type="button"
            onClick={handleResetPassword}
            className="w-full text-sm font-bold text-[#5e2750] hover:underline"
          >
            Esqueci minha senha
          </button>
        </div>
      </form>
    </div>
  );
}