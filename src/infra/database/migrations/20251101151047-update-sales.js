module.exports = {
  /**
   * @param db {import('mongodb').Db}
   * @returns {Promise<void>}
   */
  async up(db) {
    await db.collection('vendas').bulkWrite([
      {
        updateOne: {
          filter: { nome: 'João' },
          update: { $set: { compras: { nomeDoProduto: 'notebook', preco: 5000, quantidade: 1 } } }
        }
      },
      {
        updateOne: {
          filter: { nome: 'Marcos' },
          update: { $set: { 
            compras: [
              { nomeDoProduto: 'Caderno', preco: 20, quantidade: 1 },
              { nomeDoProduto: 'Caneta', preco: 2, quantidade: 2 }
            ]}
          }
        }
      },
      {
        updateOne: {
          filter: { nome: 'Maria' },
          update: { $set: { 
            compras: [
              { nomeDoProduto: 'Tablet', preco: 2500, quantidade: 1 },
              { nomeDoProduto: 'Capa para tablet', preco: 50, quantidade: 1 }
            ]}
          }
        }
      }
    ]);
  },

  /**
   * @param db {import('mongodb').Db}
   * @returns {Promise<void>}
   */
  async down(db) {
    await db.collection('vendas').updateMany(
      { nome: { $in: ['João', 'Marcos', 'Maria'] }},
      { $unset: { compras: {} }}
    );
  },
};
