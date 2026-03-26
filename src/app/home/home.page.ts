import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';

import { title } from 'process';
import { ILivro } from '../acervo.interface';
import { IProduto } from './produtos.interface';
import { CELULARES, FONES } from './produtos.page';



@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
 
  livros: ILivro[] = [
    { 
      isbn: '123', 
      titulo: 'Uma breve historia do tempo', 
      categoria: [
        { nome: 'Cientifico'},
        { nome: 'Romance'},
        { nome: 'Terror'}
      ]
    },
    {
      isbn: '124',
      titulo: 'Mentes Brilhantes',
      categoria: [{ nome: 'Psicologia' }]
    },
    {
      isbn: '125',
      titulo: 'O Poder do Hábito',
      categoria: [{ nome: 'Auto ajuda' }]
    },
    {
      isbn: '126',
      titulo: 'Universo Infinito',
      categoria: [{ nome: 'Ciência' }]
    },
    {
      isbn: '127',
      titulo: 'Código da Mente',
      categoria: [{ nome: 'Neurociência' }]
    },
    {
      isbn: '128',
      titulo: 'A Jornada Interior',
      categoria: [{ nome: 'Auto ajuda' }]
    },
    {
      isbn: '129',
      titulo: 'Matéria Escura',
      categoria: [{ nome: 'Física' }]
    },
    {
      isbn: '130',
      titulo: 'O Cérebro Humano',
      categoria: [{ nome: 'Biologia' }]
    },
    {
      isbn: '131',
      titulo: 'Inteligência Emocional',
      categoria: [{ nome: 'Psicologia' }]
    },
    {
      isbn: '132',
      titulo: 'Pensamento Crítico',
      categoria: [{ nome: 'Educação' }]
    
    }

];  eletronicos: ILivro[] = [
      { isbn: 'E001', titulo: 'Smart TV 55"', categoria: [{ nome: 'TV' }, { nome: 'Electro' }] },
      { isbn: 'E002', titulo: 'Laptop Gamer', categoria: [{ nome: 'Computador' }, { nome: 'Gamer' }] },
      { isbn: 'E003', titulo: 'Console de videogame', categoria: [{ nome: 'Jogos' }, { nome: 'Entretenimento' }] },
      { isbn: 'E004', titulo: 'Caixa de som Bluetooth', categoria: [{ nome: 'Áudio' }, { nome: 'Wireless' }] },
      { isbn: 'E005', titulo: 'Relógio inteligente', categoria: [{ nome: 'Wearable' }, { nome: 'Smart' }] },
      { isbn: 'E006', titulo: 'Câmera mirrorless', categoria: [{ nome: 'Foto' }, { nome: 'Pro' }] },
      { isbn: 'E007', titulo: 'Projetor Full HD', categoria: [{ nome: 'Multimídia' }, { nome: 'Home Theater' }] },
      { isbn: 'E008', titulo: 'Tablet 10 polegadas', categoria: [{ nome: 'Tablet' }, { nome: 'Portátil' }] },
      { isbn: 'E009', titulo: 'Sistema de som 5.1', categoria: [{ nome: 'Home Theater' }, { nome: 'Áudio' }] },
      { isbn: 'E010', titulo: 'Drone com câmera', categoria: [{ nome: 'Aeronáutica' }, { nome: 'Foto' }] },
      { isbn: 'E011', titulo: 'Notebook Ultrafino', categoria: [{ nome: 'Computador' }, { nome: 'Portátil' }] },
      { isbn: 'E012', titulo: 'Monitor 27" 4K', categoria: [{ nome: 'Monitor' }, { nome: '4K' }] },
      { isbn: 'E013', titulo: 'Aspirador robô', categoria: [{ nome: 'Casa' }, { nome: 'Automação' }] },
      { isbn: 'E014', titulo: 'Smart Lock', categoria: [{ nome: 'Segurança' }, { nome: 'Smart Home' }] },
      { isbn: 'E015', titulo: 'Impressora multifuncional', categoria: [{ nome: 'Periférico' }, { nome: 'Escritório' }] },
      { isbn: 'E016', titulo: 'Câmera de segurança IP', categoria: [{ nome: 'Segurança' }, { nome: 'Rede' }] },
      { isbn: 'E017', titulo: 'SSD 1TB NVMe', categoria: [{ nome: 'Armazenamento' }, { nome: 'PC' }] },
      { isbn: 'E018', titulo: 'Fonte de alimentação 750W', categoria: [{ nome: 'Hardware' }, { nome: 'PC' }] },
      { isbn: 'E019', titulo: 'Teclado mecânico', categoria: [{ nome: 'Periférico' }, { nome: 'Gamer' }] },
      { isbn: 'E020', titulo: 'Mouse sem fio', categoria: [{ nome: 'Periférico' }, { nome: 'Office' }] }
    ];
