const API =
  (import.meta.env.VITE_API_URL || "http://localhost:5001").replace(/\/$/, "") +
  "/api";
const KEY = "bookloop_session";
let current = JSON.parse(localStorage.getItem(KEY) || "null");
const listeners = new Set();
function setSession(value) {
  current = value;
  if (value) localStorage.setItem(KEY, JSON.stringify(value));
  else localStorage.removeItem(KEY);
  listeners.forEach((fn) => fn("SIGNED_IN", value));
}
async function request(path, options = {}) {
  try {
    const res = await fetch(API + path, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(current?.access_token
          ? { Authorization: `Bearer ${current.access_token}` }
          : {}),
        ...(options.headers || {}),
      },
    });
    const data = await res.json().catch(() => ({}));
    return res.ok
      ? { data, error: null }
      : { data: null, error: { message: data.message || "Request failed." } };
  } catch {
    return {
      data: null,
      error: {
        message: "Cannot connect to BookLoop server. Please try again.",
      },
    };
  }
}
export const ready = true;
export const db = {
  auth: {
    getSession: async () => ({ data: { session: current } }),
    onAuthStateChange: (callback) => {
      listeners.add(callback);
      return {
        data: {
          subscription: { unsubscribe: () => listeners.delete(callback) },
        },
      };
    },
    signUp: async ({ email, password, options }) => {
      const r = await request("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: options?.data?.full_name,
          email,
          password,
        }),
      });
      if (r.error) return { data: { session: null }, error: r.error };
      const session = {
        access_token: r.data.token,
        user: {
          id: r.data.user.id,
          email: r.data.user.email,
          user_metadata: { full_name: r.data.user.name },
        },
      };
      setSession(session);
      return { data: { session }, error: null };
    },
    signInWithPassword: async ({ email, password }) => {
      const r = await request("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      if (r.error) return { data: { session: null }, error: r.error };
      const session = {
        access_token: r.data.token,
        user: {
          id: r.data.user.id,
          email: r.data.user.email,
          user_metadata: { full_name: r.data.user.name },
        },
      };
      setSession(session);
      return { data: { session }, error: null };
    },
    signOut: async () => {
      setSession(null);
      return { error: null };
    },
  },
  from: (table) => new Query(table),
};
class Query {
  constructor(table) {
    this.table = table;
    this.action = "select";
    this.payload = null;
    this.filters = {};
    this.status = null;
  }
  select() {
    return this;
  }
  eq(k, v) {
    this.filters[k] = v;
    return this;
  }
  in(k, v) {
    this.filters[k] = v;
    return this;
  }
  order() {
    return this;
  }
  or() {
    return this;
  }
  insert(payload) {
    this.action = "insert";
    this.payload = payload;
    return this;
  }
  update(payload) {
    this.action = "update";
    this.payload = payload;
    return this;
  }
  delete() {
    this.action = "delete";
    return this;
  }
  maybeSingle() {
    return this.execute().then((r) => ({
      data: r.data?.[0] || {
        id: current?.user?.id,
        full_name: current?.user?.user_metadata?.full_name,
      },
      error: r.error,
    }));
  }
  async execute() {
    if (this.table === "profiles")
      return {
        data: [
          {
            id: current?.user?.id,
            full_name:
              current?.user?.user_metadata?.full_name || "BookLoop member",
          },
        ],
        error: null,
      };
    const base =
      this.table === "books"
        ? "/books"
        : this.table === "requests"
          ? "/requests"
          : null;
    if (!base) return { data: null, error: { message: "Unknown resource." } };
    let path = base,
      method = "GET",
      body;
    if (this.action === "insert") {
      method = "POST";
      body = this.payload;
      if (this.table === "requests" && body.book_id === undefined)
        return { data: null, error: { message: "Book is required." } };
    }
    if (this.action === "update") {
      const id = this.filters.id;
      if (!id) return { data: null, error: { message: "Missing record id." } };
      path += `/${id}`;
      method = this.table === "requests" ? "PATCH" : "PUT";
      body = this.payload;
    }
    if (this.action === "delete") {
      const id = this.filters.id;
      if (!id) return { data: null, error: { message: "Missing record id." } };
      path += `/${id}`;
      method = "DELETE";
    }
    const r = await request(path, {
      method,
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    if (r.error) return { data: null, error: r.error };
    let data = r.data;
    if (this.action === "select" && Array.isArray(data))
      data = data.filter((row) =>
        Object.entries(this.filters).every(
          ([k, v]) => String(row[k]) === String(v),
        ),
      );
    return { data, error: null };
  }
  then(resolve, reject) {
    return this.execute().then(resolve, reject);
  }
}
