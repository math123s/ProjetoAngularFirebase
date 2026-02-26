import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  /*Caixa de Objetos */
  lista_compras: any = [
    {nome: "Fígado", preco: 26.0, marca: "Friboi",promocao: true, }, 
    {nome: "chocolate", preco: 2.50, marca: "Laka",promocao: true, }, 
    {nome: "Coca-cola", preco: 10.00, marca: "coca-cola",promocao: false, }, 
    {nome: "askov", preco:  15.80, marca: "askov",promocao: false, } 
  ]; 

}
