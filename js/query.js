// A fresh, disposable SQLite database for each exercise.
self.onmessage = async ({ data: { rows, sql } }) => {
  try {
    importScripts("https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/sql-asm.js");
    const SQL = await initSqlJs(),
      db = new SQL.Database();
    db.run(
      "CREATE TABLE hotel(semana INTEGER,dia INTEGER,quartos INTEGER,diaria INTEGER,receita INTEGER)",
    );
    rows.forEach((row) =>
      db.run("INSERT INTO hotel VALUES (?,?,?,?,?)", Object.values(row)),
    );
    db.run("PRAGMA query_only=ON");
    if (
      !/^select\s/i.test(sql) ||
      /;|--|\/\*|\b(randomblob|zeroblob|printf|format|load_extension|with)\b/i.test(
        sql,
      )
    )
      throw Error("SELECT only");
    const result = db.exec("SELECT * FROM (" + sql + ") LIMIT 50")[0];
    postMessage(result || { columns: [], values: [] });
    db.close();
  } catch (e) {
    postMessage({ error: String(e.message).slice(0, 160) });
  }
};
