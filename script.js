async function buscar() {
  try {
    const res = await fetch(`https://brasilapi.com.br/api/cep/v1/${cep.value}`);
    const d = await res.json();
    
    if (!res.ok) throw 0; // Se der erro na API, pula pro catch

    resultado.innerText = `${d.street}, ${d.city}`;
  } catch {
    resultado.innerText = "CEP não encontrado.";
  }
}