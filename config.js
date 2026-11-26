/* Configuração do formulário Carrefour chip no GitHub Pages. */

/* 1) FIREBASE: guarda as respostas e alimenta a página respostas-equipe.html.
   Onde achar: Firebase > engrenagem (Configurações do projeto) > Geral > Seus apps > app da Web.
   No bloco firebaseConfig, copie apiKey e projectId e cole entre as aspas abaixo.
   A apiKey não é senha: quem protege as respostas são as regras do Firestore. */
window.CONFIG_FIREBASE = {
  apiKey: "",
  projectId: ""
};

/* 2) AVISO POR E-MAIL (opcional): cada resposta também chega por e-mail.
   Em web3forms.com, digite o e-mail que deve receber as respostas e clique em Create Access Key.
   A chave chega nesse e-mail: cole entre as aspas abaixo. Ela também não é senha.
   Plano grátis: 250 respostas por mês. */
window.CONFIG_EMAIL = {
  web3formsKey: "d64d63f8-b9f6-4ded-a9ea-1fe139bc6316"
};
