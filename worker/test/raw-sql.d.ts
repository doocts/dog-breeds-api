// Vite's `?raw` suffix imports a file's text.
declare module "*.sql?raw" {
  const sql: string;
  export default sql;
}
