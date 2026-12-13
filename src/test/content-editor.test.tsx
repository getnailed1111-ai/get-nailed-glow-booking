import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DEFAULT_CONTENT, type SiteContent } from "@/lib/content";

const saved: SiteContent[] = [];
vi.mock("@tanstack/react-start", async (orig) => ({
  ...(await orig<object>()),
  useServerFn: () => async ({ data }: { data: SiteContent }) => { saved.push(data); return { ok: true }; },
}));
vi.mock("@/lib/admin.functions", () => ({ saveSiteContent: {} }));
vi.mock("@/lib/salon.functions", () => ({ getSiteContent: async () => DEFAULT_CONTENT }));

const { ContentEditor } = await import("@/components/admin/ContentEditor");

describe("ContentEditor", () => {
  it("edits a price and closes a day, then saves the whole content", async () => {
    const qc = new QueryClient();
    qc.setQueryData(["site-content"], DEFAULT_CONTENT);
    render(<QueryClientProvider client={qc}><ContentEditor /></QueryClientProvider>);

    const save = screen.getByRole("button", { name: "Save changes" });
    expect(save).toBeDisabled();

    fireEvent.change(screen.getByLabelText("Irresistible Manicure price"), { target: { value: "$28" } });
    fireEvent.click(screen.getAllByRole("checkbox")[6]!); // Sunday is the last row
    expect(save).toBeEnabled();
    fireEvent.click(save);

    await waitFor(() => expect(saved).toHaveLength(1));
    expect(saved[0]!.menu[0]!.items[0]!.price).toBe("$28");
    expect(saved[0]!.hours[0]).toBeNull();
    expect(saved[0]!.hours[1]).toEqual([570, 1140]);
  });
});
