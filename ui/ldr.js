/* Photo Yuk — sync LDR lewat Supabase */
(function (global) {
  const CLIENT = { sb: null, ready: false, error: "" };

  function cfg() {
    return global.PHOTOYUK_CONFIG || {};
  }

  function isConfigured() {
    const c = cfg();
    return !!(c.supabaseUrl && c.supabaseAnonKey && !c.supabaseUrl.includes("YOUR_PROJECT"));
  }

  function ensureClient() {
    if (CLIENT.sb) return CLIENT.sb;
    if (!isConfigured()) {
      CLIENT.error = "Supabase belum diisi di ui/config.js";
      throw new Error(CLIENT.error);
    }
    if (!global.supabase || !global.supabase.createClient) {
      CLIENT.error = "Library Supabase gagal dimuat";
      throw new Error(CLIENT.error);
    }
    const c = cfg();
    CLIENT.sb = global.supabase.createClient(c.supabaseUrl, c.supabaseAnonKey);
    CLIENT.ready = true;
    return CLIENT.sb;
  }

  function randomCode(len) {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let out = "";
    const bytes = new Uint8Array(len);
    (global.crypto || window.crypto).getRandomValues(bytes);
    for (let i = 0; i < len; i++) out += alphabet[bytes[i] % alphabet.length];
    return out;
  }

  function shareUrl(code) {
    const url = new URL(global.location.href);
    url.search = "";
    url.hash = "";
    url.searchParams.set("ldr", code);
    return url.toString();
  }

  async function createRoom(payload) {
    const sb = ensureClient();
    let code = randomCode(6);
    for (let attempt = 0; attempt < 6; attempt++) {
      const row = {
        code,
        mode: payload.mode || "giliran",
        frame: payload.frame || "polos",
        takes: payload.takes || 4,
        color: payload.color || "#a0e0ef",
        caption: payload.caption || "",
        host_name: payload.hostName || "",
        host_city: payload.hostCity || "",
        host_shots: payload.hostShots || [],
        partner_shots: [],
        status: payload.hostShots && payload.hostShots.length ? "waiting_partner" : "host_shooting"
      };
      const { data, error } = await sb.from("ldr_rooms").insert(row).select().single();
      if (!error) return data;
      if (error.code === "23505") {
        code = randomCode(6);
        continue;
      }
      throw error;
    }
    throw new Error("Gagal membuat kode ruangan");
  }

  async function getRoom(code) {
    const sb = ensureClient();
    const { data, error } = await sb
      .from("ldr_rooms")
      .select("*")
      .eq("code", String(code || "").toUpperCase())
      .maybeSingle();
    if (error) throw error;
    return data;
  }

  async function updateRoom(code, patch) {
    const sb = ensureClient();
    const { data, error } = await sb
      .from("ldr_rooms")
      .update(patch)
      .eq("code", String(code || "").toUpperCase())
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  function subscribeRoom(code, onChange) {
    const sb = ensureClient();
    const channel = sb
      .channel("ldr-" + code)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "ldr_rooms", filter: "code=eq." + String(code).toUpperCase() },
        (payload) => onChange(payload.new || payload.old || null)
      )
      .subscribe();
    return () => {
      sb.removeChannel(channel);
    };
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    return true;
  }

  global.PhotoYukLdr = {
    isConfigured,
    ensureClient,
    createRoom,
    getRoom,
    updateRoom,
    subscribeRoom,
    shareUrl,
    copyText,
    randomCode
  };
})(window);
