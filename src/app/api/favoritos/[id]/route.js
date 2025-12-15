import database from "@/database/database";

export async function DELETE(request, context) {
  try {
    const params = await context.params; // ✅ AGORA SIM
    const { id } = params;

    const result = await database.query(
      "DELETE FROM favoritos WHERE id = $1 RETURNING id",
      [id]
    );

    if (result.rowCount === 0) {
      return Response.json(
        { sucesso: false, msg: "Favorito não encontrado" },
        { status: 404 }
      );
    }

    return Response.json({ sucesso: true });

  } catch (error) {
    console.error("Erro ao remover favorito:", error);
    return Response.json(
      { sucesso: false, error: "Erro ao remover favorito" },
      { status: 500 }
    );
  }
}
