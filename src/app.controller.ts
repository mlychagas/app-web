import { Controller, Get, Render } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('inicial')
  getHello(): object {
    const pessoas = [
      { nome: 'Joao', email: 'joao@email.com' },
      { nome: 'Maria', email: 'maria@email.com' },
      { nome: 'Pedro', email: 'pedro@email.com' },
      { nome: 'Ana', email: 'ana@email.com' },
      { nome: 'Lucas', email: 'lucas@email.com' },
      { nome: 'Julia', email: 'julia@email.com' },
      { nome: 'Carlos', email: 'carlos@email.com' },
    ];

    return {
      titulo: 'AppWeb com NestJs',
      HoraAtual: new Date(),
      listaPessoas: pessoas,
    };
  }

  @Get('/contato')
  @Render('contato')
  getContato(): object {
    return {
      email: 'contato@appweb.local',
      telefone: '(69) 99999-9999',
      endereco: 'IFRO - Campus Ji-Paraná',
    };
  }

  @Get('/sobre')
  @Render('sobre')
  getSobre(): object {
    return {
      titulo: 'Sobre o Projeto',
      descricao:
        'Projeto simples com NestJS + EJS para praticar rotas, templates e uso de CSS.',
      tecnologias: ['NestJS', 'TypeScript', 'EJS', 'CSS'],
    };
  }

  @Get('/servicos') // Rota para a pagina de servicos
  @Render('servicos') // Renderiza o template 'servicos.ejs' quando a rota for acessada
  getServicos(): object {
    return {
      servicos: [
        {
          nome: 'Pagina Institucional',
          detalhe: 'Estrutura inicial com rotas e layout responsivo.',
        },
        {
          nome: 'Cadastro Simples',
          detalhe: 'Formularios basicos para coleta de dados.',
        },
        {
          nome: 'Painel de Listagem',
          detalhe: 'Listagem de registros em tabela para consulta.',
        },
      ],
    };
  }

  @Get('/faq')
  @Render('faq')
  getFaq(): object {
    return {
      perguntas: [
        {
          pergunta: 'O que é este projeto?',
          resposta: 'Um exemplo de aplicação MVC no NestJS usando templates EJS.',
        },
        {
          pergunta: 'Precisa de banco de dados?',
          resposta: 'Não. Nesta versão os dados são mockados no controller.',
        },
        {
          pergunta: 'Posso criar novas paginas?',
          resposta: 'Sim. Basta criar um template em views e mapear uma rota.',
        },
      ],
    };
  }
  @Get('/login')
  @Render('autenticacao/login')
  getLogin(): object {
    return {};
  }
}