//   livros:  Livro = {
//     isbn: '123',
//     titulo: 'Cometa suicidio',
//     sinopse: 'livro de pisicanálise',
//     paginas: '200',
//     data_lançamento: '01/01/2000',
//     autor: [
//       {
//       nome: 'John Doe',   email: 'john.doe@example.com'
//     },
//   ],
//   categoria: [
//     { nome: 'Cientifíco'},
//     { nome: 'Auto ajuda'}
//   ],

//   editora : {
//     nome:'Paula leite', site: 'Saraiva.com.br'
//   }
    
//   }


// }

// livros: [
//   {
//     isbn: '123',
//     titulo: 'Cometa suicidio',
//     sinopse: 'livro de pisicanálise',
//     paginas: '200',
//     data_lançamento: '01/01/2000',
//     autor: [
//       { nome: 'John Doe', email: 'john.doe@example.com' },
//     ],
//     categoria: [
//       { nome: 'Cientifíco' },
//       { nome: 'Auto ajuda' },
//     ],
//     editora: {
//       nome: 'Paula leite',
//       site: 'Saraiva.com.br'
//     }
//   },

//   // +20 livros

//   {
//     isbn: '124',
//     titulo: 'Mentes Brilhantes',
//     sinopse: 'Exploração da mente humana',
//     paginas: '320',
//     data_lançamento: '12/03/2005',
//     autor: [{ nome: 'Ana Silva', email: 'ana@email.com' }],
//     categoria: [{ nome: 'Psicologia' }],
//     editora: { nome: 'Editora Alpha', site: 'alpha.com' }
//   },
//   {
//     isbn: '125',
//     titulo: 'O Poder do Hábito',
//     sinopse: 'Como hábitos moldam vidas',
//     paginas: '280',
//     data_lançamento: '22/06/2010',
//     autor: [{ nome: 'Carlos Souza', email: 'carlos@email.com' }],
//     categoria: [{ nome: 'Auto ajuda' }],
//     editora: { nome: 'Beta Books', site: 'beta.com' }
//   },
//   {
//     isbn: '126',
//     titulo: 'Universo Infinito',
//     sinopse: 'Segredos do cosmos',
//     paginas: '410',
//     data_lançamento: '05/09/2012',
//     autor: [{ nome: 'Marina Costa', email: 'marina@email.com' }],
//     categoria: [{ nome: 'Ciência' }],
//     editora: { nome: 'Cosmos Editora', site: 'cosmos.com' }
//   },
//   {
//     isbn: '127',
//     titulo: 'Código da Mente',
//     sinopse: 'Neurociência para iniciantes',
//     paginas: '290',
//     data_lançamento: '11/11/2015',
//     autor: [{ nome: 'Ricardo Lima', email: 'ricardo@email.com' }],
//     categoria: [{ nome: 'Neurociência' }],
//     editora: { nome: 'BrainBooks', site: 'brain.com' }
//   },
//   {
//     isbn: '128',
//     titulo: 'A Jornada Interior',
//     sinopse: 'Autoconhecimento profundo',
//     paginas: '230',
//     data_lançamento: '19/02/2018',
//     autor: [{ nome: 'Juliana Alves', email: 'juliana@email.com' }],
//     categoria: [{ nome: 'Auto ajuda' }],
//     editora: { nome: 'Vida Editora', site: 'vida.com' }
//   },
//   {
//     isbn: '129',
//     titulo: 'Matéria Escura',
//     sinopse: 'Mistérios da física moderna',
//     paginas: '360',
//     data_lançamento: '08/08/2016',
//     autor: [{ nome: 'Fernando Rocha', email: 'fernando@email.com' }],
//     categoria: [{ nome: 'Física' }],
//     editora: { nome: 'Quantum', site: 'quantum.com' }
//   },
//   {
//     isbn: '130',
//     titulo: 'O Cérebro Humano',
//     sinopse: 'Funcionamento da mente',
//     paginas: '300',
//     data_lançamento: '14/04/2013',
//     autor: [{ nome: 'Paula Mendes', email: 'paula@email.com' }],
//     categoria: [{ nome: 'Biologia' }],
//     editora: { nome: 'BioEditora', site: 'bio.com' }
//   },
//   {
//     isbn: '131',
//     titulo: 'Inteligência Emocional',
//     sinopse: 'Controle das emoções',
//     paginas: '260',
//     data_lançamento: '09/07/2011',
//     autor: [{ nome: 'Lucas Martins', email: 'lucas@email.com' }],
//     categoria: [{ nome: 'Psicologia' }],
//     editora: { nome: 'Mente Editora', site: 'mente.com' }
//   },
//   {
//     isbn: '132',
//     titulo: 'Pensamento Crítico',
//     sinopse: 'Desenvolvendo análise lógica',
//     paginas: '275',
//     data_lançamento: '03/03/2017',
//     autor: [{ nome: 'Bruno Castro', email: 'bruno@email.com' }],
//     categoria: [{ nome: 'Educação' }],
//     editora: { nome: 'Educa', site: 'educa.com' }
//   },
//   {
//     isbn: '133',
//     titulo: 'A Arte de Pensar',
//     sinopse: 'Filosofia moderna',
//     paginas: '310',
//     data_lançamento: '21/10/2014',
//     autor: [{ nome: 'Renata Gomes', email: 'renata@email.com' }],
//     categoria: [{ nome: 'Filosofia' }],
//     editora: { nome: 'Saber', site: 'saber.com' }
//   },
//   {
//     isbn: '134',
//     titulo: 'Vida e Consciência',
//     sinopse: 'Estudo da consciência humana',
//     paginas: '290',
//     data_lançamento: '30/01/2019',
//     autor: [{ nome: 'Eduardo Pires', email: 'eduardo@email.com' }],
//     categoria: [{ nome: 'Ciência' }],
//     editora: { nome: 'Insight', site: 'insight.com' }
//   },
//   {
//     isbn: '135',
//     titulo: 'Memória e Aprendizado',
//     sinopse: 'Como aprendemos',
//     paginas: '250',
//     data_lançamento: '17/06/2012',
//     autor: [{ nome: 'Sandra Lopes', email: 'sandra@email.com' }],
//     categoria: [{ nome: 'Educação' }],
//     editora: { nome: 'Aprender', site: 'aprender.com' }
//   },
//   {
//     isbn: '136',
//     titulo: 'Segredos da Mente',
//     sinopse: 'Psicologia profunda',
//     paginas: '330',
//     data_lançamento: '25/12/2010',
//     autor: [{ nome: 'Marcelo Vieira', email: 'marcelo@email.com' }],
//     categoria: [{ nome: 'Psicologia' }],
//     editora: { nome: 'Psi Editora', site: 'psi.com' }
//   },
//   {
//     isbn: '137',
//     titulo: 'O Universo Quântico',
//     sinopse: 'Introdução à mecânica quântica',
//     paginas: '390',
//     data_lançamento: '06/05/2016',
//     autor: [{ nome: 'Patricia Nunes', email: 'patricia@email.com' }],
//     categoria: [{ nome: 'Física' }],
//     editora: { nome: 'Quantum', site: 'quantum.com' }
//   },
//   {
//     isbn: '138',
//     titulo: 'Autoconhecimento',
//     sinopse: 'Descubra seu potencial',
//     paginas: '210',
//     data_lançamento: '13/08/2020',
//     autor: [{ nome: 'Felipe Andrade', email: 'felipe@email.com' }],
//     categoria: [{ nome: 'Auto ajuda' }],
//     editora: { nome: 'Crescer', site: 'crescer.com' }
//   },
//   {
//     isbn: '139',
//     titulo: 'Mundo das Ideias',
//     sinopse: 'História do pensamento',
//     paginas: '350',
//     data_lançamento: '02/02/2008',
//     autor: [{ nome: 'Clara Ribeiro', email: 'clara@email.com' }],
//     categoria: [{ nome: 'Filosofia' }],
//     editora: { nome: 'Ideia', site: 'ideia.com' }
//   },
//   {
//     isbn: '140',
//     titulo: 'Comportamento Humano',
//     sinopse: 'Análise comportamental',
//     paginas: '280',
//     data_lançamento: '18/09/2015',
//     autor: [{ nome: 'Rafael Teixeira', email: 'rafael@email.com' }],
//     categoria: [{ nome: 'Psicologia' }],
//     editora: { nome: 'Comportar', site: 'comportar.com' }
//   },
//   {
//     isbn: '141',
//     titulo: 'Aprender a Aprender',
//     sinopse: 'Técnicas de estudo',
//     paginas: '240',
//     data_lançamento: '27/11/2013',
//     autor: [{ nome: 'Vanessa Freitas', email: 'vanessa@email.com' }],
//     categoria: [{ nome: 'Educação' }],
//     editora: { nome: 'Educar', site: 'educar.com' }
//   },
//   {
//     isbn: '142',
//     titulo: 'Horizontes da Ciência',
//     sinopse: 'Descobertas científicas',
//     paginas: '370',
//     data_lançamento: '04/04/2021',
//     autor: [{ nome: 'Igor Santos', email: 'igor@email.com' }],
//     categoria: [{ nome: 'Ciência' }],
//     editora: { nome: 'Future', site: 'future.com' }
//   },
//   {
//     isbn: '143',
//     titulo: 'A Mente Criativa',
//     sinopse: 'Criatividade e inovação',
//     paginas: '260',
//     data_lançamento: '15/05/2018',
//     autor: [{ nome: 'Beatriz Rocha', email: 'beatriz@email.com' }],
//     categoria: [{ nome: 'Criatividade' }],
//     editora: { nome: 'Inovar', site: 'inovar.com' }
//   }
// ]

  }
