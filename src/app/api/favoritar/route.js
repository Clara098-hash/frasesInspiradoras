// import database from "@/database/database";

// export async function POST(request) {
//   try {
//     const { frase_id } = await request.json();

//     if (!frase_id) {
//       return Response.json({ error: "frase_id é obrigatório" }, { status: 400 });
//     }

//     const sql = `
//       INSERT INTO favoritos (frase_id)
//       VALUES ($1)
//       RETURNING id, frase_id, favoritado_em;
//     `;

//     const result = await database.query(sql, [frase_id]);

//     return Response.json({ sucesso: true, favorito: result.rows[0] });
//   } catch (error) {
//     console.error("Erro ao favoritar:", error);
//     return Response.json({ error: "Erro ao favoritar" }, { status: 500 });
//   }
// }


import database from "@/database/database";

export async function POST(request) {
  try {
    const { frase_id } = await request.json();

    if (!frase_id) {
      return Response.json(
        { error: "frase_id é obrigatório" },
        { status: 400 }
      );
    }

    // 1️⃣ Verificar se já existe a frase nos favoritos
    const checkSql = `
      SELECT id 
      FROM favoritos 
      WHERE frase_id = $1
      LIMIT 1;
    `;

    const check = await database.query(checkSql, [frase_id]);

    if (check.rows.length > 0) {
      return Response.json({
        sucesso: false,
        jaExiste: true,
        msg: "Esta frase já está nos favoritos!"
      });
    }

    // 2️⃣ Inserir FAVORITO somente se não existir
    const insertSql = `
      INSERT INTO favoritos (frase_id)
      VALUES ($1)
      RETURNING id, frase_id, favoritado_em;
    `;

    const result = await database.query(insertSql, [frase_id]);

    return Response.json({
      sucesso: true,
      favorito: result.rows[0]
    });

  } catch (error) {
    console.error("Erro ao favoritar:", error);
    return Response.json(
      { error: "Erro ao favoritar" },
      { status: 500 }
    );
  }
}
