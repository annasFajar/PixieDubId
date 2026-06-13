// src/utils/supabase/mock-client.ts
// ─── Data dummy lengkap untuk histories, watchlist, profiles ───
// UUID disesuaikan dengan dummy_data.sql

const DUMMY_USER_ID = "a1b2c3d4-0001-0001-0001-000000000001";

// ─── Dummy Data ───────────────────────────────────────────────

const DUMMY_SESSION = {
  user: {
    id: DUMMY_USER_ID,
    email: "budi@example.com",
    user_metadata: { username: "user" },
  },
  access_token: "dummy-access-token",
};

const DUMMY_PROFILES = [
  {
    id: "a1b2c3d4-0001-0001-0001-000000000001",
    username: "user",
    created_at: "2025-09-10T01:00:00.000Z",
  },
  {
    id: "a1b2c3d4-0002-0002-0002-000000000002",
    username: "user",
    created_at: "2025-09-11T02:30:00.000Z",
  },
  {
    id: "a1b2c3d4-0003-0003-0003-000000000003",
    username: "user",
    created_at: "2025-09-12T03:15:00.000Z",
  },
];

const DUMMY_HISTORIES = [
  // ── user ──────────────────────────────────────────
  {
    id: 1,
    user_id: "",
    media_id: 0,
    type: "",
    season: 0,
    episode: 0,
    duration: 0,
    last_position: 0,
    completed: true,
    adult: false,
    backdrop_path: "",
    poster_path: "",
    release_date: "",
    title: "",
    vote_average: 0,
    created_at: "",
    updated_at: "",
  }
  // {
  //   id: 2,
  //   user_id: "a1b2c3d4-0001-0001-0001-000000000001",
  //   media_id: 680,
  //   type: "movie",
  //   season: 0,
  //   episode: 0,
  //   duration: 9456.0,
  //   last_position: 4200.0,
  //   completed: false,
  //   adult: false,
  //   backdrop_path: "/6X7Tqa2EoPMjIABEcSMEMhbU2b.jpg",
  //   poster_path: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
  //   release_date: "1994-09-23",
  //   title: "Pulp Fiction",
  //   vote_average: 8.5,
  //   created_at: "2025-09-16T14:00:00.000Z",
  //   updated_at: "2025-09-16T15:10:00.000Z",
  // },
  // {
  //   id: 3,
  //   user_id: "a1b2c3d4-0001-0001-0001-000000000001",
  //   media_id: 1396,
  //   type: "tv",
  //   season: 1,
  //   episode: 1,
  //   duration: 3240.0,
  //   last_position: 3240.0,
  //   completed: true,
  //   adult: false,
  //   backdrop_path: "/eSzpy96DwBujGFj0xMbXBcGcfxX.jpg",
  //   poster_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
  //   release_date: "2008-01-20",
  //   title: "Breaking Bad",
  //   vote_average: 9.5,
  //   created_at: "2025-09-17T12:30:00.000Z",
  //   updated_at: "2025-09-17T13:24:00.000Z",
  // },
  // {
  //   id: 4,
  //   user_id: "a1b2c3d4-0001-0001-0001-000000000001",
  //   media_id: 1396,
  //   type: "tv",
  //   season: 1,
  //   episode: 2,
  //   duration: 3060.0,
  //   last_position: 1500.0,
  //   completed: false,
  //   adult: false,
  //   backdrop_path: "/eSzpy96DwBujGFj0xMbXBcGcfxX.jpg",
  //   poster_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
  //   release_date: "2008-01-20",
  //   title: "Breaking Bad",
  //   vote_average: 9.5,
  //   created_at: "2025-09-17T14:00:00.000Z",
  //   updated_at: "2025-09-17T14:25:00.000Z",
  // },

  // // ── user ───────────────────────────────────────────
  // {
  //   id: 5,
  //   user_id: "a1b2c3d4-0002-0002-0002-000000000002",
  //   media_id: 238,
  //   type: "movie",
  //   season: 0,
  //   episode: 0,
  //   duration: 10500.0,
  //   last_position: 10500.0,
  //   completed: true,
  //   adult: false,
  //   backdrop_path: "/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg",
  //   poster_path: "/3bhkrj58Vtu7enYsLMdL73riFse.jpg",
  //   release_date: "1972-03-24",
  //   title: "The Godfather",
  //   vote_average: 9.2,
  //   created_at: "2025-09-18T11:00:00.000Z",
  //   updated_at: "2025-09-18T13:55:00.000Z",
  // },
  // {
  //   id: 6,
  //   user_id: "a1b2c3d4-0002-0002-0002-000000000002",
  //   media_id: 1399,
  //   type: "tv",
  //   season: 1,
  //   episode: 1,
  //   duration: 3720.0,
  //   last_position: 3720.0,
  //   completed: true,
  //   adult: false,
  //   backdrop_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg",
  //   poster_path: "/u3bZgnGQ9T01sKnFLRpnxXRrFT2.jpg",
  //   release_date: "2011-04-17",
  //   title: "Game of Thrones",
  //   vote_average: 8.4,
  //   created_at: "2025-09-18T13:00:00.000Z",
  //   updated_at: "2025-09-18T14:02:00.000Z",
  // },
  // {
  //   id: 7,
  //   user_id: "a1b2c3d4-0002-0002-0002-000000000002",
  //   media_id: 1399,
  //   type: "tv",
  //   season: 1,
  //   episode: 2,
  //   duration: 3300.0,
  //   last_position: 3300.0,
  //   completed: true,
  //   adult: false,
  //   backdrop_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg",
  //   poster_path: "/u3bZgnGQ9T01sKnFLRpnxXRrFT2.jpg",
  //   release_date: "2011-04-17",
  //   title: "Game of Thrones",
  //   vote_average: 8.4,
  //   created_at: "2025-09-18T14:30:00.000Z",
  //   updated_at: "2025-09-18T15:25:00.000Z",
  // },
  // {
  //   id: 8,
  //   user_id: "a1b2c3d4-0002-0002-0002-000000000002",
  //   media_id: 603,
  //   type: "movie",
  //   season: 0,
  //   episode: 0,
  //   duration: 8160.0,
  //   last_position: 3000.0,
  //   completed: false,
  //   adult: false,
  //   backdrop_path: "/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg",
  //   poster_path: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
  //   release_date: "1999-03-31",
  //   title: "The Matrix",
  //   vote_average: 8.7,
  //   created_at: "2025-09-19T14:00:00.000Z",
  //   updated_at: "2025-09-19T14:50:00.000Z",
  // },

  // // ── user ───────────────────────────────────────────
  // {
  //   id: 9,
  //   user_id: "a1b2c3d4-0003-0003-0003-000000000003",
  //   media_id: 120,
  //   type: "movie",
  //   season: 0,
  //   episode: 0,
  //   duration: 11160.0,
  //   last_position: 11160.0,
  //   completed: true,
  //   adult: false,
  //   backdrop_path: "/pIgZio2HSS6CkLIqnSBObiWRNEV.jpg",
  //   poster_path: "/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
  //   release_date: "2001-12-19",
  //   title: "The Lord of the Rings",
  //   vote_average: 8.9,
  //   created_at: "2025-09-20T08:00:00.000Z",
  //   updated_at: "2025-09-20T11:06:00.000Z",
  // },
  // {
  //   id: 10,
  //   user_id: "a1b2c3d4-0003-0003-0003-000000000003",
  //   media_id: 1668,
  //   type: "tv",
  //   season: 1,
  //   episode: 1,
  //   duration: 1320.0,
  //   last_position: 1320.0,
  //   completed: true,
  //   adult: false,
  //   backdrop_path: "/b4payKMrCdJiRivMBlMBpLKFOhD.jpg",
  //   poster_path: "/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",
  //   release_date: "2001-09-22",
  //   title: "Friends",
  //   vote_average: 8.9,
  //   created_at: "2025-09-20T12:00:00.000Z",
  //   updated_at: "2025-09-20T12:22:00.000Z",
  // },
  // {
  //   id: 11,
  //   user_id: "a1b2c3d4-0003-0003-0003-000000000003",
  //   media_id: 278,
  //   type: "movie",
  //   season: 0,
  //   episode: 0,
  //   duration: 8520.0,
  //   last_position: 2100.0,
  //   completed: false,
  //   adult: false,
  //   backdrop_path: "/j9XKiZrVeViAixVRzCta7h1VU9W.jpg",
  //   poster_path: "/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
  //   release_date: "1994-09-23",
  //   title: "The Shawshank Redemption",
  //   vote_average: 9.3,
  //   created_at: "2025-09-21T12:00:00.000Z",
  //   updated_at: "2025-09-21T12:35:00.000Z",
  // },
];

