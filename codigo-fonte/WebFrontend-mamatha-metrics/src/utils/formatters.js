// Esta função formata um número de telefone nos padrões (XX) XXXX-XXXX ou (XX) XXXXX-XXXX
export const formatarTelefone = (telefone) => {
  if (!telefone) return ""; // Retorna vazio se não houver telefone

  // Remove todos os caracteres que não são dígitos
  const digitos = telefone.replace(/\D/g, "");

  // Verifica o tamanho e aplica a máscara correta
  if (digitos.length === 11) {
    // Celular: (XX) XXXXX-XXXX
    return digitos.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  } else if (digitos.length === 10) {
    // Fixo: (XX) XXXX-XXXX
    return digitos.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");
  } else {
    // Retorna o número original se não se encaixar nos padrões
    return telefone;
  }
};

// Esta função formata um documento como CPF (XXX.XXX.XXX-XX) ou CNPJ (XX.XXX.XXX/XXXX-XX)
export const formatarCPF_CNPJ = (documento) => {
  if (!documento) return "";

  // Remove todos os caracteres que não são dígitos
  const digitos = documento.replace(/\D/g, "");

  if (digitos.length === 11) {
    // CPF
    return digitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
  } else if (digitos.length === 14) {
    // CNPJ
    return digitos.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");
  } else {
    return documento;
  }
};

export const formatarMoeda = (valor) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
};

export const formatarData = (dataISO) => {
  if (!dataISO) return "";
  return new Date(dataISO).toLocaleDateString('pt-BR');
};