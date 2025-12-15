# 🌟 Site Inspiracional

Projeto desenvolvido como **Projeto Final** da disciplina **Programação Web II**, com foco em Front-End, Back-End, API e Banco de Dados.

---

## 📌 Descrição do Projeto

O **Site Inspiracional** tem como objetivo apresentar frases inspiradoras e permitir que o usuário gerencie suas **frases favoritas**.  
O sistema exibe informações como **frase**, **autor** e **categoria**, possibilitando remover frases favoritadas por meio de uma API integrada ao banco de dados.

---

## Image
![alt text](image.png)

---

## 🧰 Tecnologias Utilizadas

### Linguagens
- JavaScript
- HTML
- CSS

### Framework
- **Next.js** (App Router)

### Banco de Dados
- **PostgreSQL** (Neon)

### APIs
- API Routes do Next.js
- Fetch API

### Outros
- Git e GitHub
- Deploy na Vercel

---

## 🖥 Funcionalidades

### Página Inicial (Home)
- Exibição de frases inspiradoras
- Visualização de autor e categoria
- Fundo animado com slideshow de imagens

### Página de Favoritos
- Listagem das frases favoritadas
- Exibição de frase, autor e categoria
- Remoção de frases dos favoritos
- Atualização automática da lista

---

## 🔌 Endpoints da API

### GET `/api/favoritos`
- Retorna todas as frases favoritadas

### DELETE `/api/favoritos/{id}`
- Remove uma frase dos favoritos pelo identificador

---

## 🗄 Banco de Dados

### Tabelas
- **frases**
- **favoritos**

### Relacionamento
- Relacionamento **um para muitos (1:N)**
- Uma frase pode possuir vários favoritos
- A tabela `favoritos` possui chave estrangeira `frase_id` que referencia `frases(id)`
- Exclusão em cascata (`ON DELETE CASCADE`)

---

## ⚙ Funcionamento do Sistema

1. O front-end consome a API `/api/favoritos`
2. As frases são exibidas em cards padronizados
3. O usuário pode remover um favorito
4. A API atualiza o banco de dados
5. A interface é atualizada automaticamente

---

## ⚠ Dificuldades e Melhorias Futuras

### Dificuldades
- Integração com banco de dados
- Organização do layout utilizando CSS puro
- Padronização dos componentes visuais

### Melhorias Futuras
- Sistema de login de usuários
- Evitar favoritos duplicados
- Busca e filtros por categoria
- Melhorar responsividade para dispositivos móveis

---

## 🚀 Deploy

O projeto é compatível com **Vercel**, utilizando variáveis de ambiente para conexão com o banco de dados PostgreSQL.

---

## 📌 Observações

- As imagens do projeto estão na pasta `public`
- O projeto atende aos requisitos da disciplina **Programação Web II**

---

**Desenvolvido para fins acadêmicos.**