const DUMMY_WATCHLIST = [
  // // ── user ──────────────────────────────────────────
  {
    user_id: "",
    id: 0,
    type: "",
    adult: false,
    backdrop_path: "",
    poster_path: "",
    release_date: "",
    title: "",
    vote_average: 0,
    created_at: "",
  },
  // {
  //   user_id: "a1b2c3d4-0001-0001-0001-000000000001",
  //   id: 680,
  //   type: "movie",
  //   adult: false,
  //   backdrop_path: "/6X7Tqa2EoPMjIABEcSMEMhbU2b.jpg",
  //   poster_path: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
  //   release_date: "1994-09-23",
  //   title: "Pulp Fiction",
  //   vote_average: 8.5,
  //   created_at: "2025-09-16T14:00:00.000Z",
  // },
  // {
  //   user_id: "a1b2c3d4-0001-0001-0001-000000000001",
  //   id: 1396,
  //   type: "tv",
  //   adult: false,
  //   backdrop_path: "/eSzpy96DwBujGFj0xMbXBcGcfxX.jpg",
  //   poster_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
  //   release_date: "2008-01-20",
  //   title: "Breaking Bad",
  //   vote_average: 9.5,
  //   created_at: "2025-09-17T12:30:00.000Z",
  // },

  // // ── user ───────────────────────────────────────────
  // {
  //   user_id: "a1b2c3d4-0002-0002-0002-000000000002",
  //   id: 238,
  //   type: "movie",
  //   adult: false,
  //   backdrop_path: "/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg",
  //   poster_path: "/3bhkrj58Vtu7enYsLMdL73riFse.jpg",
  //   release_date: "1972-03-24",
  //   title: "The Godfather",
  //   vote_average: 9.2,
  //   created_at: "2025-09-18T11:00:00.000Z",
  // },
  // {
  //   user_id: "a1b2c3d4-0002-0002-0002-000000000002",
  //   id: 1399,
  //   type: "tv",
  //   adult: false,
  //   backdrop_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg",
  //   poster_path: "/u3bZgnGQ9T01sKnFLRpnxXRrFT2.jpg",
  //   release_date: "2011-04-17",
  //   title: "Game of Thrones",
  //   vote_average: 8.4,
  //   created_at: "2025-09-18T13:00:00.000Z",
  // },
  // {
  //   user_id: "a1b2c3d4-0002-0002-0002-000000000002",
  //   id: 603,
  //   type: "movie",
  //   adult: false,
  //   backdrop_path: "/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg",
  //   poster_path: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
  //   release_date: "1999-03-31",
  //   title: "The Matrix",
  //   vote_average: 8.7,
  //   created_at: "2025-09-19T14:00:00.000Z",
  // },

  // // ── user ───────────────────────────────────────────
  // {
  //   user_id: "a1b2c3d4-0003-0003-0003-000000000003",
  //   id: 120,
  //   type: "movie",
  //   adult: false,
  //   backdrop_path: "/pIgZio2HSS6CkLIqnSBObiWRNEV.jpg",
  //   poster_path: "/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
  //   release_date: "2001-12-19",
  //   title: "The Lord of the Rings",
  //   vote_average: 8.9,
  //   created_at: "2025-09-20T08:00:00.000Z",
  // },
  // {
  //   user_id: "a1b2c3d4-0003-0003-0003-000000000003",
  //   id: 1668,
  //   type: "tv",
  //   adult: false,
  //   backdrop_path: "/b4payKMrCdJiRivMBlMBpLKFOhD.jpg",
  //   poster_path: "/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",
  //   release_date: "2001-09-22",
  //   title: "Friends",
  //   vote_average: 8.9,
  //   created_at: "2025-09-20T12:00:00.000Z",
  // },
  // {
  //   user_id: "a1b2c3d4-0003-0003-0003-000000000003",
  //   id: 278,
  //   type: "movie",
  //   adult: false,
  //   backdrop_path: "/j9XKiZrVeViAixVRzCta7h1VU9W.jpg",
  //   poster_path: "/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
  //   release_date: "1994-09-23",
  //   title: "The Shawshank Redemption",
  //   vote_average: 9.3,
  //   created_at: "2025-09-21T12:00:00.000Z",
  // },
];

