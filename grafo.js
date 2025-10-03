export class Grafo {
  constructor() {
    this.adj = {};
  }

  adicionarEtapa(etapa) {
    if (!this.adj[etapa]) {
      this.adj[etapa] = [];
    }
  }

  adicionarFluxo(origem, destino) {
    if (!this.adj[origem]) {
      this.adj[origem] = [];
    }
    if (!this.adj[destino]) {
      this.adj[destino] = [];
    }
    this.adj[origem].push(destino);
  }

  grau(etapa) {
    if (!this.adj[etapa]) {
      return 0;
    }
    let grauEntrada = 0;
    for (const origem in this.adj) {
      if (this.adj[origem].includes(etapa)) {
        grauEntrada++;
      }
    }
    return grauEntrada;
  }
}

// Trecho de teste (mantido como no original)

const fabrica = new Grafo();

fabrica.adicionarEtapa("plantação");
fabrica.adicionarEtapa("colheita");
fabrica.adicionarEtapa("secagem");
fabrica.adicionarEtapa("processamento");
fabrica.adicionarEtapa("produção");
fabrica.adicionarEtapa("embalagem");
fabrica.adicionarEtapa("distribuição");

fabrica.adicionarFluxo("plantação", "colheita");
fabrica.adicionarFluxo("colheita", "secagem");
fabrica.adicionarFluxo("secagem", "processamento"); 
fabrica.adicionarFluxo("processamento", "produção");
fabrica.adicionarFluxo("produção", "embalagem");
fabrica.adicionarFluxo("embalagem", "distribuição");

console.log("grau de produção: " + fabrica.grau("produção"));
console.log("fluxos:", fabrica.adj);
