# 🗺️ Mapa de Postos de Combustível - Patos/PB

Um mapa interativo para localizar postos de combustível em Patos, Paraíba, construído com **LeafletJS**.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![LeafletJS](https://img.shields.io/badge/LeafletJS-1.9.4-green.svg)](https://leafletjs.com/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## 📋 Sobre o Projeto

Este projeto foi desenvolvido para ajudar moradores e visitantes de **Patos/PB** a localizar facilmente postos de combustível na cidade, oferecendo informações detalhadas como preços, horários de funcionamento, serviços disponíveis e muito mais.

### 🎯 Objetivo

Facilitar a localização de postos de combustível em Patos/PB através de um mapa interativo, fornecendo informações úteis para ajudar na tomada de decisão dos usuários.

## ✨ Funcionalidades

### 🗺️ **Mapa Interativo**

- Visualização de postos em mapa interativo
- Múltiplas camadas: OpenStreetMap e Satellite
- Zoom e navegação suave
- Marcadores informativos

### 📍 **Informações Detalhadas**

- **Localização**: Endereço completo dos postos
- **Contato**: Números de telefone
- **Horários**: Funcionamento e disponibilidade
- **Serviços**: Tipos de combustível e serviços oferecidos
- **Preços**: Valores de gasolina e etanol
- **Avaliações**: Sistema de ratings com estrelas

### 🔧 **Recursos Técnicos**

- **Design Responsivo**: Funciona perfeitamente em desktop e mobile
- **Interface Moderna**: Design limpo com fonte Google Fonts (Poppins)
- **Popups Informativos**: Informações detalhadas ao clicar nos marcadores
- **Controle de Camadas**: Alternância entre diferentes visualizações do mapa
- **Navegação**: Integração com Google Maps para rotas

## 🚀 Como Usar

### 📱 **Para Usuários**

1. **Visualizar Postos**: Os marcadores aparecem automaticamente no mapa
2. **Ver Detalhes**: Clique em qualquer marcador azul para ver informações completas
3. **Obter Direções**: Use o botão "📍 Como Chegar" para abrir rotas no Google Maps
4. **Alternar Visualização**: Use o controle de camadas no canto superior direito
5. **Navegar**: Use os controles de zoom e arraste o mapa para explorar

### 💻 **Para Desenvolvedores**

```bash
# Clone o repositório
git clone https://github.com/jackson-vip/leafletjs.git

# Navegue para o diretório
cd leafletjs

# Abra no navegador
open index.html
# ou
python -m http.server 8000  # Para servidor local
```

## 🛠️ Tecnologias Utilizadas

### **Frontend**

- **[LeafletJS](https://leafletjs.com/)** `v1.9.4` - Biblioteca de mapas interativos
- **HTML5** - Estrutura semântica e moderna
- **CSS3** - Estilos responsivos e design moderno
- **JavaScript ES6+** - Funcionalidades dinâmicas e interativas
- **Google Fonts** - Tipografia (Poppins)

### **Mapas e Dados**

- **OpenStreetMap** - Camada de mapa padrão
- **Esri Satellite** - Visualização por satélite
- **Dados Locais** - Informações dos postos de Patos/PB

### **APIs Integradas**

- **Google Maps** - Navegação e rotas
- **Geolocation API** - Localização do usuário (futuro)

## 📁 Estrutura do Projeto

```text
leafletjs/
├── 📄 index.html          # Página principal
├── 📄 README.md           # Documentação
├── 📂 css/
│   └── 📄 style.css       # Estilos personalizados
└── 📂 js/
    ├── 📄 script.js       # Lógica principal da aplicação
    └── 📄 config.js       # Configurações e constantes

```

## 🏪 Postos Cadastrados

Atualmente o projeto conta com **4 postos** cadastrados em Patos/PB:

1. **🏪 Posto Liberdade** - Morro, 24h
2. **🏪 Posto Patoense** - Santo Antônio, 06:00-22:00 (com GNV)
3. **🏪 Posto Gipagel** - Centro, 24h  
4. **🏪 Posto Paizão** - Centro, 24h (com Loja de Conveniência)

## 🎨 Recursos Visuais

### **Design Responsivo**

- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (< 768px)

### **Elementos Visuais**

- 🎨 Paleta de cores moderna e acessível
- 📱 Interface adaptativa
- ⚡ Transições suaves
- 🖱️ Interações intuitivas

## 🔮 Próximas Funcionalidades

### **Em Planejamento**

- [ ] 🔍 **Sistema de Busca** - Buscar postos por nome ou localização
- [ ] ⭐ **Sistema de Favoritos** - Salvar postos preferidos
- [ ] 📍 **Geolocalização** - Mostrar postos próximos ao usuário
- [ ] 🏷️ **Filtros Avançados** - Por tipo de combustível, preço, horário
- [ ] 💬 **Sistema de Reviews** - Avaliações completas dos usuários
- [ ] 📊 **Comparador de Preços** - Gráficos e análises
- [ ] 🌙 **Modo Escuro** - Interface para uso noturno

### **Futuro**

- [ ] 📱 **PWA** - Progressive Web App para instalação
- [ ] 🔔 **Notificações** - Alertas de mudanças de preços
- [ ] 🗺️ **Rotas no Mapa** - Navegação integrada
- [ ] 🤖 **API Backend** - Dados dinâmicos e atualizações
- [ ] 📈 **Analytics** - Painel de estatísticas

## 💡 Como Contribuir

Contribuições são muito bem-vindas! Aqui estão algumas formas de ajudar:

### **🐛 Reportar Bugs**

1. Abra uma [issue](https://github.com/jackson-vip/leafletjs/issues)
2. Descreva o problema detalhadamente
3. Inclua screenshots se necessário
4. Mencione o navegador e dispositivo usado

### **💻 Contribuir com Código**

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

### **📊 Contribuir com Dados**

- Informações sobre novos postos
- Atualizações de preços
- Correções de dados existentes
- Fotos dos estabelecimentos

## 🗺️ Dados dos Postos

Os dados dos postos incluem:

```javascript
{
  id: 1,
  nome: "Nome do Posto",
  lat: -7.0309451,
  lon: -37.2899422,
  endereco: "Endereço completo",
  telefone: "(83) 3421-0000",
  servicos: ["Gasolina", "Etanol", "Diesel"],
  horario: "24h",
  preco_gasolina: "R$ 5.89",
  preco_etanol: "R$ 4.29",
  avaliacao: 4.2,
  comentarios: 15
}
```

## 📱 Compatibilidade

### **Navegadores Suportados**

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Opera 47+

### **Dispositivos**

- ✅ Desktop (Windows, macOS, Linux)
- ✅ Mobile (iOS 12+, Android 7+)
- ✅ Tablet (iPad, Android tablets)

## 📊 Performance

- ⚡ **Carregamento rápido**: < 3 segundos
- 📱 **Mobile-first**: Otimizado para dispositivos móveis
- 🗺️ **Mapas responsivos**: Tiles carregados sob demanda
- 💾 **Leve**: < 500KB total (sem contar tiles do mapa)

## 🔗 Links Úteis

- **📖 Documentação LeafletJS**: <https://leafletjs.com/>
- **🗺️ OpenStreetMap**: <https://www.openstreetmap.org/>
- **🎨 Google Fonts**: <https://fonts.google.com/>
- **📍 Patos/PB**: Localização no mapa

## 📄 Licença

Este projeto está licenciado sob a **MIT License** - veja o arquivo [LICENSE](LICENSE) para detalhes.

```text
MIT License

Copyright (c) 2025 Jackson

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

## 👨‍💻 Autor

### Jackson

- GitHub: [@jackson-vip](https://github.com/jackson-vip)
- Projeto: [leafletjs](https://github.com/jackson-vip/leafletjs)

## 🙏 Agradecimentos

- **LeafletJS** pela excelente biblioteca de mapas
- **OpenStreetMap** pelos dados de mapas gratuitos
- **Comunidade de Patos/PB** pelo apoio e feedback
- **Contribuidores** que ajudam a melhorar o projeto

## 📈 Estatísticas do Projeto

- 🏪 **4 postos** cadastrados
- 🗺️ **2 camadas** de mapa disponíveis
- 📱 **100% responsivo**
- ⚡ **JavaScript puro** (sem frameworks)
- 🎨 **CSS customizado** com Google Fonts

---

<div align="center">

**⭐ Se este projeto foi útil para você, considere dar uma estrela no GitHub!**

![GitHub stars](https://img.shields.io/github/stars/jackson-vip/leafletjs?style=social)
![GitHub forks](https://img.shields.io/github/forks/jackson-vip/leafletjs?style=social)

Feito com ❤️ em Patos/PB

</div>