// ─── Query Builder ────────────────────────────────────────────
// Meniru interface Supabase: .from().select().eq().single()

type Row = Record<string, unknown>;

class MockQueryBuilder {
  private _table: string;
  private _filters: Record<string, unknown> = {};
  private _operation: "select" | "insert" | "update" | "upsert" | "delete" = "select";
  private _payload: Row | null = null;
  private _isSingle = false;
  private _selectCols = "*";

  constructor(table: string) {
    this._table = table;
  }

  select(cols = "*") {
    this._selectCols = cols;
    this._operation = "select";
    return this;
  }

  insert(payload: Row) {
    this._operation = "insert";
    this._payload = payload;
    return this;
  }

  update(payload: Row) {
    this._operation = "update";
    this._payload = payload;
    return this;
  }

  upsert(payload: Row, _opts?: unknown) {
    this._operation = "upsert";
    this._payload = payload;
    return this;
  }

  delete() {
    this._operation = "delete";
    return this;
  }

  eq(col: string, val: unknown) {
    this._filters[col] = val;
    return this;
  }

  neq(col: string, _val: unknown) {
    // abaikan filter neq untuk mock
    return this;
  }

  order(_col: string, _opts?: unknown) {
    return this;
  }

  limit(_n: number) {
    return this;
  }

