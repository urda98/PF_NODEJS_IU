import { ProductModel } from '../models/product.model.js';

export const ProductService = {
  async getAllProducts() {
    try {
      return await ProductModel.findAll();
    } catch (error) {
      const err = new Error('No se pudo obtener los productos del servicio de datos');
      err.statusCode = 500;
      err.error = 'Error del servicio externo';
      throw err;
    }
  },

  async getProductById(id) {
    if (!id) {
      const err = new Error('El ID del producto es requerido');
      err.statusCode = 400;
      err.error = 'Solicitud incorrecta';
      throw err;
    }

    try {
      const product = await ProductModel.findById(id);

      if (!product) {
        const err = new Error(`Producto con ID ${id} no encontrado`);
        err.statusCode = 404;
        err.error = 'No encontrado';
        throw err;
      }

      return product;
    } catch (error) {
      if (error.statusCode) throw error;

      const err = new Error('No se pudo obtener el producto del servicio de datos');
      err.statusCode = 500;
      err.error = 'Error del servicio externo';
      throw err;
    }
  },

  async createProduct(productData) {
    const { name, price, description, stock } = productData;

    if (!name || price === undefined || !description || stock === undefined) {
      const err = new Error(
        'Los campos name, price, description y stock son requeridos'
      );
      err.statusCode = 400;
      err.error = 'Solicitud incorrecta';
      throw err;
    }

    if (typeof price !== 'number' || price < 0) {
      const err = new Error('El precio debe ser un número mayor o igual a 0');
      err.statusCode = 400;
      err.error = 'Solicitud incorrecta';
      throw err;
    }

    if (typeof stock !== 'number' || stock < 0) {
      const err = new Error('El stock debe ser un número mayor o igual a 0');
      err.statusCode = 400;
      err.error = 'Solicitud incorrecta';
      throw err;
    }

    try {
      return await ProductModel.create({
        name,
        price,
        description,
        stock,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      const err = new Error('No se pudo crear el producto en el servicio de datos');
      err.statusCode = 500;
      err.error = 'Error del servicio externo';
      throw err;
    }
  },

  async updateProduct(id, productData) {
    if (!id) {
      const err = new Error('El ID del producto es requerido');
      err.statusCode = 400;
      err.error = 'Solicitud incorrecta';
      throw err;
    }

    const { name, price, description, stock } = productData;

    if (!name || price === undefined || !description || stock === undefined) {
      const err = new Error(
        'Los campos name, price, description y stock son requeridos'
      );
      err.statusCode = 400;
      err.error = 'Solicitud incorrecta';
      throw err;
    }

    if (typeof price !== 'number' || price < 0) {
      const err = new Error('El precio debe ser un número mayor o igual a 0');
      err.statusCode = 400;
      err.error = 'Solicitud incorrecta';
      throw err;
    }

    if (typeof stock !== 'number' || stock < 0) {
      const err = new Error('El stock debe ser un número mayor o igual a 0');
      err.statusCode = 400;
      err.error = 'Solicitud incorrecta';
      throw err;
    }

    try {
      const product = await ProductModel.updateById(id, {
        name,
        price,
        description,
        stock,
        updatedAt: new Date().toISOString(),
      });

      if (!product) {
        const err = new Error(`Producto con ID ${id} no encontrado`);
        err.statusCode = 404;
        err.error = 'No encontrado';
        throw err;
      }

      return product;
    } catch (error) {
      if (error.statusCode) throw error;

      const err = new Error('No se pudo actualizar el producto en el servicio de datos');
      err.statusCode = 500;
      err.error = 'Error del servicio externo';
      throw err;
    }
  },

  async deleteProduct(id) {
    if (!id) {
      const err = new Error('El ID del producto es requerido');
      err.statusCode = 400;
      err.error = 'Solicitud incorrecta';
      throw err;
    }

    try {
      const deleted = await ProductModel.deleteById(id);

      if (!deleted) {
        const err = new Error(`Producto con ID ${id} no encontrado`);
        err.statusCode = 404;
        err.error = 'No encontrado';
        throw err;
      }

      return { message: 'Producto eliminado correctamente', id };
    } catch (error) {
      if (error.statusCode) throw error;

      const err = new Error('No se pudo eliminar el producto del servicio de datos');
      err.statusCode = 500;
      err.error = 'Error del servicio externo';
      throw err;
    }
  },
};
