import database from "@/database/database";

export async function GET() {
  try {
    const sql = `
      SELECT 
        f.id AS favorito_id,
        f.frase_id,
        fr.frase,
        fr.autor,
        fr.categoria
      FROM favoritos f
      JOIN frases fr ON fr.id = f.frase_id
      ORDER BY f.favoritado_em DESC;
    `;

    const response = await database.query(sql);

    return Response.json({
      favoritos: response.rows,
    });

  } catch (error) {
    console.error("ERRO API /favoritos:", error);

    return new Response(
      JSON.stringify({ error: "Erro ao carregar favoritos" }),
      { status: 500 }
    );
  }
}
