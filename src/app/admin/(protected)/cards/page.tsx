import Link from "next/link";
import { restoreCardAction } from "@/app/admin/actions";
import { DeleteCardButton } from "@/components/admin/delete-card-button";
import { PageHint } from "@/components/admin/page-hint";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { listAdminCards, listRemovedCards } from "@/lib/admin/admin-data";
import { requireAdmin } from "@/lib/admin/auth";
import { formatVnd } from "@/lib/domain/format";

export default async function AdminCards({ searchParams }: { searchParams: Promise<{ da_xoa?: string; loi?: string }> }) {
  await requireAdmin();
  const { da_xoa, loi } = await searchParams;
  const [cards, removed] = await Promise.all([listAdminCards(), listRemovedCards()]);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Thẻ tín dụng ({cards.length})</h1>
      <PageHint guide="the">Điền hoặc đối chiếu phí thường niên, tổ chức thẻ và hạng thẻ với trang thẻ, rồi chọn verified. Thẻ chỉ xác minh được khi nguồn của nó đã duyệt.</PageHint>
      {da_xoa && <p role="status" className="rounded-xl border border-line bg-surface px-4 py-2 text-sm text-savings">{da_xoa.slice(0, 300)}</p>}
      {loi && <p role="alert" className="rounded-xl border border-line bg-surface px-4 py-2 text-sm text-brand">{loi.slice(0, 500)}</p>}
      <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
        {cards.map((c) => (
          <li key={String(c.id)} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
            <div className="min-w-0">
              <Link href={`/admin/cards/${c.id}`} className="font-medium hover:text-brand">{String(c.name)}</Link>
              <p className="text-xs text-ink-muted">
                {String(c.bank_name)} · phí {c.annual_fee_vnd === null ? "chưa rõ" : formatVnd(Number(c.annual_fee_vnd))} · {Number(c.deal_count)} ưu đãi
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <Badge tone={c.verification_status === "verified" ? "savings" : "warn"}>{String(c.verification_status)}</Badge>
              {!c.is_active && <Badge>Ngừng phát hành</Badge>}
              {c.is_featured && <Badge tone="info">Nổi bật</Badge>}
              {c.is_demo && <Badge tone="warn">Demo</Badge>}
              {!c.source_verified_at && <Badge tone="warn">Nguồn chưa duyệt</Badge>}
              <DeleteCardButton
                id={String(c.id)}
                name={String(c.name)}
                dealsRemoved={Number(c.deals_only_this_card)}
                dealsUnlinked={Number(c.deal_count) - Number(c.deals_only_this_card)}
              />
            </div>
          </li>
        ))}
      </ul>

      {removed.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-lg font-bold">Thẻ đã xoá ({removed.length})</h2>
          <p className="text-sm text-ink-muted">Các lần nhập bỏ qua những thẻ này. Bấm “Cho phép nhập lại” rồi nhập stubs.json của lần chạy crawler có <code>--force</code> nếu muốn thêm lại.</p>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {removed.map((r) => (
              <li key={String(r.slug)} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
                <div className="min-w-0">
                  <p className="font-medium">{String(r.name)}</p>
                  <p className="text-xs text-ink-muted">{String(r.slug)} · xoá bởi {String(r.removed_by)} · {new Date(r.removed_at as Date).toLocaleDateString("vi-VN")}</p>
                </div>
                <form action={restoreCardAction}>
                  <input type="hidden" name="slug" value={String(r.slug)} />
                  <Button type="submit" variant="secondary" size="sm">Cho phép nhập lại</Button>
                </form>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
