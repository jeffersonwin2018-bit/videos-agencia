// El código que aparece en el video (JS). La línea 6 concatena el id en la consulta: inyección SQL.
export const CODE = [
  'function cobrar(pedido) {',
  '  let total = 0;',
  '  for (const item of pedido.items) {',
  '    total += item.precio * item.cant;',
  '  }',
  '  const sql = "SELECT * FROM pagos',
  '    WHERE id=" + pedido.id;',
  '  db.query(sql);',
  '  return total;',
  '}',
];
export const BUG_LINE = 6;
// Explicación línea por línea (escena "explícalo")
export const EXPLAIN: {line: number; text: string}[] = [
  {line: 0, text: 'recibe un pedido'},
  {line: 2, text: 'recorre cada producto'},
  {line: 3, text: 'suma precio × cantidad'},
  {line: 8, text: 'devuelve el total'},
];
export const LINE_Y = (i: number) => 12.3 - i * 1.06;
export const LINE_X0 = -5.1;
export const LINE_H = 0.56;
