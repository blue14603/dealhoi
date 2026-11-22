import Link from "next/link";
import { notFound } from "next/navigation";
import { CardEditForm } from "@/components/admin/card-edit-form";
import { DeleteCardButton } from "@/components/admin/delete-card-button";
import { cardDeletionImpact, getAdminCard } from "@/lib/admin/admin-data";
import { requireAdmin } from "@/lib/admin/auth";

export default async function EditCard({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const card = await getAdminCard(id);
  if (!card) notFound();
  const impact = await cardDeletionImpact(id);
  const plain = Object.fromEntries(Object.entries(card).map(([k, v]) => [k, v instanceof Date ? v.toISOString() : (v as string | number | boolean | null)]));
  return (
    <div className="space-y-6">
      <Link href="/admin/cards" className="text-sm text-ink-muted hover:text-brand">← Danh sách thẻ</Link>
      <div>
        <h1 className="text-2xl font-bold">{String(card.name)}</h1>
        <p className="mt-1 text-sm">
          Nguồn:{" "}
          {card.source_url ? (
            <a className="text-brand hover:underline" href={String(card.source_url)} target="_blank" rel="noopener noreferrer nofollow">{String(card.source_url)}</a>
          ) : "không có"}
        </p>
      </div>
      <CardEditForm id={id} card={plain} />
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5 text-sm">
        <p className="text-ink-muted">
          Không muốn có thẻ này trên DealHoi? Xoá thẻ sẽ xoá {impact.deals_removed} ưu đãi chỉ áp dụng cho nó và bỏ nó khỏi {impact.deals_unlinked} ưu đãi khác.
        </p>
        <DeleteCardButton id={id} name={String(card.name)} dealsRemoved={impact.deals_removed} dealsUnlinked={impact.deals_unlinked} label="Xoá thẻ" />
      </section>
    </div>
  );
}
