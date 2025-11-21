import mysql from "mysql2/promise"

export async function GET() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.HOSTINGER_HOST,
      user: process.env.HOSTINGER_USER,
      password: process.env.HOSTINGER_PASSWORD,
      database: process.env.HOSTINGER_DATABASE,
      port: 3306,
    })

    const [messages] = await connection.execute("SELECT * FROM contact_messages ORDER BY created_at DESC")

    await connection.end()

    return Response.json({ success: true, data: messages })
  } catch (error: any) {
    console.error("[v0] Erreur lors de la récupération des messages:", error.message)
    return Response.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 },
    )
  }
}
