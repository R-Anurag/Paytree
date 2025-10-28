export async function getUserLinks(userId: string) {
  // Mock implementation - in production, fetch from database
  const mockLinks = {
    user1: [
      { id: "1", title: "Portfolio", url: "https://example.com", clicks: 234 },
      { id: "2", title: "GitHub", url: "https://github.com", clicks: 156 },
    ],
    user2: [{ id: "3", title: "Twitter", url: "https://twitter.com", clicks: 89 }],
  }
  return mockLinks[userId as keyof typeof mockLinks] || []
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")

  if (!userId) {
    return Response.json({ error: "userId is required" }, { status: 400 })
  }

  const links = await getUserLinks(userId)
  return Response.json({ links })
}
