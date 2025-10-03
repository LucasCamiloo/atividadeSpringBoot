package br.senac.tads.dsw.dadospessoais;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

@Service
public class ProdutoService {

    private Map<Long, Produto> mapProdutos;
    private Long nextId = 1L;

    public ProdutoService() {
        mapProdutos = new HashMap<>();
        
        // Produtos de exemplo para demonstração
        addNew(new Produto(null, "Notebook Gamer", "Notebook gamer com placa de vídeo dedicada, 16GB RAM, SSD 512GB, ideal para jogos e trabalho pesado", 2500.00, 5));
        addNew(new Produto(null, "Mouse Wireless", "Mouse sem fio ergonômico com sensor óptico de alta precisão, bateria de longa duração", 89.90, 2));
        addNew(new Produto(null, "Teclado Mecânico", "Teclado mecânico com switches azuis, retroiluminação RGB, layout ABNT2", 350.00, 8));
        addNew(new Produto(null, "Monitor 4K", "Monitor 27 polegadas 4K UHD, HDR, 60Hz, ideal para design e gaming", 1200.00, 1));
        addNew(new Produto(null, "Webcam HD", "Webcam Full HD 1080p com microfone integrado, ideal para videoconferências", 150.00, 3));
    }

    public List<Produto> findAll() {
        return new ArrayList<>(mapProdutos.values());
    }

    public Produto findById(Long id) {
        return mapProdutos.get(id);
    }

    public Produto addNew(Produto produto) {
        produto.setId(nextId++);
        mapProdutos.put(produto.getId(), produto);
        return produto;
    }

    public Produto update(Long id, Produto produto) {
        if (!mapProdutos.containsKey(id)) {
            return null;
        }
        produto.setId(id);
        mapProdutos.put(id, produto);
        return produto;
    }

    public boolean delete(Long id) {
        return mapProdutos.remove(id) != null;
    }

}
