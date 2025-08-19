# 🔬 Simulação de Partículas – Modelo de Gás Ideal

Este projeto é uma aplicação **web interativa** desenvolvida em **HTML, CSS e JavaScript**, que simula o comportamento de partículas de um gás em um recipiente, de acordo com os princípios do **modelo de gás ideal**.  

A simulação permite observar como parâmetros como **temperatura (T)** e **tamanho do recipiente (L)** influenciam no movimento das partículas, na **pressão (P)** e no **volume (V)** do sistema.

---

## 🚀 Funcionalidades

- 🎥 **Simulação visual** do movimento das partículas em um recipiente 2D.  
- 🔥 **Controle de temperatura (T)**: quanto maior a temperatura, maior a velocidade das partículas.  
- 📏 **Controle do tamanho do lado (L)**: quanto menor o lado, maior a densidade de partículas.  
- 📊 **Cálculo em tempo real** da pressão (P) e volume (V) do sistema.  
- ⚡ **Redimensionamento dinâmico** do canvas: ao alterar o lado do recipiente, as partículas são realocadas proporcionalmente para permanecer dentro do espaço.  
- 🎨 Interface simples e intuitiva, semelhante a simuladores educacionais de física.  

---

## 📐 Fórmulas Utilizadas

A simulação se baseia na **Equação de Clapeyron do gás ideal**:

\[
P \cdot V = N \cdot k \cdot T
\]

Onde:  
- \( P \) = pressão (N/m²)  
- \( V \) = volume (m³)  
- \( N \) = número de partículas  
- \( k \) = constante de Boltzmann (\(1.38 \times 10^{-23} \, J/K\))  
- \( T \) = temperatura (K)  

O volume é calculado como:  

\[
V = L^3
\]

(sendo \( L \) o comprimento do lado do recipiente em **nanômetros**, convertido para **metros**).  

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** – estrutura da aplicação  
- **CSS3** – estilos e layout da interface  
- **JavaScript (ES6+)** – lógica da simulação e renderização do movimento  

---

## 📸 Exemplo de Uso

1. Ajuste a **temperatura** e o **tamanho do lado (L)** pelos controles deslizantes.  
2. Observe o movimento das partículas:  
   - Maior **T** → partículas mais rápidas.  
   - Menor **L** → maior densidade, mais colisões e maior pressão.  
3. Acompanhe os valores de **pressão (P)** e **volume (V)** exibidos em tempo real.  

---

## 📂 Estrutura do Projeto

```
/simulacao-gas-ideal
│── index.html      # Estrutura da aplicação
│── styles.css       # Estilos da interface
│── scripts.js       # Lógica da simulação
│── README.md       # Documentação do projeto
```

---

## 🎯 Objetivo Educacional

Este projeto foi desenvolvido para auxiliar no **ensino de Física** (termodinâmica), permitindo que alunos compreendam, de forma **visual e interativa**, os efeitos de **temperatura, volume e pressão** em um gás ideal.  

---

## ▶️ Como Executar

1. Baixe ou clone este repositório.  
2. Abra o arquivo **index.html** em qualquer navegador moderno (Chrome, Edge, Firefox).  
3. Interaja com os controles para visualizar a simulação.  

---

## 📌 Melhorias Futuras

- Adicionar gráfico em tempo real da velocidade das partículas (distribuição de Maxwell-Boltzmann).  
- Implementar colisões entre partículas.  
- Permitir ajuste da **massa molecular (m)** e do **número de partículas (N)**.  
- Salvar e carregar configurações de simulação.  

---

## 📖 Licença

Este projeto é de uso **educacional e livre** para modificações e melhorias.  
