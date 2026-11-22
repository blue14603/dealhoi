"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";

/** Groups digits as 10.000.000 while typing. The server strips the dots. */
export function formatMoneyInput(value: string): string {
  const digits = value.replace(/\D/g, "").replace(/^0+(?=\d)/, "");
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function MoneyInput({ id, name, defaultValue }: { id: string; name: string; defaultValue: string }) {
  const [value, setValue] = useState(() => formatMoneyInput(defaultValue));
  return (
    <Input
      id={id}
      name={name}
      inputMode="numeric"
      autoComplete="off"
      value={value}
      onChange={(e) => setValue(formatMoneyInput(e.target.value))}
    />
  );
}
