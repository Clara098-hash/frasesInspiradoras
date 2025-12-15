import { Pool } from "pg";

const url = "postgresql://neondb_owner:npg_smzieI9QTrl7@ep-ancient-bonus-achm1i4c-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require";

const database = new Pool({
  connectionString: url,
});

export default database;