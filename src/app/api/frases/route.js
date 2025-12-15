import database from "@/database/database";

export async function GET(request) {
  try {
    // Extrair a categoria da query string
    const url = new URL(request.url);
    const categoria = url.searchParams.get("categoria");

    let sql = `SELECT * FROM frases`;
    const params = [];

    // Se uma categoria específica for passada, filtra as frases pela categoria
    if (categoria && categoria !== "Todas") {
      sql += ` WHERE categoria = $1`;
      params.push(categoria);
    }

    sql += ` ORDER BY RANDOM() LIMIT 1;`;

    // Executa a consulta
    const result = await database.query(sql, params);

    // Retorna a frase encontrada ou null se não houver
    return Response.json({ frase: result.rows[0] || null });

  } catch (error) {
    console.error("Erro ao buscar frase:", error);
    return Response.json({ error: "Erro ao buscar frase" }, { status: 500 });
  }
}
