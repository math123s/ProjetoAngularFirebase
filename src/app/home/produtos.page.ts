import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';

import { title } from 'process';
import { IProduto } from './produtos.interface';

export const CELULARES: IProduto[] = [
  { codigo: 1, marca: 'Samsung', preco: 4999.90, lote: 10 },
  { codigo: 2, marca: 'Apple', preco: 6999.90, lote: 8 },
  { codigo: 3, marca: 'Motorola', preco: 1799.90, lote: 15 },
  { codigo: 4, marca: 'Xiaomi', preco: 2199.90, lote: 12 },
  { codigo: 5, marca: 'Sony', preco: 3199.90, lote: 6 },
  { codigo: 6, marca: 'Google', preco: 4399.90, lote: 7 }
];

export const FONES: IProduto[] = [
  { codigo: 101, marca: 'Apple (AirPods)', preco: 1599.90, lote: 10 },
  { codigo: 102, marca: 'Samsung (Galaxy Buds)', preco: 999.90, lote: 12 },
  { codigo: 103, marca: 'Sony (WF-1000XM5)', preco: 1999.90, lote: 8 },
  { codigo: 104, marca: 'JBL (Tune 130NC)', preco: 499.90, lote: 17 },
  { codigo: 105, marca: 'Xiaomi (Redmi Buds 4)', preco: 229.90, lote: 20 },
  { codigo: 106, marca: 'Anker (Soundcore)', preco: 299.90, lote: 14 }
];

@Component({
  selector: 'app-produtos',
  templateUrl: 'produtos.page.html',
  styleUrls: ['produtos.page.scss'],
})
export class ProdutosPage {
  produtos: IProduto[] = CELULARES;
  fones: IProduto[] = FONES;
}

