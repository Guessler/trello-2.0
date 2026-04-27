"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TopographyBackground } from "@/components/ui/topography";
import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <TopographyBackground >
      <div className="w-full h-screen flex items-center justify-center">
        <form className="flex flex-col w-full space-y-4 bg-red-200 max-w-6xl px-20 py-40 rounded-2xl">
          <Input
          className="w-full "
          />
          <Input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="text"
            placeholder="email"
          />
          <Input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="text"
            placeholder="password"
          />
          <Button onClick={() => alert("building")}>Register</Button>
        </form>
      </div>
    </TopographyBackground>
  );
}
