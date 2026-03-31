import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProdutoService {
  
  constructor( private http:HttpClient ){

  }

  // metodo que busca toos os produtos
  public buscarProdutos(){
    const url = 'https://fakestoreapi.com/products';
   return this.http.get(url);
  }

}