  range(_from: number, _to: number) {
    return this;
  }

  single() {
    this._isSingle = true;
    return this;
  }

  maybeSingle() {
    this._isSingle = true;
    return this;
  }

  // Bisa di-await langsung
  then(
    resolve: (v: { data: unknown; error: null }) => void,
    _reject?: (e: unknown) => void
  ) {
    resolve(this._execute());
  }

  private _execute(): { data: unknown; error: null } {
    const result = this._run();
    return { data: result, error: null };
  }

  private _run(): unknown {
    const t = this._table;
    const f = this._filters;

    // ── profiles ──────────────────────────────────────────────
    if (t === "profiles") {
      if (this._operation === "select") {
        const rows = DUMMY_PROFILES.filter((p) =>
          Object.entries(f).every(([k, v]) => (p as Row)[k] === v)
        );
        return this._isSingle ? (rows[0] ?? null) : rows;
      }
      return this._isSingle ? (DUMMY_PROFILES[0] ?? null) : DUMMY_PROFILES;
    }

    // ── histories ─────────────────────────────────────────────
    if (t === "histories") {
      if (this._operation === "select") {
        const rows = DUMMY_HISTORIES.filter((h) =>
          Object.entries(f).every(([k, v]) => (h as Row)[k] === v)
        ).sort(
          (a, b) =>
            new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        );
        return this._isSingle ? (rows[0] ?? null) : rows;
      }
      if (["insert", "upsert", "update"].includes(this._operation)) {
        return this._isSingle ? (this._payload ?? DUMMY_HISTORIES[0]) : [this._payload];
      }
      return this._isSingle ? null : [];
    }

    // ── watchlist ─────────────────────────────────────────────
    if (t === "watchlist") {
      if (this._operation === "select") {
        const rows = DUMMY_WATCHLIST.filter((w) =>
          Object.entries(f).every(([k, v]) => (w as Row)[k] === v)
        ).sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        return this._isSingle ? (rows[0] ?? null) : rows;
      }
      if (["insert", "upsert"].includes(this._operation)) {
        return this._isSingle ? (this._payload ?? DUMMY_WATCHLIST[0]) : [this._payload];
      }
      return this._isSingle ? null : [];
    }

    return this._isSingle ? null : [];
  }
}

// ─── Mock Auth ────────────────────────────────────────────────

const mockAuth = {
  getSession: async () => ({ data: { session: DUMMY_SESSION }, error: null }),
  getUser: async () => ({ data: { user: DUMMY_SESSION.user }, error: null }),
  signOut: async () => ({ error: null }),
  signInWithPassword: async () => ({
    data: { user: DUMMY_SESSION.user, session: DUMMY_SESSION },
    error: null,
  }),
  signUp: async () => ({
    data: { user: DUMMY_SESSION.user, session: DUMMY_SESSION },
    error: null,
  }),
  onAuthStateChange: (cb: (event: string, session: unknown) => void) => {
    setTimeout(() => cb("SIGNED_IN", DUMMY_SESSION), 0);
    return { data: { subscription: { unsubscribe: () => {} } } };
  },
  updateUser: async () => ({
    data: { user: DUMMY_SESSION.user },
    error: null,
  }),
};

// ─── Factory ──────────────────────────────────────────────────

export function createMockSupabaseClient() {
  return {
    auth: mockAuth,
    from(table: string) {
      return new MockQueryBuilder(table);
    },
  };
}