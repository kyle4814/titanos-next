// Durable Object: one instance per slot (idFromName(start_iso)). Its storage is strongly
// consistent and requests are serialised, so claim() is a true compare-and-set.
export class SlotCoordinator {
  state: any;
  constructor(state: any) { this.state = state; }
  async fetch(req: Request): Promise<Response> {
    let body: any;
    try { body = await req.json(); } catch { return new Response("bad", { status: 400 }); }
    const id = typeof body?.id === "string" ? body.id : "";
    if (!id) return new Response("bad", { status: 400 });
    const owner = await this.state.storage.get("owner");
    if (body.op === "claim") {
      if (owner) return Response.json({ ok: owner === id });
      await this.state.storage.put("owner", id);
      return Response.json({ ok: true });
    }
    if (body.op === "release") {
      if (owner === id) await this.state.storage.delete("owner");
      return Response.json({ ok: true });
    }
    return new Response("bad", { status: 400 });
  }
}
