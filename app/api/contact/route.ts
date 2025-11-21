import mysql from "mysql2/promise"

export async function POST(request: Request) {
  try {
    console.log("[v0] Création de la connexion MySQL pour contact...")

    const connection = await mysql.createConnection({
      host: process.env.HOSTINGER_HOST,
      user: process.env.HOSTINGER_USER,
      password: process.env.HOSTINGER_PASSWORD,
      database: process.env.HOSTINGER_DATABASE,
      port: 3306,
    })

    console.log("[v0] Connexion établie")

    const body = await request.json()
    const { name, email, subject, message } = body

    if (!name || !email || !subject || !message) {
      return Response.json({ success: false, error: "Champs requis manquants" }, { status: 400 })
    }

    const query = `
      INSERT INTO contact_messages (name, email, subject, message)
      VALUES (?, ?, ?, ?)
    `

    const [result] = await connection.execute(query, [name, email, subject, message])

    console.log("[v0] Message de contact inséré avec succès")

    await connection.end()

    return Response.json({
      success: true,
      message: "Message enregistré avec succès",
      id: (result as any).insertId,
    })
  } catch (error: any) {
    console.error("[v0] Erreur complète:", error.message)
    return Response.json(
      {
        success: false,
        error: error.message,
        details: "Erreur lors de l'insertion du message",
      },
      { status: 500 },
    )
  }
}
