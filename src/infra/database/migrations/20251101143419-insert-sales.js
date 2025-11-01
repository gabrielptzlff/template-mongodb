module.exports = {
  /**
   * @param db {import('mongodb').Db}
   * @returns {Promise<void>}
   */
  async up(db) {
    const vendas = [
      {
        nome: 'João',
        clienteVip: 1,
        email: 'joao@email.com',
        telefone: ['9999-1111', '8888-1111'],
      },
      {
        nome: 'Marcos',
        clienteVip: 0,
        telefone: ['9999-2222'],
      },
      {
        nome: 'Maria',
        clienteVip: 1,
        email: 'maria@email.com',
        telefone: ['9999-3333', '8888-3333', '9988-3000'],
      },
    ];

    await db.collection('vendas').insertMany(vendas);
  },

  /**
   * @param db {import('mongodb').Db}
   * @returns {Promise<void>}
   */
  async down(db) {
    await db.collection('vendas').deleteMany({
      nome: { $in: ['João', 'Marcos', 'Maria'] },
    });
  },
};
