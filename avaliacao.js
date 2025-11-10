//----- COPIE E COLE ESTE BLOCO DE CÓDIGO NO INÍCIO DO SEU ARQUIVO -----
const catalogoProdutos = [
  {
    id: 1,
    nome: "Laptop Gamer Nitro 5",
    categoria: "Eletrônicos",
    preco: 5010.00,
    emEstoque: true
  },
  {
    id: 2,
    nome: "Mouse Logitech G203",
    categoria: "Acessórios",
    preco: 159.90,
    emEstoque: true
  },
  {
    id: 3,
    nome: "Monitor Curvo Samsung 27",
    categoria: "Eletrônicos",
    preco: 1800.00,
    emEstoque: false
  },
  {
    id: 4,
    nome: "Cadeira de Escritório Ergonômica",
    categoria: "Móveis",
    preco: 1200.50,
    emEstoque: true
  },
  {
    id: 5,
    nome: "Teclado Mecânico Redragon",
    categoria: "Acessórios",
    preco: 350.00,
    emEstoque: true
  },
  {
    id: 6,
    nome: "SSD Kingston 1TB",
    categoria: "Eletrônicos",
    preco: 450.00,
    emEstoque: false
  },
  {
    id: 7,
    nome: "Webcam Full HD",
    categoria: "Acessórios",
    preco: 280.00,
    emEstoque: true
  },
  {
    id: 8,
    nome: "Mesa de Escritório em L",
    categoria: "Móveis",
    preco: 799.99,
    emEstoque: true
  },
  {
    id: 9,
    nome: "Pacote 500 Folhas Sulfite A4",
    categoria: "Papelaria",
    preco: 29.90,
    emEstoque: true
  },
  {
    id: 10,
    nome: "Kit Canetas Coloridas",
    categoria: "Papelaria",
    preco: 15.50,
    emEstoque: false
  },
  {
    id: 11,
    nome: "Headset Gamer HyperX",
    categoria: "Acessórios",
    preco: 600.00,
    emEstoque: true
  }
];

/* 1. Listar Produtos por Categoria (Funções, .filter)
Crie uma função chamada listarPorCategoria(categoriaDesejada) que recebe um nome de categoria (string) como parâmetro.
A função deve usar .filter() para criar um novo array contendo apenas os produtos da categoria desejada.
Imprima no console o array de produtos filtrados. 
* 
*/
/** @param {string} categoriaDesejada **/


function listarPorCategoria(categoriaDesejada){

    const produtosFiltrados = catalogoProdutos.filter((produto) => {
        return produto.categoria === categoriaDesejada;
    });

    console.log(produtosFiltrados);

}

//listarPorCategoria('Acessórios');


/*
2. Encontrar Produto por ID (Funções, .find, try...catch)
Crie uma função chamada encontrarPorId(idDesejado) que recebe um número (id) como parâmetro.
Use try...catch. Dentro do try:
Use .find() para buscar o produto.
Se o produto não for encontrado (undefined), você deve lançar (throw) um new Error("Produto não encontrado.").
Se for encontrado, imprima o objeto do produto no console.
No bloco catch, capture o erro e imprima a mensagem de erro (ex: Erro: Produto não encontrado.). */

function encontrarPorId(idDesejado){

    try {

        const produtoEncontrado = catalogoProdutos.find((produto) =>{
            return produto.id === idDesejado;
        });
    
        if(produtoEncontrado){
            console.log("Produto Encontrado", produtoEncontrado);
        }else{
            throw new Error("Produto não Encontrado");
        }
    
    
    }catch (erro) {
        console.log(`Erro:  ${erro.message}`);
    }
}

//encontrarPorId(11);

/*3. Listar Produtos em Estoque (.filter, .map)
Crie uma função chamada listarProdutosEmEstoque().
A função deve, em uma única "corrente" (encadeamento de métodos):
Filtrar apenas os produtos que estão em estoque (emEstoque: true).
Mapear o resultado para criar um novo array de strings formatadas, no seguinte formato: "Nome do Produto - R$ PREÇO".
Imprima o novo array de strings no console.*/

function listarProdutosEmEstoque(){

    const produtosFormatados = catalogoProdutos.filter((produto) => {
        return produto.emEstoque===true;
    }).map((produto) => {
        return `${produto.nome} - R$ ${produto.preco}`;   
    });

    console.log(produtosFormatados);
}

//listarProdutosEmEstoque();

/*Calcular Valor Total do Estoque por Categoria (.filter, .reduce)
Crie uma função chamada calcularValorEstoquePorCategoria(categoriaDesejada).
A função deve:
Filtrar os produtos pela categoria desejada E que estejam em estoque.
Usar .reduce() para somar o preco de todos os produtos filtrados.
Imprima no console uma frase como: "O valor total em estoque da categoria 'Acessórios' é de R$ XXX.XX". */

function calcularValorEstoquePorCategoria (categoriaDesejada){

    const valorEstoque = catalogoProdutos.filter((produto)=>{
        return produto.categoria === categoriaDesejada && produto.emEstoque === true;
    }).reduce((soma,produto) => {
        return soma + produto.preco;
    },0);

    console.log (`O valor total em estoque da categoria '${categoriaDesejada}' é de R$ ${valorEstoque}".`);
}

//calcularValorEstoquePorCategoria('Papelaria');

/*Gerar Relatório de Categorias (.map, .reduce)
Crie uma função gerarRelatorioCategorias().
Crie um array de categorias únicas. Use .map() nesse array para retornar um novo array de objetos no formato: { categoria: 'NomeDaCategoria', quantidadeTotal: XX }.
Dica: Primeiro, crie um array com os nomes de todas as categorias únicas (sem repetição).
*/

function gerarRelatorioCategorias(){

    
    const categoriasUnicas = [];

    for (const produto of catalogoProdutos){
        const categoriaExistente = categoriasUnicas.find((categoria)=>{
            return categoria === produto.categoria;
        });

        if (!categoriaExistente){
            categoriasUnicas.push(produto.categoria);
        }
    }

    const relatorio = categoriasUnicas.map((categoria) => {
      const quantidade = catalogoProdutos.reduce ((contador, produto)=>{
        if (produto.categoria === categoria){
          return contador + 1;
        }else{
         return contador;
        }
      },0);   

    return {
      categoria: categoria,
      quantidadeTotal: quantidade
    };
  });

  console.log (relatorio);

}


gerarRelatorioCategorias();


