const fs = require('fs').promises
const path = require('path')
const productsFile = path.join(__dirname, 'data/full-products.json')


async function list (options = {}) {
  const { offset = 0, limit = 25 } = options
  const data = await fs.readFile(productsFile)

  return JSON.parse(data).slice(offset, offset + limit) // Slice the products
}

async function get (id) {
  const products = JSON.parse(await fs.readFile(productsFile))

  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i]
    }
  }
  return null;
}

  async function update (id, data) {
  console.log(`Updating product ${id} with`, data)  // logs to server console
  return { id, ...data }
}

async function remove (id) {
  console.log(`Deleting product ${id}`)   // logs to server console
  return true
}

module.exports = {
  list,
  get,
  update,
  remove
}