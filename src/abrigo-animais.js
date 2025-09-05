const animaisInfo = {
  Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
  Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
  Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
  Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
  Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
  Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
  Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
};

const todosBrinquedos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];

class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
  
    const brinquedosDaPessoa1 = brinquedosPessoa1.split(',').map(b => b.trim().toUpperCase());
    const brinquedosDaPessoa2 = brinquedosPessoa2.split(',').map(b => b.trim().toUpperCase());

   
    const animais = ordemAnimais.split(',').map(a => a.trim());

   
    const animaisUnicos = new Set();
    for (const animal of animais) {
      if (!animaisInfo.hasOwnProperty(animal) || animaisUnicos.has(animal)) {
        return { erro: 'Animal inválido', lista: null };
      }
      animaisUnicos.add(animal);
    }

    
    function brinquedosValidos(brinquedos) {
      const brinquedosVistos = new Set();
      for (const brinquedo of brinquedos) {
        if (!todosBrinquedos.includes(brinquedo) || brinquedosVistos.has(brinquedo)) {
          return false;
        }
        brinquedosVistos.add(brinquedo);
      }
      return true;
    }

    if (!brinquedosValidos(brinquedosDaPessoa1) || !brinquedosValidos(brinquedosDaPessoa2)) {
      return { erro: 'Brinquedo inválido', lista: null };
    }

    // Função que verifica se a pessoa tem todos os brinquedos do animal na ordem correta
    function pessoaTemBrinquedosNaOrdem(brinquedosDoAnimal, brinquedosDaPessoa) {
      let index = 0;
      // Verifica a ordem dos brinquedos da pessoa
      for (let i = 0; i < brinquedosDaPessoa.length; i++) {
        if (brinquedosDaPessoa[i] === brinquedosDoAnimal[index]) {
          index++;
          if (index === brinquedosDoAnimal.length) {
            return true;
          }
        }
      }
      return false;
    }

    
    const listaDeAnimais = animais.map(animal => {
      const brinquedosDoAnimal = animaisInfo[animal].brinquedos;

      
      if (pessoaTemBrinquedosNaOrdem(brinquedosDoAnimal, brinquedosDaPessoa1)) {
        return `${animal} - pessoa 1`;
      }
      
      else if (pessoaTemBrinquedosNaOrdem(brinquedosDoAnimal, brinquedosDaPessoa2)) {
        return `${animal} - pessoa 2`;
      }
     
      else {
        return `${animal} - abrigo`;
      }
    });

    
    const numeroDeAnimaisPessoa1 = listaDeAnimais.filter(item => item.includes('pessoa 1')).length;
    const numeroDeAnimaisPessoa2 = listaDeAnimais.filter(item => item.includes('pessoa 2')).length;

    
    if (numeroDeAnimaisPessoa1 > 3) {
      return { erro: 'Pessoa 1 tem mais de 3 animais', lista: null };
    }

    if (numeroDeAnimaisPessoa2 > 3) {
      return { erro: 'Pessoa 2 tem mais de 3 animais', lista: null };
    }

   
    return { erro: false, lista: listaDeAnimais };
  }
}

export default AbrigoAnimais;