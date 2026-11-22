"use client";
import { Trash2 } from "lucide-react";
import { deleteCardAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";

/** Deletes a card after the browser's confirm dialog, which spells out what else goes. */
export function DeleteCardButton({ id, name, dealsRemoved, dealsUnlinked, label = "Xoá" }: {
  id: string;
  name: string;
  dealsRemoved: number;
  dealsUnlinked: number;
  label?: string;
}) {
  const lines = [`Xoá thẻ "${name}"?`];
  if (dealsRemoved) lines.push(`${dealsRemoved} ưu đãi chỉ áp dụng cho thẻ này cũng bị xoá.`);
  if (dealsUnlinked) lines.push(`Thẻ được bỏ khỏi ${dealsUnlinked} ưu đãi khác.`);
  lines.push("Các lần nhập sau sẽ bỏ qua thẻ này. Không thể hoàn tác (chỉ có thể cho phép nhập lại).");
  return (
    <form
      action={deleteCardAction}
      onSubmit={(e) => {
        if (!window.confirm(lines.join("\n\n"))) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="confirm" value="yes" />
      <Button type="submit" variant="ghost" size="sm" className="text-brand" aria-label={`Xoá thẻ ${name}`}>
        <Trash2 className="size-4" aria-hidden /> {label}
      </Button>
    </form>
  );
}
