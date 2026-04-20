import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({
  args: { role: v.optional(v.string()), status: v.optional(v.string()) },
  handler: async (ctx, args) => {
    let users = await ctx.db.query("users").take(100);
    if (args.role) {
      users = users.filter((u) => u.role === args.role);
    }
    if (args.status) {
      users = users.filter((u) => u.status === args.status);
    }
    return users;
  },
});

export const getById = query({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getByEmail = query({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    const users = await ctx.db.query("users").collect();
    return users.find((u) => u.email === args.email) || null;
  },
});

export const create = mutation({
  args: {
    email: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    phone: v.optional(v.string()),
    role: v.union(v.literal("super_admin"), v.literal("mca"), v.literal("advisor"), v.literal("client")),
    status: v.union(v.literal("active"), v.literal("inactive")),
    password: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("users", {
      ...args,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("users"),
    email: v.optional(v.string()),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    phone: v.optional(v.string()),
    status: v.optional(v.union(v.literal("active"), v.literal("inactive"))),
    profileImage: v.optional(v.string()),
    bio: v.optional(v.string()),
    country: v.optional(v.string()),
    city: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, {
      ...updates,
      updatedAt: Date.now(),
    });
    return await ctx.db.get(id);
  },
});

export const remove = mutation({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    // Cancel all bookings for this user
    const userBookings = await ctx.db.query("bookings").collect();
    const bookingsToCancel = userBookings.filter((b) => b.userId === args.id);
    for (const booking of bookingsToCancel) {
      await ctx.db.patch(booking._id, { status: "cancelled", updatedAt: Date.now() });
    }
    // Delete the user
    await ctx.db.delete(args.id);
  },
});

export const getAdvisors = query({
  handler: async (ctx) => {
    const users = await ctx.db.query("users").take(100);
    return users.filter((u) => u.role === "advisor");
  },
});

export const getTeamUnder = query({
  args: { advisorId: v.id("users") },
  handler: async (ctx, args) => {
    const teams = await ctx.db.query("advisorTeam").collect();
    return teams.filter((t) => t.advisorId === args.advisorId);
  },
});

// ===== PASSWORD HASHING (Web Crypto API — works in Convex runtime) =====
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const keyMaterial = await crypto.subtle.importKey(
    'raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']
  )
  const hashBuffer = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial, 256
  )
  const toBase64 = (buf: Uint8Array) => btoa(String.fromCharCode(...buf))
  return `pbkdf2:${toBase64(salt)}:${toBase64(new Uint8Array(hashBuffer))}`
}

async function verifyPassword(password: string, stored: string): Promise<boolean> {
  if (!stored || !stored.startsWith('pbkdf2:')) {
    return password === stored
  }
  const parts = stored.split(':')
  if (parts.length !== 3) return password === stored
  const salt = Uint8Array.from(atob(parts[1]), c => c.charCodeAt(0))
  const encoder = new TextEncoder()
  const keyMaterial = await crypto.subtle.importKey(
    'raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']
  )
  const hashBuffer = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial, 256
  )
  const newHash = btoa(String.fromCharCode(...new Uint8Array(hashBuffer)))
  return newHash === parts[2]
}

// ===== AUTHENTICATION FUNCTIONS =====
export const register = mutation({
  args: {
    email: v.string(),
    password: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    phone: v.optional(v.string()),
    role: v.optional(v.string()),
    status: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check if user already exists
    const users = await ctx.db.query("users").collect();
    const existingUser = users.find((u) => u.email === args.email);
    
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    // Create new user with role "client"
    const hashed = await hashPassword(args.password)
    const userId = await ctx.db.insert("users", {
      email: args.email,
      password: hashed,
      firstName: args.firstName,
      lastName: args.lastName,
      phone: args.phone,
      role: (args.role as "super_admin" | "mca" | "advisor" | "client") ?? "client",
      status: (args.status as "active" | "inactive") ?? "active",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Get the created user
    const user = await ctx.db.get(userId);

    return {
      _id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    };
  },
});

export const login = mutation({
  args: {
    email: v.string(),
    password: v.string(),
  },
  handler: async (ctx, args) => {
    const users = await ctx.db.query("users").collect();
    const user = users.find((u) => u.email === args.email);

    if (!user) {
      throw new Error("User not found");
    }

    const passwordMatch = await verifyPassword(args.password, user.password || '')
    if (!passwordMatch) {
      throw new Error("Invalid password");
    }

    if (user.status !== "active") {
      throw new Error("User account is inactive");
    }

    return {
      _id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    };
  },
});

export const changePassword = mutation({
  args: {
    userId: v.id("users"),
    currentPassword: v.string(),
    newPassword: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId)
    if (!user) throw new Error("User not found")
    const ok = await verifyPassword(args.currentPassword, user.password || '')
    if (!ok) throw new Error("Current password is incorrect")
    const hashed = await hashPassword(args.newPassword)
    await ctx.db.patch(args.userId, { password: hashed, updatedAt: Date.now() })
    return { success: true }
  },
})

export const rehashPlainPasswords = mutation({
  args: {},
  handler: async (ctx) => {
    const users = await ctx.db.query("users").collect()
    let count = 0
    for (const user of users) {
      if (user.password && !user.password.startsWith('pbkdf2:')) {
        const hashed = await hashPassword(user.password)
        await ctx.db.patch(user._id, { password: hashed, updatedAt: Date.now() })
        count++
      }
    }
    return { rehashed: count }
  },
})

export const getCurrentUser = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId);
    if (!user) {
      throw new Error("User not found");
    }
    return {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      status: user.status,
    };
  },
});
