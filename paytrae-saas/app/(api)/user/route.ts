export async function getUser(userId: string) {
  // Mock implementation - in production, fetch from database
  const mockUsers = {
    user1: {
      id: "user1",
      email: "demo@paytrae.com",
      name: "Demo User",
      username: "johndoe",
    },
    user2: {
      id: "user2",
      email: "creator@paytrae.com",
      name: "Creator",
      username: "sarahsmith",
    },
  }
  return mockUsers[userId as keyof typeof mockUsers] || null
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")

  if (!userId) {
    return Response.json({ error: "userId is required" }, { status: 400 })
  }

  const user = await getUser(userId)
  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 })
  }

  return Response.json({ user })
}
