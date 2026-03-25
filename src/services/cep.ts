export interface CepData {
  cep: string;
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
}

export async function fetchCep(cep: string): Promise<CepData> {
  const cleanCep = cep.replace(/\D/g, '');
  
  if (cleanCep.length !== 8) {
    throw new Error('CEP inválido');
  }

  // Try ViaCEP first
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
    if (!response.ok) throw new Error('ViaCEP error');
    
    const data = await response.json();
    if (data.erro) throw new Error('CEP não encontrado');

    return {
      cep: data.cep,
      logradouro: data.logradouro,
      bairro: data.bairro,
      localidade: data.localidade,
      uf: data.uf
    };
  } catch (error) {
    console.warn('ViaCEP failed, trying BrasilAPI...', error);
    
    // Fallback to BrasilAPI
    try {
      const response = await fetch(`https://brasilapi.com.br/api/cep/v1/${cleanCep}`);
      if (!response.ok) throw new Error('BrasilAPI error');
      
      const data = await response.json();
      
      return {
        cep: data.cep,
        logradouro: data.street,
        bairro: data.neighborhood,
        localidade: data.city,
        uf: data.state
      };
    } catch (brasilApiError) {
      console.error('BrasilAPI failed:', brasilApiError);
      throw new Error('Falha ao buscar CEP em todos os serviços');
    }
  }
}
