// Sistema de Produtos - JavaScript básico

var produtos = [];
var formularioVisivel = false;

// Quando a página carrega
window.onload = function() {
    carregarProdutos();
    configurarFormulario();
};

// Configurar o formulário
function configurarFormulario() {
    var formulario = document.getElementById('formulario-produto');
    formulario.onsubmit = function(e) {
        e.preventDefault();
        salvarProduto();
    };
}

// Carregar produtos
function carregarProdutos() {
    fetch('http://localhost:8080/produtos')
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            produtos = data;
            mostrarProdutos();
        })
        .catch(function(error) {
            console.log('Erro:', error);
            mostrarMensagem('Erro ao carregar produtos', 'erro');
        });
}

// Mostrar produtos na tela
function mostrarProdutos() {
    var container = document.getElementById('produtos-lista');
    var semProdutos = document.getElementById('sem-produtos');
    var loading = document.getElementById('loading');
    
    loading.style.display = 'none';
    
    if (produtos.length === 0) {
        container.innerHTML = '';
        semProdutos.style.display = 'block';
        return;
    }
    
    semProdutos.style.display = 'none';
    
    var html = '';
    for (var i = 0; i < produtos.length; i++) {
        var produto = produtos[i];
        var estoqueBaixo = produto.quantidade <= 3;
        var classeEstoque = estoqueBaixo ? 'estoque-baixo' : '';
        var avisoEstoque = estoqueBaixo ? '<span class="aviso">ESTOQUE BAIXO!</span>' : '';
        
        html += '<div class="produto ' + classeEstoque + '">';
        html += '<h4>' + produto.nome + ' ' + avisoEstoque + '</h4>';
        html += '<p>' + produto.descricao + '</p>';
        html += '<p><strong>Preço: R$ ' + produto.preco.toFixed(2) + '</strong></p>';
        html += '<p>Quantidade: ' + produto.quantidade + '</p>';
        html += '<button onclick="editarProduto(' + produto.id + ')">Editar</button>';
        html += '<button onclick="excluirProduto(' + produto.id + ')">Excluir</button>';
        html += '</div>';
    }
    
    container.innerHTML = html;
}

// Mostrar formulário
function mostrarFormulario() {
    if (formularioVisivel) return;
    
    formularioVisivel = true;
    document.getElementById('formulario-container').style.display = 'block';
    document.getElementById('formulario-produto').reset();
}

// Ocultar formulário
function ocultarFormulario() {
    formularioVisivel = false;
    document.getElementById('formulario-container').style.display = 'none';
}

// Salvar produto
function salvarProduto() {
    var nome = document.getElementById('nome').value;
    var descricao = document.getElementById('descricao').value;
    var preco = parseFloat(document.getElementById('preco').value);
    var quantidade = parseInt(document.getElementById('quantidade').value);
    
    // Validações básicas
    if (!nome || !descricao || !preco || !quantidade) {
        mostrarMensagem('Todos os campos são obrigatórios', 'erro');
        return;
    }
    
    if (descricao.length < 10) {
        mostrarMensagem('Descrição deve ter pelo menos 10 caracteres', 'erro');
        return;
    }
    
    if (preco <= 0) {
        mostrarMensagem('Preço deve ser maior que zero', 'erro');
        return;
    }
    
    var dados = {
        nome: nome,
        descricao: descricao,
        preco: preco,
        quantidade: quantidade
    };
    
    fetch('http://localhost:8080/produtos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dados)
    })
    .then(function(response) {
        if (response.ok) {
            mostrarMensagem('Produto salvo com sucesso!', 'sucesso');
            ocultarFormulario();
            carregarProdutos();
        } else {
            mostrarMensagem('Erro ao salvar produto', 'erro');
        }
    })
    .catch(function(error) {
        console.log('Erro:', error);
        mostrarMensagem('Erro ao salvar produto', 'erro');
    });
}

// Editar produto
function editarProduto(id) {
    for (var i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            var produto = produtos[i];
            document.getElementById('nome').value = produto.nome;
            document.getElementById('descricao').value = produto.descricao;
            document.getElementById('preco').value = produto.preco;
            document.getElementById('quantidade').value = produto.quantidade;
            mostrarFormulario();
            break;
        }
    }
}

// Excluir produto
function excluirProduto(id) {
    if (!confirm('Tem certeza que quer excluir este produto?')) {
        return;
    }
    
    fetch('http://localhost:8080/produtos/' + id, {
        method: 'DELETE'
    })
    .then(function(response) {
        if (response.ok) {
            mostrarMensagem('Produto excluído com sucesso!', 'sucesso');
            carregarProdutos();
        } else {
            mostrarMensagem('Erro ao excluir produto', 'erro');
        }
    })
    .catch(function(error) {
        console.log('Erro:', error);
        mostrarMensagem('Erro ao excluir produto', 'erro');
    });
}

// Mostrar mensagem
function mostrarMensagem(texto, tipo) {
    var mensagem = document.getElementById('mensagem');
    mensagem.textContent = texto;
    mensagem.className = tipo;
    mensagem.style.display = 'block';
    
    setTimeout(function() {
        mensagem.style.display = 'none';
    }, 3000);
}