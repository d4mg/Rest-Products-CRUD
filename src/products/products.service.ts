import { Injectable, NotFoundException, Delete } from '@nestjs/common';
import {v4 as UuidV4} from 'uuid';


import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {

  private products: Product[] = [];

  create(createProductDto: CreateProductDto) {
    
    const { name, description, price } = createProductDto;

    const newProduct = new Product(
      UuidV4(),
      name,
      description,
      price,
    ); 
    this.products.push(newProduct);
    return newProduct;

  }

  findAll() {
    return this.products;
  }

  findOne(id: string): Product {
    const product = this.products.find( product => product.id === id );

    // si no se encuentra el producto
    if (!product){
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    //  si se encuentra regresamos el producto
    return product;
  }

  update(id: string, updateProductDto: UpdateProductDto) {
  
    const {id:_, name, description, price} = updateProductDto;

    const product = this.findOne(id);
    // Actualización del producto
    product.updateWith({name, description, price});
    // regresamos el producto actualizado
    return product;

  }

  remove(id: string): Product {
    // validar si existe o no el producto
    const product = this.findOne(id);
    // eliminar producto de nuestro array
    this.products = this.products.filter(product => product.id !== id);
    return product;

  }
}
